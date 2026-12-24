import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fetchSourceRepos, harvestWebSources } from '../tools/lib/web.js';

const source = {
  name: 'jevmade.com',
  url: 'https://jevmade.com/wp-json/wp/v2/jevmade_experiment',
  format: 'jevmade-wordpress',
};
const html = { name: 'other', url: 'https://example.com/' };

function row(id, url = '', links = null) {
  return { id, meta: { jevmade_source_url: url, jevmade_links: links } };
}

function page1() {
  return Array.from({ length: 100 }, (_, i) => row(i + 1, i === 0 ? 'https://github.com/First/repo' : ''));
}

function response(rows, total = 102, pages = 2) {
  return new Response(JSON.stringify(rows), {
    headers: { 'X-WP-Total': String(total), 'X-WP-TotalPages': String(pages) },
  });
}

function mock(second = response([
  row(101, 'https://github.com/first/REPO.git'),
  row(102, 'https://example.com/?q=github.com/fake/repo', [
    { url: 'https://github.com/Second/repo/blob/main/README.md' },
    { url: 'https://example.com/github.com/another/fake' },
  ]),
]), first = response(page1())) {
  const calls = [];
  const fetchImpl = async (url, opts) => {
    const u = new URL(url);
    calls.push(u);
    assert.match(opts.headers['User-Agent'], /awesome-jev-bot/);
    if (u.hostname === 'example.com') return new Response('https://github.com/Other/repo');
    assert.equal(u.searchParams.get('per_page'), '100');
    assert.equal(u.searchParams.get('orderby'), 'id');
    assert.equal(u.searchParams.get('order'), 'asc');
    assert.equal(u.searchParams.get('_fields'), 'id,meta.jevmade_source_url,meta.jevmade_links');
    return u.searchParams.get('page') === '1' ? first : second;
  };
  return { calls, fetchImpl, pageDelayMs: 0 };
}

test('fetches every page, takes explicit creator links, deduplicates case and ignores non-GitHub URLs', async () => {
  const options = mock();
  assert.deepEqual(await fetchSourceRepos(source, options), ['First/repo', 'Second/repo']);
  assert.deepEqual(options.calls.map((u) => u.searchParams.get('page')), ['1', '2']);
});

test('uses the same paginated source for discovery and preserves ordinary HTML extraction', async () => {
  const found = await harvestWebSources([source, html], mock());
  assert.deepEqual([...found], [
    ['First/repo', ['jevmade.com']], ['Second/repo', ['jevmade.com']], ['Other/repo', ['other']],
  ]);
});

test('a failed later page cannot return partial data to discovery', async () => {
  const found = await harvestWebSources([source, html], mock(new Response('unavailable', { status: 503 })));
  assert.deepEqual([...found], [['Other/repo', ['other']]]);
  await assert.rejects(fetchSourceRepos(source, mock(new Response('unavailable', { status: 503 }))), /HTTP 503/);
});

test('rejects a short page, repeated ID, changed totals, missing headers and missing metadata', async (t) => {
  for (const [label, second, error] of [
    ['short page', response([row(101)]), /incomplete page/],
    ['repeated ID', response([row(100), row(102)]), /duplicate or unordered/],
    ['changed total', response([row(101), row(102)], 103, 2), /collection changed/],
    ['missing headers', new Response('[]'), /pagination header/],
    ['missing metadata', response([row(101), { id: 102 }]), /unexpected entry metadata/],
    ['inconsistent page count', response([row(101), row(102)], 102, 1), /collection changed/],
  ]) {
    await t.test(label, () => assert.rejects(fetchSourceRepos(source, mock(second)), error));
  }
});

test('rejects an unknown format rather than accidentally scanning only page one', async () => {
  await assert.rejects(fetchSourceRepos({ ...source, format: 'typo' }, mock()), /unknown web source format/);
});

test('handles a single full page without making a second request', async () => {
  const options = mock(undefined, response(page1(), 100, 1));
  assert.deepEqual(await fetchSourceRepos(source, options), ['First/repo']);
  assert.equal(options.calls.length, 1);
});

// Run the actual coverage entrypoint against an isolated registry (no writes
// to the real data files). One healthy HTML source is present in both cases.
function checkCoverage(partial) {
  const dir = mkdtempSync(join(tmpdir(), 'awesome-jev-coverage-'));
  try {
    mkdirSync(join(dir, 'topics'));
    mkdirSync(join(dir, 'data'));
    const write = (path, value) => writeFileSync(join(dir, path), JSON.stringify(value));
    write('topics/jev.json', { search: { webSources: [html, source] } });
    write('data/registry.json', { entries: [
      { id: 'github:second/repo', name: 'Second/repo', source: 'github', status: 'approved' },
      { id: 'github:unlisted/repo', name: 'Unlisted/repo', source: 'github', status: 'approved' },
    ] });
    const script = `
      const page1 = ${JSON.stringify(page1())};
      const page2 = ${JSON.stringify([row(101), row(102, 'https://github.com/Second/repo')])};
      globalThis.fetch = async (url) => {
        const u = new URL(url);
        if (u.hostname === 'example.com') return new Response('https://github.com/Other/repo');
        const page = u.searchParams.get('page');
        if (page === '2' && ${partial}) return new Response('error', { status: 503 });
        return new Response(JSON.stringify(page === '1' ? page1 : page2), {
          headers: { 'X-WP-Total': '102', 'X-WP-TotalPages': '2' },
        });
      };
      await import(${JSON.stringify(new URL('../tools/check-coverage.js', import.meta.url).href)});
    `;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
      cwd: dir, env: { ...process.env, TOPIC: 'jev' }, encoding: 'utf8', timeout: 10_000,
    });
    assert.equal(result.status, 0, result.stderr || result.stdout);
    const coverage = JSON.parse(readFileSync(join(dir, 'data/coverage.json'), 'utf8'));
    const registry = JSON.parse(readFileSync(join(dir, 'data/registry.json'), 'utf8'));
    assert.equal(coverage.runs.at(-1).complete, !partial);
    assert.equal(coverage.sources['jevmade.com'].lastHealthy, !partial);
    assert.equal(coverage.runs.at(-1).sourcesHealthy, partial ? 1 : 2);
    assert.equal(registry.entries.every(e => e.coverageComplete === !partial), true);
    const second = registry.entries.find(e => e.name === 'Second/repo');
    assert.deepEqual(second.foundIn, partial ? [] : ['jevmade.com']);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('coverage marks later-page entry as listed when complete', () => checkCoverage(false));
test('coverage refuses to mark exclusivity complete when the later page fails', () => checkCoverage(true));
