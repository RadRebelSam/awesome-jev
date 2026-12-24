import { log, sleep, unique } from './util.js';

// Reserved GitHub paths that look like owner/repo but are not.
const RESERVED = new Set([
  'about', 'apps', 'blog', 'collections', 'contact', 'events', 'explore', 'features',
  'issues', 'login', 'marketplace', 'orgs', 'pricing', 'pulls', 'readme', 'search',
  'security', 'settings', 'signup', 'sponsors', 'topics', 'trending', 'users',
]);

const REPO_PATTERN = /github\.com\/([A-Za-z0-9](?:[A-Za-z0-9-]{0,38})?)\/([A-Za-z0-9_.-]{1,100})/gi;

export function extractRepos(text) {
  const names = [];
  for (const [, owner, repoRaw] of text.matchAll(REPO_PATTERN)) {
    if (RESERVED.has(owner.toLowerCase())) continue;
    const repo = repoRaw.replace(/\.git$/i, '').replace(/[.]+$/, '');
    if (!repo || repo === '.' || repo === '..') continue;
    names.push(`${owner}/${repo}`);
  }
  return unique(names);
}

async function fetchResponse(url, label, fetchImpl = fetch) {
  const res = await fetchImpl(url, {
    headers: { 'User-Agent': 'awesome-jev-bot (+https://github.com/RadRebelSam/awesome-jev)' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`${label}: HTTP ${res.status}`);
  return res;
}

export async function fetchText(url, label = url, fetchImpl = fetch) {
  return (await fetchResponse(url, label, fetchImpl)).text();
}

const PAGE_SIZE = 100;
const MAX_PAGES = 500;

function positiveHeader(response, name) {
  const raw = response.headers.get(name);
  const value = Number(raw);
  if (!raw || !/^\d+$/.test(raw) || !Number.isSafeInteger(value) || value < 1) {
    throw new Error(`missing or invalid ${name} pagination header`);
  }
  return value;
}

function repoFromUrl(value) {
  if (typeof value !== 'string' || !value) return [];
  let url;
  try { url = new URL(value); } catch { return []; }
  if (!['http:', 'https:'].includes(url.protocol) ||
      !['github.com', 'www.github.com'].includes(url.hostname)) return [];
  return extractRepos(`https://github.com${url.pathname}`);
}

// JevMade migrated to WordPress. Its public experiment collection contains the
// original creator/source links, with up to 100 entries per request. A single
// page is not evidence of absence. Only return links after the entire snapshot
// passes pagination checks; callers must treat any failure as unavailable.
async function fetchJevMadeRepos(source, { fetchImpl, pageDelayMs }) {
  const repos = new Map();
  let total;
  let pages;
  let lastId = 0;
  let rowsSeen = 0;

  for (let page = 1; pages === undefined || page <= pages; page++) {
    if (page > 1 && pageDelayMs > 0) await sleep(pageDelayMs);
    const url = new URL(source.url);
    url.searchParams.set('per_page', String(PAGE_SIZE));
    url.searchParams.set('page', String(page));
    url.searchParams.set('orderby', 'id');
    url.searchParams.set('order', 'asc');
    url.searchParams.set('_fields', 'id,meta.jevmade_source_url,meta.jevmade_links');
    const res = await fetchResponse(url, `${source.name} page ${page}`, fetchImpl);
    const pageTotal = positiveHeader(res, 'X-WP-Total');
    const pageCount = positiveHeader(res, 'X-WP-TotalPages');

    if (page === 1) {
      total = pageTotal;
      pages = pageCount;
      if (pages !== Math.ceil(total / PAGE_SIZE) || pages > MAX_PAGES) {
        throw new Error(`${source.name}: inconsistent or excessive pagination`);
      }
    } else if (pageTotal !== total || pageCount !== pages) {
      throw new Error(`${source.name}: collection changed during pagination`);
    }

    const rows = await res.json();
    const expected = Math.min(PAGE_SIZE, total - rowsSeen);
    if (!Array.isArray(rows) || rows.length !== expected) {
      throw new Error(`${source.name}: incomplete page ${page} (expected ${expected} entries)`);
    }

    for (const row of rows) {
      // Stable ID ordering catches repeats and shuffled pages, and bounds the
      // risk of skipped rows when the catalog changes mid-fetch.
      if (!Number.isSafeInteger(row?.id) || row.id <= lastId) {
        throw new Error(`${source.name}: duplicate or unordered entry on page ${page}`);
      }
      lastId = row.id;
      const meta = row.meta;
      if (!meta || !Object.hasOwn(meta, 'jevmade_source_url') ||
          !Object.hasOwn(meta, 'jevmade_links') ||
          (meta.jevmade_source_url !== null && typeof meta.jevmade_source_url !== 'string') ||
          (meta.jevmade_links !== null && !Array.isArray(meta.jevmade_links))) {
        throw new Error(`${source.name}: unexpected entry metadata on page ${page}`);
      }
      const urls = [meta.jevmade_source_url, ...(meta.jevmade_links ?? []).map((link) => link?.url)];
      for (const value of urls) {
        for (const name of repoFromUrl(value)) {
          if (!repos.has(name.toLowerCase())) repos.set(name.toLowerCase(), name);
        }
      }
      rowsSeen++;
    }
  }
  if (rowsSeen !== total) throw new Error(`${source.name}: incomplete collection`);
  return [...repos.values()];
}

export async function fetchSourceRepos(source, { fetchImpl = fetch, pageDelayMs = 750 } = {}) {
  if (source.format === 'jevmade-wordpress') {
    return fetchJevMadeRepos(source, { fetchImpl, pageDelayMs });
  }
  if (source.format !== undefined) throw new Error(`unknown web source format: ${source.format}`);
  return extractRepos(await fetchText(source.url, source.name, fetchImpl));
}

// Other Jev directories are already human-filtered, which makes their outbound
// links a good candidate source. Only the repository names are taken: every one
// is then re-fetched from the GitHub API and scored like any other candidate, so
// nothing these pages claim about a project is carried over.
export async function harvestWebSources(sources = [], options) {
  const found = new Map();

  for (const source of sources) {
    try {
      const names = await fetchSourceRepos(source, options);
      log(`  ${names.length} repo links from ${source.name}`);
      for (const name of names) {
        const via = found.get(name) ?? [];
        found.set(name, [...via, source.name]);
      }
    } catch (err) {
      log(`web source failed (${source.name}): ${err.message}`);
    }
  }

  return found;
}
