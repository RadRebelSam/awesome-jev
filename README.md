<img src="site/logo.svg" width="64" height="64" alt="">

# Awesome Jev [![Awesome](https://awesome.re/badge-flat.svg)](https://awesome.re)

> Tools, SDKs, integrations and examples for [Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev), the System One model from TypeSafe AI.
>
> **Browse it with search and filters: [awesomejev.radrebeldeveloper.com](https://awesomejev.radrebeldeveloper.com/)**
>
> The coverage claim is checked, not inferred: every day, each entry is looked for in the
> other public Jev directories - the two directory sites and the largest list repositories -
> and the count only stands when every source answered. `data/coverage.json` records what was
> checked, how many links each source returned, and when.

Jev is not a chatbot and not a coding model. You send it application state plus a list of
typed questions, and it returns one typed answer per question: a yes/no probability, one
option from a list you defined, or a position on a scale you defined. It does not emit
free text, which is why TypeSafe AI describes it as unable to hallucinate or produce a
type error. The company reports inference 40–200x faster than frontier LLMs on comparable
classification work, at $0.042 per million input tokens with output billed at zero.

Those numbers are the vendor's own. This list exists to collect what people actually build
with the model, so the claims can be checked against working code.

**New here?** Start with the [official launch post](https://typesafe.ai/blog/introducing-system-one-models-and-jev),
then the [LangChain harness walkthrough](https://www.langchain.com/blog/building-a-harness-with-jev).

## Contents

<!-- AUTO:BEGIN -->

### Moving fastest this week

- **[OpenByteInc/QuantDinger](https://github.com/OpenByteInc/QuantDinger)** - +162 stars in 7 days
- **[Finderchangchang/jev-chat-JARVIS](https://github.com/Finderchangchang/jev-chat-JARVIS)** - +54 stars in 7 days
- **[realZachi/pg-jev](https://github.com/realZachi/pg-jev)** - +54 stars in 7 days
- **[native-bond-lab/Jev-Interaction](https://github.com/native-bond-lab/Jev-Interaction)** - +22 stars in 7 days
- **[agentex-ai/SonicDecision](https://github.com/agentex-ai/SonicDecision)** - +20 stars in 7 days

### Official

- **[TypeSafe AI - Introducing System One Models and Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)** - The launch post from TypeSafe AI: what a System One model is, and what Jev returns instead of text.
- **[typesafe-ai/skills](https://github.com/typesafe-ai/skills)** - Agent skills for building with TypeSafe's System One API  
  <sub>2955 stars · MIT · updated 2026-10-23</sub>
- **[typesafe-ai/typesafe-sdk-python](https://github.com/typesafe-ai/typesafe-sdk-python)** - The official Python library for the TypeSafe API  
  <sub>323 stars · Python · MIT · updated 2026-11-25</sub>
- **[typesafe-ai/typesafe-sdk-js](https://github.com/typesafe-ai/typesafe-sdk-js)** - The official TypeScript/JavaScript library for the TypeSafe API  
  <sub>290 stars · TypeScript · MIT · updated 2026-12-09</sub>
- **[typesafe-ai/WorkflowEvals](https://github.com/typesafe-ai/WorkflowEvals)** - evals.typesafe.ai workflow code published  
  <sub>25 stars · Python · Apache-2.0 · updated 2026-12-08</sub>
- **[typesafe-ai/n8n-nodes-typesafe-ai](https://github.com/typesafe-ai/n8n-nodes-typesafe-ai)** - No description provided.  
  <sub>19 stars · TypeScript · MIT · updated 2026-12-18</sub>

### SDKs and clients

- **[dzhng/jevgrep](https://github.com/dzhng/jevgrep)** - Find code by asking what it does. A CLI for coding agents that uses Jev to discover relevant files and source context.  
  <sub>3391 stars · TypeScript · MIT · updated 2026-11-12</sub>
- **[ollaya-dev/ollaya](https://github.com/ollaya-dev/ollaya)** - Jev-compatible API server for open decision models. Ollama for decision models: pull and serve 29 model families (Laya, pplx-decider, Clef, Winnow, coba...) locally or self-hosted behind /v1/systemone. The TypeSafe SDK works unchanged: set its base URL and pick an open model. CLI, desktop app, Docker, MCP server, public bench.  
  <sub>1538 stars · Rust · Apache-2.0 · updated 2026-12-18</sub>
- **[wfzyx/von](https://github.com/wfzyx/von)** - The open-source System One decision model. Sub-15ms, non-autoregressive, local drop-in alternative to TypeSafe Jev.  
  <sub>920 stars · Python · Apache-2.0 · updated 2026-10-19</sub>
- **[gargpratyush/jev-router](https://github.com/gargpratyush/jev-router)** - Route to the cheapest model in claude code for your task using jev-router  
  <sub>690 stars · JavaScript · MIT · updated 2026-09-19</sub>
- **[Yinsongxu/LLM2Jev](https://github.com/Yinsongxu/LLM2Jev)** - Turn local language models into Jev-style structured decision models. Get results from text and images with prefill alone—no token-by-token decoding required.  
  <sub>503 stars · Python · Apache-2.0 · updated 2026-10-16</sub>
- **[vinilana/jev-gateway](https://github.com/vinilana/jev-gateway)** - An easy way to use jev with your coding agent for tool calling reasoning  
  <sub>326 stars · TypeScript · MIT · updated 2026-11-23</sub>
- **[logan-markewich/jeff](https://github.com/logan-markewich/jeff)** - A self-hosted drop-in replacement for TypeSafe's jev, powered by GliFormer.  
  <sub>324 stars · Python · MIT · updated 2026-09-20</sub>
- **[aowang-ai/jev-trade](https://github.com/aowang-ai/jev-trade)** - Live Jev trader on Hyperliquid  
  <sub>235 stars · TypeScript · updated 2026-12-14</sub>
- **[jexp/neo4jev](https://github.com/jexp/neo4jev)** - Typesafe.ai System One Model Jev navigating a Neo4j graph by using a classifier over neighbouring relationships  
  <sub>195 stars · Jupyter Notebook · MIT · updated 2026-09-18</sub>
- **[juspay/neurolink](https://github.com/juspay/neurolink)** - The pipe layer of an AI nervous system — one interface connecting provider neurons to your application, across three inference types: generate, stream, and a calibrated decide (via TypeSafe Jev). MCP-native, voice (TTS/STT/realtime), RAG, memory, file processors. Powers Tara, Yama and Clairvoyance at Juspay.  
  <sub>185 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[zwliJay/jev-forge](https://github.com/zwliJay/jev-forge)** - An open training and inference stack for Jev-style decision models.  Train models to score dynamic candidate branches from a shared prefix, with support for high-cardinality choice, calibration, and fast batched inference.  
  <sub>165 stars · Python · updated 2026-10-16</sub>
- **[YUTA-fywoo/jev-gui-delegate](https://github.com/YUTA-fywoo/jev-gui-delegate)** - AI-assisted Windows and Chrome GUI delegation for Codex: task contracts, local execution, Jev semantic decisions, recovery and outcome verification.  
  <sub>164 stars · Python · updated 2026-09-27</sub>
- **[daseinlabs/open-jev](https://github.com/daseinlabs/open-jev)** - Open Jev implementation with custom finetuning  
  <sub>138 stars · Python · MIT · updated 2026-12-17</sub>
- **[fazlerocks/jevmail](https://github.com/fazlerocks/jevmail)** - Open-source AI email triage for Gmail. Sorts your inbox into Needs reply, Updates, Promos, Sales and Spam with Jev, TypeSafe AI's decision model, via Vercel AI Gateway. Read-only, runs locally, 1,000 emails in about a minute for 3 cents.  
  <sub>112 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[arimanyus/warrenduffer](https://github.com/arimanyus/warrenduffer)** - AI-driven intraday trading bot for Indian stocks. Jev ranks the Nifty 50 every 15s; code sizes each trade and places the stop; orders go live through Zerodha Kite or Kotak Neo. Day replay, kill switch, daily loss halt, terminal dashboard.  
  <sub>108 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[AboveColin/HA-Jev](https://github.com/AboveColin/HA-Jev)** - Ask your house a question, get a number back. Home Assistant integration for TypeSafe Jev: typed answers as sensors, four actions for automations, and a conversation agent for Assist.  
  <sub>93 stars · Python · MIT · updated 2026-11-12</sub>
- **[advent259141/Astrbot_plugin_Heartflow](https://github.com/advent259141/Astrbot_plugin_Heartflow)** - 简单的心流机制群聊主动回复插件  
  <sub>90 stars · Python · AGPL-3.0 · updated 2026-10-23</sub>
- **[agentex-ai/SonicDecision](https://github.com/agentex-ai/SonicDecision)** - 🔱SonicDecision — Pure-JEPA multilingual System-1 decision routing (63.5–327.3 MiB, multimodal & 5-language SDKs). 纯 JEPA 多语言 System-1 决策路由模型（零自回归解码、校准级联、多模态与五语言 SDK）。  
  <sub>85 stars · Python · updated 2026-12-22</sub>
- **[f/jev-leftpad](https://github.com/f/jev-leftpad)** - Left-pad strings with TypeSafe AI's Jev. For reasons.  
  <sub>84 stars · JavaScript · MIT · updated 2026-12-16</sub>
- **[ikermoel/open-alternative-jev](https://github.com/ikermoel/open-alternative-jev)** - Open-source alternative to TypeSafe's Jev: a System One style model layer that gives typed, calibrated decisions from any open-weights LLM in one forward pass (HF + vLLM), with honest benchmarks  
  <sub>83 stars · Python · Apache-2.0 · updated 2026-09-25</sub>
- **[bladedevoff/stuntd](https://github.com/bladedevoff/stuntd)** - Local proxy that learns your app's typed LLM decisions and answers them with a Laya head. Jev and OpenAI compatible.  
  <sub>77 stars · Python · Apache-2.0 · updated 2026-10-11</sub>
- **[patchy631/jev-as-judge](https://github.com/patchy631/jev-as-judge)** - No description provided.  
  <sub>73 stars · Python · updated 2026-09-20</sub>
- **[spring-ai-community/spring-ai-typesafe](https://github.com/spring-ai-community/spring-ai-typesafe)** - Archived: moved to Spring AI and Spring AI Decision Extensions  
  <sub>67 stars · Java · Apache-2.0 · updated 2026-11-20</sub>
- **[fidecastro/jevify](https://github.com/fidecastro/jevify)** - Supersimple way to serve LLMs as a Jev-like endpoint  
  <sub>60 stars · Python · MIT · updated 2026-12-22</sub>
- **[mattn/go-jev](https://github.com/mattn/go-jev)** - Go SDK and CLI for TypeSafe Jev: typed decisions (yes/no, choice, score) from a model  
  <sub>47 stars · Go · MIT · updated 2026-11-20</sub>
- **[TypeSafeAI/jev-harness](https://github.com/TypeSafeAI/jev-harness)** - A custom coding harness for TypeSafe AI's Jev: an LLM proposes, Jev answers narrow questions, code decides, every step leaves a receipt.  
  <sub>47 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[Chuf-H/jev-tree](https://github.com/Chuf-H/jev-tree)** - Jev-native probability tree and graph runtime for verifiable multi-step decision making.  
  <sub>45 stars · Python · Apache-2.0 · updated 2026-09-23</sub>
- **[grandamenium/jev-anything](https://github.com/grandamenium/jev-anything)** - Agent skill for designing, building, testing, and tuning bounded JEV decision layers  
  <sub>45 stars · Python · MIT · updated 2026-09-24</sub>
- **[hunkim/solar-mini4-jev](https://github.com/hunkim/solar-mini4-jev)** - No description provided.  
  <sub>44 stars · Python · updated 2026-09-24</sub>
- **[agencyenterprise/jev-recipes](https://github.com/agencyenterprise/jev-recipes)** - 248 small Jev decisions for JavaScript and TypeScript: route, rerank, gate, grade, compare, and label text for agents, RAG, support, code review, and music. Each returns a typed result with explicit uncertainty. Plug into Vercel AI SDK or LangChain agents, import one recipe, or run the CLI with JSON from any language.  
  <sub>37 stars · TypeScript · MIT · updated 2026-11-06</sub>
- **[bhaiG-de/jev-design-test](https://github.com/bhaiG-de/jev-design-test)** - Jev shadcn-block generator  
  <sub>36 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[amithgc/local-jev](https://github.com/amithgc/local-jev)** - A local, offline System One server compatible with TypeSafe's Jev API. It answers typed yes/no, category and score questions with small open models.  
  <sub>33 stars · Python · MIT · updated 2026-09-21</sub>
- **[jwuthri-cloud/SelfJev](https://github.com/jwuthri-cloud/SelfJev)** - Self-hosted decision model (selfjev-4b) with a Jev-compatible API: Python SDK, server, fine-tuning and RLCD.  
  <sub>33 stars · Python · Apache-2.0 · updated 2026-11-29</sub>
- **[TypeLLM/pijev](https://github.com/TypeLLM/pijev)** - Permutation Invariant Jev  
  <sub>33 stars · Python · Apache-2.0 · updated 2026-09-28</sub>
- **[JamesANZ/opt-in-digital-duty-of-care](https://github.com/JamesANZ/opt-in-digital-duty-of-care)** - Get Digital Duty of Care and feed controls without the government forcing them on you. Opt in: run your own browser and choose the filters yourself.  
  <sub>30 stars · TypeScript · MIT · updated 2026-11-19</sub>
- **[arjun988/Kev](https://github.com/arjun988/Kev)** - Open-source System One decision engine. Typed choice / score / noul with calibrated probabilities. Self-host with Ollama or any OpenAI-compatible model. Apache-2.0.  
  <sub>28 stars · TypeScript · Apache-2.0 · updated 2026-09-23</sub>
- **[krzyzanowskim/TypeSafe](https://github.com/krzyzanowskim/TypeSafe)** - TypeSafe SDK in Swift  
  <sub>28 stars · Swift · MIT · updated 2026-10-22</sub>
- **[evoke-build/evoke](https://github.com/evoke-build/evoke)** - Software, by reflex. An open runtime that turns human intent into inspectable plans across small, composable programs, with explicit permissions and human approval before irreversible actions.  
  <sub>27 stars · Rust · Apache-2.0 · updated 2026-10-04</sub>
- **[campusx-official/jev-demo](https://github.com/campusx-official/jev-demo)** - A simple demo using jev  
  <sub>26 stars · Python · updated 2026-09-24</sub>
- **[reachjalil/jevlogs](https://github.com/reachjalil/jevlogs)** - Open-source Jev log triage for OpenTelemetry. Score the signal before expensive LLM analysis.  
  <sub>24 stars · JavaScript · MIT · updated 2026-10-04</sub>
- **[sorrycc/typesafe-snake](https://github.com/sorrycc/typesafe-snake)** - Snake auto-played by TypeSafe's Jev model: one System One choice per tick, legal moves and facts generated in code  
  <sub>24 stars · TypeScript · updated 2026-09-17</sub>
- **[thusinh1969/BrighTO_Router](https://github.com/thusinh1969/BrighTO_Router)** - BrighTO LLM Router: free open-source, ultra-fast Rust LLM gateway/router and LiteLLM/Bifrost alternative with OpenAI + Anthropic APIs, Claude CLI bridge for OpenAI-compatible models, Qwen3.8 dual protocol, model load balancing, fallback routing, team API keys, token budgets, SystemOne decisions for Ollaya/Laya, JEV/DJEV and Quyết.  
  <sub>23 stars · Rust · Apache-2.0 · updated 2026-12-22</sub>
- **[gopinav/jev-demo](https://github.com/gopinav/jev-demo)** - Jev + TypeScript SDK demo  
  <sub>22 stars · TypeScript · updated 2026-09-26</sub>
- **[ktaletsk/jevframe](https://github.com/ktaletsk/jevframe)** - Semantic AI for pandas and Polars: classify text, analyze sentiment, and score DataFrame rows with natural-language questions and full probabilities using TypeSafe Jev.  
  <sub>22 stars · Python · MIT · updated 2026-09-24</sub>
- **[rayanweragala/jev-call-router](https://github.com/rayanweragala/jev-call-router)** - Library that uses Jev by TypeSafe AI as the decision layer for phone calls  
  <sub>21 stars · HTML · MIT · updated 2026-09-25</sub>
- **[rhighs/jev-code](https://github.com/rhighs/jev-code)** - Rust SDK and coding agent built on Jev typed decisions and validated syntax trees.  
  <sub>21 stars · Rust · MIT · updated 2026-12-14</sub>
- **[romaluev/jev-ego](https://github.com/romaluev/jev-ego)** - Fast browser agent for ego lite. One TypeSafe request per step; an agent or Jev picks the move.  
  <sub>21 stars · TypeScript · updated 2026-12-10</sub>
- **[d-date/swift-jev](https://github.com/d-date/swift-jev)** - A Swift client for TypeSafe AI's Jev — typed judgements, not text  
  <sub>20 stars · Swift · MIT · updated 2026-11-08</sub>
- **[Ray-Hughes/jevalyn](https://github.com/Ray-Hughes/jevalyn)** - The decision layer for your Rails app. A Rails-native wrapper around TypeSafe's Jev System One API: typed, calibrated decisions in your control flow.  
  <sub>20 stars · Ruby · MIT · updated 2026-09-21</sub>
- **[Sivasuthan9/fovea](https://github.com/Sivasuthan9/fovea)** - A fast image decision model 🚀 | 1k+ downloads in first 2 weeks on HF🤗  
  <sub>20 stars · Python · Apache-2.0 · updated 2026-11-28</sub>
- **[vercel-labs/jev-ai-sdk-form-router](https://github.com/vercel-labs/jev-ai-sdk-form-router)** - Route form submissions to the right people with Jev and AI SDK.  
  <sub>20 stars · TypeScript · MIT · updated 2026-09-22</sub>
- **[Skyvern-AI/jevscape](https://github.com/Skyvern-AI/jevscape)** - RuneBench harness for TypeSafe's Jev: bounded action catalog, tick-mode controller and a live dashboard  
  <sub>19 stars · TypeScript · updated 2026-09-18</sub>
- **[zhulinchng/jevper](https://github.com/zhulinchng/jevper)** - Jev-shaped (TypeSafe System One) classification wrapper over OpenAI-like clients  
  <sub>19 stars · Python · Apache-2.0 · updated 2026-10-07</sub>
- **[monotykamary/reflex](https://github.com/monotykamary/reflex)** - One reflex to every coding agent you run in herdr — a Mac edge rail, an ⌥⌥ ask bar and a phone remote, routed by a System 1 model (Jev). Core in Bend, its laws proved.  
  <sub>18 stars · Swift · MIT · updated 2026-12-22</sub>
- **[nvkudva/ollajev](https://github.com/nvkudva/ollajev)** - Run System One decision models from Hugging Face locally behind the Jev / System One API, Ollama style  
  <sub>18 stars · Python · Apache-2.0 · updated 2026-12-10</sub>
- **[paramjeetn/jev-cookbook](https://github.com/paramjeetn/jev-cookbook)** - The complete cookbook for Jev by TypeSafe AI — 120+ use cases, 10 runnable examples, 4 composition patterns, and first-principles theory for the world's first System One AI model.  
  <sub>18 stars · Python · MIT · updated 2026-09-22</sub>
- **[AsheeHuang/Jevboard](https://github.com/AsheeHuang/Jevboard)** - 透過 Jev 改善注音輸入法選字的概念驗證 | A proof of concept for improving Bopomofo IME character selection with Jev  
  <sub>17 stars · C# · MIT · updated 2026-10-04</sub>
- **[globalmpc/jev-router-effort](https://github.com/globalmpc/jev-router-effort)** - No description provided.  
  <sub>17 stars · JavaScript · MIT · updated 2026-12-22</sub>
- **[Nisaka520/JevBystander](https://github.com/Nisaka520/JevBystander)** - 安卓无障碍版微信判读：只读屏、只弹 3 条 Toast（意图 / 情绪 / 着急 / 建议），不生成回复文案、不发送 · 零第三方依赖，APK 861 KB  
  <sub>17 stars · Kotlin · MIT · updated 2026-10-06</sub>
- **[rottenpen/agent-stardew](https://github.com/rottenpen/agent-stardew)** - 星露谷农场小助手：Jev 自主游玩、dsh 插件、独立 CLI 与 SMAPI Mod  
  <sub>17 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[columnar-tech/jevaro](https://github.com/columnar-tech/jevaro)** - Jev + Arrow  
  <sub>16 stars · Python · Apache-2.0 · updated 2026-10-22</sub>
- **[syumai/jevyoumean](https://github.com/syumai/jevyoumean)** - Semantic "Did you mean?" for any CLI — wraps commands and uses TypeSafe's Jev to match subcommand typos by intent, not edit distance.  
  <sub>16 stars · Go · MIT · updated 2026-12-16</sub>
- **[a3165458/ai-trading](https://github.com/a3165458/ai-trading)** - JEV/this-that decision loop for Lighter.xyz BTC and ETH perps with a BUY/SELL web blotter  
  <sub>14 stars · Python · updated 2026-10-02</sub>
- **[arielweinberger/jev-autopilot](https://github.com/arielweinberger/jev-autopilot)** - This demo uses Jev from TypeSafe AI to autonomously fly a drone in a random city from point A to point B, avoiding obstacles along the way. A trip costs $0.01.  
  <sub>14 stars · TypeScript · updated 2026-09-17</sub>
- **[CharlesFeng0314/JEV_sees](https://github.com/CharlesFeng0314/JEV_sees)** - Eyes are All JEV Needs - real time visual devisions from RGB, video and RGB-D cameras.  
  <sub>14 stars · Python · MIT · updated 2026-10-12</sub>
- **[NicolasMontone/jev-memory](https://github.com/NicolasMontone/jev-memory)** - Jev-backed long-term memory layer (write/retrieve/evict) for the Vercel AI SDK  
  <sub>14 stars · TypeScript · updated 2026-09-18</sub>
- **[atharvamhaske/typesafe-sdk-go](https://github.com/atharvamhaske/typesafe-sdk-go)** - unofficial go sdk for typesafe ai. not affiliated with or endorsed by typesafe ai. a side project built to fill the missing go sdk gap, for the community to use.  
  <sub>13 stars · Go · MIT · updated 2026-09-21</sub>
- **[franckverrot/lev](https://github.com/franckverrot/lev)** - Jev-style decision model based on LFM2.5-350M  
  <sub>13 stars · Python · Apache-2.0 · updated 2026-09-21</sub>
- **[polku-learning/jev-browser](https://github.com/polku-learning/jev-browser)** - One grounded Jev/Playwright core: typed SDK, persistent CLI, and MCP server with native browser operations and deterministic assertions.  
  <sub>13 stars · JavaScript · Apache-2.0 · updated 2026-12-17</sub>
- **[tontoko/jev-browser](https://github.com/tontoko/jev-browser)** - One grounded Jev/Playwright core: typed SDK, persistent CLI, and MCP server with native browser operations and deterministic assertions.  
  <sub>13 stars · JavaScript · Apache-2.0 · updated 2026-12-17</sub>
- **[us/jev-local](https://github.com/us/jev-local)** - Local Jev-compatible evaluation server: POST /v1/systemone with typed noul/choice/score, open weights, no waitlist  
  <sub>13 stars · Python · updated 2026-09-18</sub>
- **[chaitin/Decis](https://github.com/chaitin/Decis)** - Self-hosted, Jev-compatible decision-model API — one /v1/systemone endpoint, open weights (Laya, kev), one Docker image per engine.  
  <sub>12 stars · Python · Apache-2.0 · updated 2026-10-06</sub>
- **[dongxinsuperman/jev-phone](https://github.com/dongxinsuperman/jev-phone)** - Jev 多模态手机自动化：面向 Android、iOS、HarmonyOS 的独立 Python 点击 SDK，毫秒级本地处理。 Jev-powered multimodal mobile automation: a standalone Python tap SDK for Android, iOS and HarmonyOS, with millisecond-level local processing.  
  <sub>12 stars · Python · MIT · updated 2026-10-15</sub>
- **[E1Byte/wechat-jev-android](https://github.com/E1Byte/wechat-jev-android)** - 安卓版微信一对一聊天实时分析助手 · LSPosed 模块，调 TypeSafe Jev 决策模型分析情绪/意图/潜台词，气泡下方本地卡片显示（只读不发）  
  <sub>12 stars · Kotlin · MIT · updated 2026-09-27</sub>
- **[feuersteiner/judgy](https://github.com/feuersteiner/judgy)** - Zero-dependency TypeScript utilities for decision models. Lodash, but the callback is a sentence.  
  <sub>12 stars · TypeScript · MIT · updated 2026-12-09</sub>
- **[frostney/clean-code-review](https://github.com/frostney/clean-code-review)** - Every code file in a pull request, judged against Uncle Bob's Clean Code by TypeSafe's Jev, then reviewed by Luna. Built on eve and Next.js.  
  <sub>12 stars · TypeScript · MIT · updated 2026-10-13</sub>
- **[Premo-Cloud/typesafe-sdk-java](https://github.com/Premo-Cloud/typesafe-sdk-java)** - Community Java SDK for Jev, TypeSafe's System One model: typed questions in, typed answers with calibrated probabilities out. Java 17+, Spring Boot starter (unofficial)  
  <sub>12 stars · Java · MIT · updated 2026-10-21</sub>
- **[saibimajdi/typesafeai-dotnet-sdk](https://github.com/saibimajdi/typesafeai-dotnet-sdk)** - Community .NET SDK for the TypeSafe AI System One API — typed noul, choice, and score questions with structured, confidence-scored answers. Not affiliated with TypeSafe AI.  
  <sub>12 stars · C# · MIT · updated 2026-12-21</sub>
- **[ticofab/scala-jev-sdk](https://github.com/ticofab/scala-jev-sdk)** - Scala SDK for Jev. No effect system bundled.  
  <sub>12 stars · Scala · Apache-2.0 · updated 2026-11-08</sub>
- **[assistant-ui/jevia](https://github.com/assistant-ui/jevia)** - outcome-aware & adaptive model routing for coding agents with deterministic cache powered by Jev  
  <sub>11 stars · Rust · MIT · updated 2026-12-19</sub>
- **[GiesN/typesafe-jev-workflow](https://github.com/GiesN/typesafe-jev-workflow)** - No description provided.  
  <sub>11 stars · Python · updated 2026-09-16</sub>
- **[Nyarlathoteppppp/pi-jev-context](https://github.com/Nyarlathoteppppp/pi-jev-context)** - Model performance first. Token savings second. A Pi extension with freshness-aware read dedupe, Jev log filtering, and searchable verbatim recall. Keeps existing message history intact.  
  <sub>11 stars · TypeScript · MIT · updated 2026-11-22</sub>
- **[aleskxyz/kev-onnx](https://github.com/aleskxyz/kev-onnx)** - Self-hosted, TypeSafe-compatible /v1/systemone API server for the KEV decision model - CPU-only ONNX inference via FastAPI, no GPU required.  
  <sub>10 stars · Python · Apache-2.0 · updated 2026-09-27</sub>
- **[dougsong/jev-android](https://github.com/dougsong/jev-android)** - A Kotlin Android SDK for UI automation powered by TypeSafe Jev, with an accessibility runtime and sample app.  
  <sub>10 stars · Kotlin · MIT · updated 2026-09-20</sub>
- **[captain-corgi/typesafe-sdk-go](https://github.com/captain-corgi/typesafe-sdk-go)** - Community TypeSafe SDK in Golang  
  <sub>9 stars · Go · MIT · updated 2026-11-22</sub>
- **[haileyok/typesafe-client](https://github.com/haileyok/typesafe-client)** - Unofficial Go and Rust clients for the TypeSafe AI System One API (Jev)  
  <sub>9 stars · Rust · MIT · updated 2026-09-26</sub>
- **[jekhov/jekhov](https://github.com/jekhov/jekhov)** - Policy-bounded Jev target selection for resilient Playwright workflows  
  <sub>9 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[replynodes/jev-web-analyzer](https://github.com/replynodes/jev-web-analyzer)** - See what Jev thinks about your SaaS website — powered by ReplyNodes web context and Vercel AI Gateway.  
  <sub>9 stars · TypeScript · Apache-2.0 · updated 2026-11-20</sub>
- **[Tangerg/typesafe-sdk-go](https://github.com/Tangerg/typesafe-sdk-go)** - Go SDK for the TypeSafe AI API — typed questions in, probability distributions out.  
  <sub>9 stars · Go · MIT · updated 2026-09-19</sub>
- **[AbdelStark/bicameral](https://github.com/AbdelStark/bicameral)** - Hybrid coding harness: System 2 writes, System 1 (Jev) runs reflexes.  
  <sub>8 stars · TypeScript · MIT · updated 2026-09-16</sub>
- **[antiyro/jevdroid](https://github.com/antiyro/jevdroid)** - A typed Python framework for controlling Android over ADB with Jev.  
  <sub>8 stars · Python · MIT · updated 2026-09-19</sub>
- **[devbackend/jevgo](https://github.com/devbackend/jevgo)** - Unofficial Go client for the TypeSafe AI System One API (Jev) — typed questions in, calibrated answers out.  
  <sub>8 stars · Go · MIT · updated 2026-09-21</sub>
- **[doronp/jevc](https://github.com/doronp/jevc)** - Compile agent policy prose into deterministic verdict programs: narrow evidence questions for the model, the verdict computed in code. Install: npm i -g jev-compiler  
  <sub>8 stars · TypeScript · Apache-2.0 · updated 2026-11-17</sub>
- **[elbruno/ElBruno.AI.Decisions](https://github.com/elbruno/ElBruno.AI.Decisions)** - .NET 10 decision SDK: Choose, Score, and Assess with Microsoft Foundry (Microsoft-Decision-1), native local Ollama System One models, and TypeSafe AI Jev. One API, probabilities instead of paragraphs.  
  <sub>8 stars · C# · MIT · updated 2026-12-13</sub>
- **[elbruno/ElBruno.AI.Jev](https://github.com/elbruno/ElBruno.AI.Jev)** - .NET 10 decision SDK: Choose, Score, and Assess with Microsoft Foundry (Microsoft-Decision-1), native local Ollama System One models, and TypeSafe AI Jev. One API, probabilities instead of paragraphs.  
  <sub>8 stars · C# · MIT · updated 2026-12-13</sub>
- **[flaviusapop/jev-router](https://github.com/flaviusapop/jev-router)** - Routes each turn in Claude Code, Codex, Grok and opencode to the cheapest model and reasoning depth that can finish it, using TypeSafe Jev  
  <sub>8 stars · JavaScript · MIT · updated 2026-09-18</sub>
- **[joevidev/ui-generator-instinct-jev](https://github.com/joevidev/ui-generator-instinct-jev)** - No description provided.  
  <sub>8 stars · TypeScript · updated 2026-10-11</sub>
- **[kataras/jev](https://github.com/kataras/jev)** - A Go client for the TypeSafe AI's System One API and its model, Jev.  
  <sub>8 stars · Go · MIT · updated 2026-12-18</sub>
- **[laurentkempe/TypeSafeJevPlayground](https://github.com/laurentkempe/TypeSafeJevPlayground)** - TypeSafe Jev Playground - idiomatic .NET port of typesafe-ai/typesafe-sdk-js v0.7.0  
  <sub>8 stars · C# · updated 2026-11-03</sub>
- **[leftspace89/JevBird](https://github.com/leftspace89/JevBird)** - No description provided.  
  <sub>8 stars · Python · MIT · updated 2026-10-04</sub>
- **[NSStudent/JevSwiftSDK](https://github.com/NSStudent/JevSwiftSDK)** - An independent, type-safe Swift SDK for TypeSafe Jev, with async/await, batching, retries, and SPM support.  
  <sub>8 stars · Swift · MIT · updated 2026-09-19</sub>
- **[sugarforever/tryjev](https://github.com/sugarforever/tryjev)** - Jev Playground  
  <sub>8 stars · Svelte · MIT · updated 2026-09-25</sub>
- **[umianta/jev-vllm](https://github.com/umianta/jev-vllm)** - No description provided.  
  <sub>8 stars · Python · Apache-2.0 · updated 2026-09-26</sub>
- **[ApurvaMisra/system_one_model_course](https://github.com/ApurvaMisra/system_one_model_course)** - Local Jupyter notebooks for the Building with Jev and System One Models course  
  <sub>7 stars · Jupyter Notebook · updated 2026-10-22</sub>
- **[ArmanJR/Jev-Persian-Benchmark](https://github.com/ArmanJR/Jev-Persian-Benchmark)** - A Quick Typesafe's Jev Evaluation on Persian  
  <sub>7 stars · Python · updated 2026-10-13</sub>
- **[gilljon/typesafe-ai-rs](https://github.com/gilljon/typesafe-ai-rs)** - Independent async and blocking Rust SDK for the TypeSafe AI System One API  
  <sub>7 stars · Rust · MIT · updated 2026-12-17</sub>
- **[hoangnb24/paseo-supervision](https://github.com/hoangnb24/paseo-supervision)** - Paseo plugin for supervising Lead–Peer communication protocol drift with Jev  
  <sub>7 stars · TypeScript · Apache-2.0 · updated 2026-11-05</sub>
- **[joshhu/jevtest](https://github.com/joshhu/jevtest)** - 情緒測謊器：嘴上說「好」，心裡真的好嗎？用 TypeSafe Jev（System One 模型）透過 OpenRouter 即時判斷，並與一般 LLM 對照  
  <sub>7 stars · HTML · updated 2026-09-20</sub>
- **[joshmn/typesafe-sdk](https://github.com/joshmn/typesafe-sdk)** - Ruby client for typesafe.ai  
  <sub>7 stars · Ruby · MIT · updated 2026-12-12</sub>
- **[lgy1027/jevshield](https://github.com/lgy1027/jevshield)** - Sub-100ms security gate for AI agent tool calls, powered by TypeSafe's Jev (System-1) decision model. Single-request Choice/Noul/Score evaluation, dual-factor blocking matrix, calibrated-confidence routing, fail-closed parsing, zero-config local fallback. LangChain-ready.  
  <sub>7 stars · Python · Apache-2.0 · updated 2026-09-24</sub>
- **[luigivis/jev-sdk-java](https://github.com/luigivis/jev-sdk-java)** - Type-safe Java 21 client for the TypeSafe AI Jev (System One) decision API  
  <sub>7 stars · Java · MIT · updated 2026-09-22</sub>
- **[Parth308/jevguard](https://github.com/Parth308/jevguard)** - No description provided.  
  <sub>7 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[scienthoon/jev-ood-calibration](https://github.com/scienthoon/jev-ood-calibration)** - Independent calibration test of TypeSafe's Jev on a task it cannot have seen: 900 rule-generated support tickets (choice / score / boolean) plus 3 public benchmarks via Vercel AI Gateway. Raw responses, ECE with noise floor, temperature refit, per-type sign of miscalibration. Reproducible for ~$0.06.  
  <sub>7 stars · Python · MIT · updated 2026-10-05</sub>
- **[TypeSafeAI/typesafe-router](https://github.com/TypeSafeAI/typesafe-router)** - Route models and tools with TypeSafe  
  <sub>7 stars · TypeScript · updated 2026-09-26</sub>
- **[ZTRRTUO/Jev-PhoneControl](https://github.com/ZTRRTUO/Jev-PhoneControl)** - Visual Android automation powered by three agents: vision, a text-only supervisor, and TypeSafe JEV. Executes actions through ADB with a local web console.  
  <sub>7 stars · Python · updated 2026-09-26</sub>
- **[0x7067/jev-browse](https://github.com/0x7067/jev-browse)** - Browser automation with Jev (TypeSafe) as decision model  
  <sub>6 stars · JavaScript · MIT · updated 2026-10-17</sub>
- **[1104480426-hash/jev-wingman](https://github.com/1104480426-hash/jev-wingman)** - 基于 Jev 的聊天决策辅助：读当前聊天窗口，只返回类型化判定与置信度，不生成回复。QQ / 飞书 / 抖音实测可用。· An on-device chat co-pilot built on Jev — typed verdicts instead of prose, no package allowlist.  
  <sub>6 stars · Java · MIT · updated 2026-09-23</sub>
- **[cheeaun/jevmoji](https://github.com/cheeaun/jevmoji)** - Type anything. Get related emojis scored 0–3 with Jev.  
  <sub>6 stars · JavaScript · MIT · updated 2026-10-15</sub>
- **[DoGMaTiiC/hermes-jev](https://github.com/DoGMaTiiC/hermes-jev)** - Hermes Agent plugin: route each turn to the one skill that fits, via TypeSafe Jev on the Vercel AI Gateway. Fail-open, opt-in, stdlib only.  
  <sub>6 stars · Python · updated 2026-09-25</sub>
- **[exfly/laya-jev-compatible-server](https://github.com/exfly/laya-jev-compatible-server)** - A TypeSafe Jev-compatible HTTP server (POST /v1/systemone)  
  <sub>6 stars · Python · updated 2026-09-20</sub>
- **[gudcks/jev-java](https://github.com/gudcks/jev-java)** - Unofficial Java SDK for TypeSafe Jev and Vercel AI Gateway, with Spring Boot and WebClient support  
  <sub>6 stars · Java · MIT · updated 2026-11-28</sub>
- **[gudcks0305/jev-java](https://github.com/gudcks0305/jev-java)** - Unofficial Java SDK for TypeSafe Jev and Vercel AI Gateway, with Spring Boot and WebClient support  
  <sub>6 stars · Java · MIT · updated 2026-11-28</sub>
- **[Hawxy/TypeSafeAI.Net](https://github.com/Hawxy/TypeSafeAI.Net)** - .NET SDK for the TypeSafe AI platform  
  <sub>6 stars · C# · Apache-2.0 · updated 2026-10-23</sub>
- **[Olti1947/jev-java](https://github.com/Olti1947/jev-java)** - Idiomatic Java SDK for TypeSafe AI Jev System One decision engine  
  <sub>6 stars · Java · updated 2026-09-26</sub>
- **[sanamhub/typesafe-dotnet](https://github.com/sanamhub/typesafe-dotnet)** - Unofficial .NET client for the TypeSafe AI System One API  
  <sub>6 stars · C# · MIT · updated 2026-12-22</sub>
- **[shitianfang/wakegate](https://github.com/shitianfang/wakegate)** - Ask Jev whether a sleeping agent's wakeup is worth a full LLM turn before you resume it. A fail-open wake gate for long-running agents on Workers, Durable Objects and Node.  
  <sub>6 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[smartaces/jev-plays-streetfighter-2](https://github.com/smartaces/jev-plays-streetfighter-2)** - No description provided.  
  <sub>6 stars · Python · updated 2026-09-21</sub>
- **[Stumble/jev-go](https://github.com/Stumble/jev-go)** - Community Go SDK for TypeSafe AI Jev / System One  
  <sub>6 stars · Go · MIT · updated 2026-09-18</sub>
- **[tiandee/codex-jev-router](https://github.com/tiandee/codex-jev-router)** - No description provided.  
  <sub>6 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[zcoder-run/rust-sysone](https://github.com/zcoder-run/rust-sysone)** - System One TypeSafe AI Rust Client (unofficial)  
  <sub>6 stars · Rust · Apache-2.0 · updated 2026-10-31</sub>
- **[3clyp50/a0-typesafe-ai](https://github.com/3clyp50/a0-typesafe-ai)** - TypeSafe AI Jev judgments for Agent Zero, with typed tools and probability cards.  
  <sub>5 stars · Python · MIT · updated 2026-10-14</sub>
- **[alterhq/typesafe-sdk-swift](https://github.com/alterhq/typesafe-sdk-swift)** - Unofficial Swift library for the TypeSafe API  
  <sub>5 stars · Swift · MIT · updated 2026-09-15</sub>
- **[cipherTing/sael](https://github.com/cipherTing/sael)** - Go client for the TypeSafe System One API (Jev) — the first piece of sael, a content-safety classifier for an AI request relay  
  <sub>5 stars · Go · MIT · updated 2026-12-20</sub>
- **[clouatre-labs/decisions-judge-mcp](https://github.com/clouatre-labs/decisions-judge-mcp)** - Typed decisions for AI agents as an MCP tool: yes/no probability (noul), choice, and score in one fast request. Backed by Cloudflare's Clef decision model via Workers AI.  
  <sub>5 stars · JavaScript · Apache-2.0 · updated 2026-12-21</sub>
- **[dtunai/cu-Jev](https://github.com/dtunai/cu-Jev)** - cuda-Jev — a CUDA-native Jev System One decision inference engine. Jev compatible API, examples, and reproducible benchmarks.  
  <sub>5 stars · C · Apache-2.0 · updated 2026-09-23</sub>
- **[gi-dellav/jevdo](https://github.com/gi-dellav/jevdo)** - Harness for System One Model | Connects Jev (or another decision model) to your shell  
  <sub>5 stars · Python · MIT · updated 2026-10-19</sub>
- **[gruggiero/typesafe4s](https://github.com/gruggiero/typesafe4s)** - A type safe Typesafe Scala 3 SDK  
  <sub>5 stars · Scala · Apache-2.0 · updated 2026-12-15</sub>
- **[InsaneArts/typesafe-sdk-swift](https://github.com/InsaneArts/typesafe-sdk-swift)** - Swift SDK for TypeSafe AI  
  <sub>5 stars · Swift · MIT · updated 2026-10-17</sub>
- **[IslamBaraka90/jev-typesafe-real-financial-use-cases](https://github.com/IslamBaraka90/jev-typesafe-real-financial-use-cases)** - Fifty real-world financial use cases for TypeSafe's Jev model: typed, structured LLM answers over ledgers, fraud, portfolios, trades and filings, each graded against data where the right answer is known.  
  <sub>5 stars · JavaScript · MIT · updated 2026-10-13</sub>
- **[JoacoMarc/jev-harness-router](https://github.com/JoacoMarc/jev-harness-router)** - Per-turn router for agent harnesses: one 350ms Jev call picks the model tier, effort, tools and skill, behind a hard deadline with a regex fallback. Claude Agent SDK adapter included.  
  <sub>5 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[kisshan13/typesafe-ai-go](https://github.com/kisshan13/typesafe-ai-go)** - Community-maintained Go SDK for the TypeSafe AI System One evaluation API, with typed questions, fluent builders, retries, and examples.  
  <sub>5 stars · Go · MIT · updated 2026-10-20</sub>
- **[memovai/openevals](https://github.com/memovai/openevals)** - Fast and cheap agent evals. jev as judge.  
  <sub>5 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[mhaskar/JevImpact](https://github.com/mhaskar/JevImpact)** - Python script that uses Jev.ai to score whether a vulnerability has real security impact  
  <sub>5 stars · Python · updated 2026-10-02</sub>
- **[mity-prodgen/jev-test](https://github.com/mity-prodgen/jev-test)** - A test harness for TypeSafe's Jev :Confidence audit, Hallucination judge, Jev for RAG  
  <sub>5 stars · Python · MIT · updated 2026-10-21</sub>
- **[NicolasMontone/jev-tool-permissions](https://github.com/NicolasMontone/jev-tool-permissions)** - Jev-backed tool approval gate and tool-list pruning for the Vercel AI SDK  
  <sub>5 stars · TypeScript · updated 2026-09-18</sub>
- **[nitoba/questions](https://github.com/nitoba/questions)** - No description provided.  
  <sub>5 stars · TypeScript · MIT · updated 2026-10-20</sub>
- **[nshkrdotcom/typesafe_sdk](https://github.com/nshkrdotcom/typesafe_sdk)** - An idiomatic, type-safe Elixir port of the official TypeScript AI SDK (ai / ai-sdk) providing unified LLM integrations, streaming text and structured outputs, tool calling, and agentic workflows. Jev is their current flagship model and is the first System One model.  
  <sub>5 stars · Elixir · MIT · updated 2026-09-20</sub>
- **[reiswaffel78/jev-agent-toolkit](https://github.com/reiswaffel78/jev-agent-toolkit)** - Jev-first portable Agent Skill and optional MCP bridge for Claude Code, Codex, Cursor and compatible agents.  
  <sub>5 stars · JavaScript · MIT · updated 2026-10-18</sub>
- **[RevocGG/typesafe-jev-bridge](https://github.com/RevocGG/typesafe-jev-bridge)** - Use the TypeSafe Jev decision model (System One) anywhere: zero-dependency OpenAI-compatible bridge for 9Router, Claude Code, Cursor, Cline & any OpenAI SDK. Typed yes/no, choice & score judgments via CLI or HTTP.  
  <sub>5 stars · JavaScript · updated 2026-09-21</sub>
- **[salismt/hermes-system-one](https://github.com/salismt/hermes-system-one)** - Hermes Agent plugin: System One decision models (TypeSafe Jev, Liquid d1.2, any compatible endpoint) with switchable provider/model and spend caps  
  <sub>5 stars · Python · updated 2026-11-17</sub>

<sub>670 more in this category are tracked in [`data/registry.json`](data/registry.json).</sub>

### Framework integrations

- **[thruwire/foreman](https://github.com/thruwire/foreman)** - An agent supervisor and software factory foreman powered by decision models  
  <sub>868 stars · Python · MIT · updated 2026-10-15</sub>
- **[jerryjliu/docjev](https://github.com/jerryjliu/docjev)** - A very fast document classifier/splitter using Jev  
  <sub>568 stars · Python · Apache-2.0 · updated 2026-09-26</sub>
- **[Oqura-ai/deepdoc](https://github.com/Oqura-ai/deepdoc)** - Deep research tool for local knowledge base.  
  <sub>323 stars · Python · MIT · updated 2026-09-26</sub>
- **[openlayer-ai/jevals](https://github.com/openlayer-ai/jevals)** - Agent evals and guardrails as Jev decisions: one request per trace, a fraction of a cent, fast enough for the agent loop. Runs locally with Kev or Laya.  
  <sub>128 stars · Python · MIT · updated 2026-12-21</sub>
- **[danielgshea/jev-as-a-judge](https://github.com/danielgshea/jev-as-a-judge)** - Using Jev as an evaluator.  
  <sub>117 stars · Python · updated 2026-09-23</sub>
- **[erendikmenn/jev-rag-benchmark](https://github.com/erendikmenn/jev-rag-benchmark)** - Reproducible benchmark for measuring Jev reranking quality, latency, and cost in RAG  
  <sub>21 stars · Python · MIT · updated 2026-10-29</sub>
- **[AIAnytime/jev-crash-course](https://github.com/AIAnytime/jev-crash-course)** - All projects for learning Jev and other Decision (System-1) Models, a model that makes decisions instead of writing text.  
  <sub>20 stars · Python · updated 2026-11-14</sub>
- **[TrustifAI/typed_evals](https://github.com/TrustifAI/typed_evals)** - Fast, typed Python framework for Jev-as-a-Judge/Decision-model evaluation for LLMs, RAG, and AI agents along with human-label calibration.  
  <sub>20 stars · Python · MIT · updated 2026-10-29</sub>
- **[jmanhype/jev-dspy-lab](https://github.com/jmanhype/jev-dspy-lab)** - Reproducible calibration and selective-risk benchmarks for Jev/TypeSafe decisions in DSPy workflows  
  <sub>16 stars · Python · MIT · updated 2026-09-20</sub>
- **[hao-ai-lab/MCJev](https://github.com/hao-ai-lab/MCJev)** - No description provided.  
  <sub>12 stars · Python · Apache-2.0 · updated 2026-10-05</sub>
- **[WiktorB2004/llama-index-jev](https://github.com/WiktorB2004/llama-index-jev)** - LlamaIndex reranker + router powered by TypeSafe Jev - typed scores/choices, cheaper than LLM-as-judge.  
  <sub>8 stars · Python · MIT · updated 2026-12-22</sub>
- **[CodeAlive-AI/mastra-jev-moderation](https://github.com/CodeAlive-AI/mastra-jev-moderation)** - Input moderation for Mastra agents on TypeSafe Jev — one file  
  <sub>7 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[CompleteTech-LLC-AI-Research/systemone-compiler](https://github.com/CompleteTech-LLC-AI-Research/systemone-compiler)** - Compile declared decisions into typed Jev questions, measure accuracy, and ship JSON programs.  
  <sub>7 stars · Python · MIT · updated 2026-12-19</sub>
- **[EmreKaplaner/rag-jev](https://github.com/EmreKaplaner/rag-jev)** - Make room for useful evidence. Inspectable context selection for RAG, with Jev reranking and open benchmark studies.  
  <sub>7 stars · Python · MIT · updated 2026-09-19</sub>
- **[Jev-Engineering/TypeWright](https://github.com/Jev-Engineering/TypeWright)** - Compile declared decisions into typed Jev questions, measure accuracy, and ship JSON programs.  
  <sub>7 stars · Python · MIT · updated 2026-12-19</sub>
- **[liuhongrui087-art/jev-routed-agent](https://github.com/liuhongrui087-art/jev-routed-agent)** - Multi-step reasoning agent built on LangChain v1 + Jev + Flask + Ollama, with tool calling and local RAG Q&A.  
  <sub>6 stars · Python · updated 2026-09-22</sub>
- **[SeeNme-art/jev-routed-agent](https://github.com/SeeNme-art/jev-routed-agent)** - Multi-step reasoning agent built on LangChain v1 + Jev + Flask + Ollama, with tool calling and local RAG Q&A.  
  <sub>6 stars · Python · updated 2026-09-22</sub>
- **[atliq/jev-ai-use-cases](https://github.com/atliq/jev-ai-use-cases)** - Hands-on LangChain examples of Jev, TypeSafe AI's decision model: support ticket triage, model routing, reply guardrails, tool selection and finance-inbox fraud checks. An LLM writes; Jev decides.  
  <sub>5 stars · Jupyter Notebook · MIT · updated 2026-09-24</sub>
- **[pdrpinto/jevtrim](https://github.com/pdrpinto/jevtrim)** - Jev as a context judge, benchmarked: selection against retrieval and summarization on LoCoMo, four segmentations, matched token budgets, reproducible reports.  
  <sub>5 stars · Jupyter Notebook · MIT · updated 2026-09-25</sub>
- **[shimo4228/jev-research-pipeline](https://github.com/shimo4228/jev-research-pipeline)** - A command-line tool that writes a research note each morning on your open questions at about a tenth of an LLM agent's cost: Python runs the loop, TypeSafe Jev screens new papers, and an LLM writes only the prose (English, Chinese or Japanese). Pilot.  
  <sub>5 stars · Python · MIT · updated 2026-10-26</sub>
- **[wudilyy999/jev-langgraph](https://github.com/wudilyy999/jev-langgraph)** - JEV-native probabilistic decisions, human review, and auditable execution on LangGraph.  
  <sub>5 stars · Python · MIT · updated 2026-09-20</sub>
- **[blacksinisterx/jev-langgraph](https://github.com/blacksinisterx/jev-langgraph)** - A real LangGraph agent where Jev, not an LLM, decides what to do next at every branch point: continue (think one more step), search, use_tool, retry, finish, or escalate to a human.  
  <sub>4 stars · Python · updated 2026-09-25</sub>
- **[leepokai/llm-prompt-techniques-on-jev](https://github.com/leepokai/llm-prompt-techniques-on-jev)** - Chain-of-thought and self-refinement for TypeSafe's Jev: feed its typed answers back as state and ask again. Benchmarks vs TypeSafe's own cookbook numbers.  
  <sub>4 stars · Python · MIT · updated 2026-09-19</sub>
- **[lorenzejay/convo-flow-example-jev](https://github.com/lorenzejay/convo-flow-example-jev)** - No description provided.  
  <sub>4 stars · Python · updated 2026-09-28</sub>
- **[BeyondModels/requirements-deep-agent](https://github.com/BeyondModels/requirements-deep-agent)** - Security requirements analysis with JEV, LangChain Deep Agent review via LLM, and deterministic Python reporting  
  <sub>3 stars · Python · MIT · updated 2026-09-27</sub>
- **[buildaistack/jev-agent-harness](https://github.com/buildaistack/jev-agent-harness)** - A Java Spring Boot agent harness powered by JEV and LLM intelligence.  
  <sub>3 stars · Java · Apache-2.0 · updated 2026-09-25</sub>
- **[deepansh-saxena/jev-guardrails](https://github.com/deepansh-saxena/jev-guardrails)** - Comparing LLM-as-judge vs TypeSafe Jev for agent guardrails: same rules, same agent, measured on cost, latency, calibration and coverage.  
  <sub>3 stars · Python · updated 2026-09-23</sub>
- **[dfm88/toolhunch](https://github.com/dfm88/toolhunch)** - Your agent has too many tools. Hybrid search + a fast decision model (Jev, Laya) or an LLM pick the right one, or say "none". Pydantic AI integration and a ToolRet benchmark.  
  <sub>3 stars · Python · MIT · updated 2026-10-07</sub>
- **[edwardyen724-g/jev-compactor](https://github.com/edwardyen724-g/jev-compactor)** - Context compaction and safety gating for AI agents via TypeSafe Jev: keeps messages verbatim, no summarization. OpenAI, Anthropic, LangChain, CLI, MCP.  
  <sub>3 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[jalpp/OpenRecurSearch](https://github.com/jalpp/OpenRecurSearch)** - A real open AI agent + jev web interface that searches the web and creates research reports  
  <sub>3 stars · TypeScript · AGPL-3.0 · updated 2026-10-16</sub>
- **[NeOMakinG/kev-model-router](https://github.com/NeOMakinG/kev-model-router)** - Jev-style model routing powered by kev — a tiny local System One model classifies every request and picks the right LLM. 100% local, 100% free.  
  <sub>3 stars · Python · MIT · updated 2026-09-21</sub>
- **[PromptEngineer48/langchain-jev-tutorial](https://github.com/PromptEngineer48/langchain-jev-tutorial)** - LangChain + Jev (TypeSafe) tutorial: a support-ops agent whose small decisions (triage, model routing, tool guarding, evals) are made by Jev. Real run outputs included.  
  <sub>3 stars · Python · MIT · updated 2026-09-24</sub>
- **[saksham-malhotra-27/jev-relevance](https://github.com/saksham-malhotra-27/jev-relevance)** - Drop-in relevance filter for LangChain RAG retrievers powered by TypeSafe Jev.  
  <sub>3 stars · Python · MIT · updated 2026-09-23</sub>
- **[srinitude/webular](https://github.com/srinitude/webular)** - Search, scrape, crawl, and answer with sources, from your own machine. A CLI and MCP server with one optional key: Jev.  
  <sub>3 stars · TypeScript · Apache-2.0 · updated 2026-10-30</sub>
- **[HcodeQ/Langchain-Jev](https://github.com/HcodeQ/Langchain-Jev)** - Create a customer support reliable AI Agent  
  <sub>2 stars · Jupyter Notebook · updated 2026-09-22</sub>
- **[jms-dcksn/jev-pii-guardrail](https://github.com/jms-dcksn/jev-pii-guardrail)** - A UiPath coded agent with a custom PII detection guardrail on the LLM boundary, built on the TypeSafe Jev model as a LangChain awrap_model_call middleware.  
  <sub>2 stars · Python · updated 2026-09-18</sub>
- **[kashyaprparmar/jev-rankkit](https://github.com/kashyaprparmar/jev-rankkit)** - Universal, type-safe reranking for Python objects, search, RAG, and agents  
  <sub>2 stars · Python · MIT · updated 2026-09-23</sub>
- **[manojlds/jev-dspy-bench](https://github.com/manojlds/jev-dspy-bench)** - Reproducible comparison of Jev and DSPy-optimized LLM quality evaluators  
  <sub>2 stars · Python · Apache-2.0 · updated 2026-09-20</sub>
- **[mastra-ai/template-competitor-monitor-jev](https://github.com/mastra-ai/template-competitor-monitor-jev)** - Monitor public competitor pages with native Mastra workflows, Jev classification, and exact change evidence.  
  <sub>2 stars · TypeScript · Apache-2.0 · updated 2026-10-19</sub>
- **[MersivMedia/jev-rag-retrieval](https://github.com/MersivMedia/jev-rag-retrieval)** - Jev-steered ingestion and retrieval for any vector database: paragraph screening, passage classification and an answerability gate  
  <sub>2 stars · Python · MIT · updated 2026-10-02</sub>
- **[thomas-chong/agy-cli-jev-auto-mode](https://github.com/thomas-chong/agy-cli-jev-auto-mode)** - A conservative Jev-backed auto-mode safety gate for Antigravity CLI tool calls  
  <sub>2 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[3F3Feng/audit-triage-agents](https://github.com/3F3Feng/audit-triage-agents)** - Multi-agent audit-triage prototype: LangChain tools + CrewAI orchestration behind a FastAPI service, driven by a TypeScript CLI. Synthetic data only.  
  <sub>1 stars · Python · MIT · updated 2026-09-21</sub>
- **[alvillalta/press-oclock](https://github.com/alvillalta/press-oclock)** - Agentic RAG assistant for journalists that triages press-release emails with Jev and uses OpenAI embeddings, pgvector similarity search, and contextual retrieval to deliver traceable natural language insights.  
  <sub>1 stars · Python · MIT · updated 2026-11-19</sub>
- **[amarpetla/jev-harness-poc](https://github.com/amarpetla/jev-harness-poc)** - No description provided.  
  <sub>1 stars · Python · updated 2026-09-28</sub>
- **[bpmforbusiness/jev-agent-harness](https://github.com/bpmforbusiness/jev-agent-harness)** - Jev (TypeSafe AI System One) agent harness guide + video manual — from the LangChain 'Building a Harness with Jev' post. Learn Jev Noul/Choice/Score questions, Model Router, and AutoMode guardrails with LangChain.  
  <sub>1 stars · updated 2026-09-22</sub>
- **[chayan-bit/Jev-Frame](https://github.com/chayan-bit/Jev-Frame)** - Typed, auditable Jev decisions for Python agents, with an optional shared runtime, offline previews, and calibration.  
  <sub>1 stars · Python · MIT · updated 2026-12-18</sub>
- **[dhirajpatra/agent-harness-with-jev-llm](https://github.com/dhirajpatra/agent-harness-with-jev-llm)** - A small multi-agent harness built around the pattern from LangChain's post: use a fast, non-generative "System One" classifier (TypeSafe AI's Jev) for structured in-loop decisions -- routing and risky-tool-call gating -- and reserve a real chat LLM for the genuinely open-ended reasoning.  
  <sub>1 stars · Python · updated 2026-09-22</sub>
- **[henryzhangpku/jevelin](https://github.com/henryzhangpku/jevelin)** - Fast, low-cost real-time agents: take small decisions off the critical path with a System One classifier (Jev). Live demo in your browser.  
  <sub>1 stars · Python · MIT · updated 2026-10-19</sub>
- **[himanshu231204/jev_model](https://github.com/himanshu231204/jev_model)** - No description provided.  
  <sub>1 stars · Jupyter Notebook · MIT · updated 2026-11-14</sub>
- **[Mainakcris7/agent-guardrail-with-jev](https://github.com/Mainakcris7/agent-guardrail-with-jev)** - A practical demo of how can we leverage the power of System One Models like Jev to create effective and lighting fast agentic gates and guardrails  
  <sub>1 stars · Jupyter Notebook · updated 2026-10-18</sub>
- **[rominap22/strandsharness-langchain-jev](https://github.com/rominap22/strandsharness-langchain-jev)** - How to build typed decision layers in front of an LLM using Strands Harness, Jev, Strands Decider, and LangChain. Demos from WeAreDevelopers World Congress and AGNTCon+MCPCon 2026.  
  <sub>1 stars · Python · MIT · updated 2026-10-22</sub>
- **[rudra72r/jev-guard](https://github.com/rudra72r/jev-guard)** - Fast, cheap guardrails for LLM apps, powered by TypeSafe's Jev model  
  <sub>1 stars · Python · MIT · updated 2026-09-26</sub>
- **[shntnu/jev-claim-check](https://github.com/shntnu/jev-claim-check)** - Check biomedical claims against cited abstracts with DSPy and Jev, as a marimo notebook for molab  
  <sub>1 stars · Python · MIT · updated 2026-09-26</sub>
- **[Tanish-o9/ResolveIQ-by-Jev](https://github.com/Tanish-o9/ResolveIQ-by-Jev)** - ResolveIQ by Jev — An AI-powered customer support triage platform that intelligently classifies support tickets, prioritizes issues, and generates context-aware response suggestions using Jev, LangChain, Groq, and FastAPI.  
  <sub>1 stars · Python · MIT · updated 2026-10-31</sub>
- **[thejoeejoee/git-judge-commits](https://github.com/thejoeejoee/git-judge-commits)** - ⚖️  Judge git commits with Jev: is it breaking, does it deserve attention, and does its message tell the truth?  
  <sub>1 stars · Python · MIT · updated 2026-11-14</sub>
- **[ThiagaoBR/typesafe_agent_gates](https://github.com/ThiagaoBR/typesafe_agent_gates)** - LangChain / Deep Agents middleware that uses TypeSafe's System One model (Jev) for typed judgments in unattended coding agents: a shell-command gate (database, production, destructive, secrets), issue triage and routing by severity and urgency, merge-request detection, and review of weakened tests. Measured with live probes.  
  <sub>1 stars · Python · Apache-2.0 · updated 2026-09-19</sub>
- **[tylerjharden/harden-jev-decides](https://github.com/tylerjharden/harden-jev-decides)** - JEV picks which stream idea becomes the live MVP. TypeSafe System One decision board.  
  <sub>1 stars · TypeScript · updated 2026-09-16</sub>
- **[aiwithenoch/Jev-Skill](https://github.com/aiwithenoch/Jev-Skill)** - Open-source Jev harness for TypeSafe, OpenJev, LocalJev, Ollama, vLLM, LM Studio, llama.cpp. Typed decisions, calibration, verification, abstention, CI gates.  
  <sub>0 stars · Python · updated 2026-09-22</sub>
- **[akrdixit/jev_support_router](https://github.com/akrdixit/jev_support_router)** - No description provided.  
  <sub>0 stars · Python · updated 2026-09-29</sub>
- **[CMaintz/jev-rerank](https://github.com/CMaintz/jev-rerank)** - Jev-powered relevance filtering and reranking for RAG. Score, sort, and filter retrieved passages with one batched call. Drop-in reranker at a fraction of hosted-rerank cost.  
  <sub>0 stars · Python · MIT · updated 2026-11-01</sub>
- **[datawithshoaib/Customer-Support-Triage-with-Jev](https://github.com/datawithshoaib/Customer-Support-Triage-with-Jev)** - Customer support triage demo: Jev makes calibrated decisions, deterministic code routes tickets, and LangChain + Groq drafts replies.  
  <sub>0 stars · Python · updated 2026-10-21</sub>
- **[gbesse/jev-rerank-server](https://github.com/gbesse/jev-rerank-server)** - Drop-in rerank API served by Jev: speaks the Cohere, Jina and Voyage rerank protocols, so any RAG stack switches by changing a URL.  
  <sub>0 stars · JavaScript · MIT · updated 2026-10-22</sub>
- **[godelcomplete9/oscillang](https://github.com/godelcomplete9/oscillang)** - Langchain + Jev = spiking neural nets  
  <sub>0 stars · Python · updated 2026-11-15</sub>
- **[ignitewala/system-one](https://github.com/ignitewala/system-one)** - System-one model evaluation and example  
  <sub>0 stars · Python · MIT · updated 2026-09-20</sub>
- **[itsatgupta/Jev](https://github.com/itsatgupta/Jev)** - JevDemo to compare which llm can do the job better  
  <sub>0 stars · JavaScript · MIT · updated 2026-09-25</sub>
- **[izam-mohammed/decisionsmith](https://github.com/izam-mohammed/decisionsmith)** - Use and fine-tune System One models (Jev, Laya) on your data, with an LLM as the teacher.  
  <sub>0 stars · Python · Apache-2.0 · updated 2026-12-22</sub>
- **[jraesly/Langchain-Agents](https://github.com/jraesly/Langchain-Agents)** - No description provided.  
  <sub>0 stars · Python · updated 2026-10-23</sub>
- **[lbke/langchain-jev-tool-calling](https://github.com/lbke/langchain-jev-tool-calling)** - Experiment a tool calling loop with Jev as the tool calling model  
  <sub>0 stars · Python · updated 2026-11-23</sub>
- **[lim6112j/jev-example](https://github.com/lim6112j/jev-example)** - No description provided.  
  <sub>0 stars · Python · updated 2026-09-22</sub>
- **[mkgraiitr/investment-scanner-agent-jev](https://github.com/mkgraiitr/investment-scanner-agent-jev)** - Educational example to learn Jev concepts (TypeSafe.ai) with an AI Agent.  
  <sub>0 stars · Python · MIT · updated 2026-09-27</sub>
- **[panchambanerjee/jev_expts](https://github.com/panchambanerjee/jev_expts)** - Experiments with TypeSafe AI's System One Model Jev  
  <sub>0 stars · Python · updated 2026-09-22</sub>
- **[pingpongtable/frontdesk-ai-agent](https://github.com/pingpongtable/frontdesk-ai-agent)** - Open-source AI front desk agent that answers from your knowledge base, books appointments and hands off to staff. Uses Jev for fast typed decisions (routing, safety, fact-checks), Pydantic AI with model fallback via OpenRouter, RAG on pgvector, 5 languages, admin inbox and usage tracking. FastAPI + React.  
  <sub>0 stars · Python · MIT · updated 2026-12-10</sub>
- **[PranavSarma4/jev-bloodhound](https://github.com/PranavSarma4/jev-bloodhound)** - jev  
  <sub>0 stars · Python · updated 2026-12-16</sub>
- **[Raushankumar035/customer-support-traige-with-jev-](https://github.com/Raushankumar035/customer-support-traige-with-jev-)** - No description provided.  
  <sub>0 stars · Python · updated 2026-10-08</sub>
- **[RavonHart/FinSight](https://github.com/RavonHart/FinSight)** - AI-powered financial research and portfolio analysis platform combining agentic AI, LangGraph, Jev, deterministic financial analytics, simulations, and evidence-grounded research.  
  <sub>0 stars · Python · updated 2026-12-05</sub>
- **[Sahil-coder-30/jev-langgraph-router](https://github.com/Sahil-coder-30/jev-langgraph-router)** - ⚡ Autonomous Multi-Model Routing Engine powered by TypeSafe Jev System One (<250ms, 97.4% cost savings), LangGraph State Machine, Dual-Tier In-Path Security Firewall, and real-time Mistral Large & Google Gemini execution.  
  <sub>0 stars · TypeScript · updated 2026-09-22</sub>
- **[seanmphelps-ai/jev-ux-eve](https://github.com/seanmphelps-ai/jev-ux-eve)** - JEV-UX decision layer console + Eve agent harness on Vercel  
  <sub>0 stars · TypeScript · updated 2026-10-07</sub>
- **[Shivamyadav1312/customer-support-with-jev](https://github.com/Shivamyadav1312/customer-support-with-jev)** - No description provided.  
  <sub>0 stars · Python · updated 2026-10-24</sub>
- **[superjammy/JevExperiment](https://github.com/superjammy/JevExperiment)** - Decide first, generate second: Jev decision-model triage in front of Claude, with a guarded agent. Companion to my essay "Most AI work is a decision, not an essay."  
  <sub>0 stars · Python · MIT · updated 2026-11-23</sub>
- **[surajmhaske02/jev-as-judge](https://github.com/surajmhaske02/jev-as-judge)** - Low-cost, calibrated evaluation for AI agents with JEV-as-a-Judge: accept when confident, escalate when unsure (arXiv:2609.26550)  
  <sub>0 stars · Python · MIT · updated 2026-11-30</sub>
- **[Yasir-Khan-7/jev-sentinel](https://github.com/Yasir-Khan-7/jev-sentinel)** - Prompt injection protection & tool-call guardrails for LangChain / LangGraph AI agents. Screens tool outputs, gates risky tool calls (allow / human review / block), powered by TypeSafe Jev.  
  <sub>0 stars · Python · MIT · updated 2026-09-22</sub>
- **[yousudip/lizard-agent](https://github.com/yousudip/lizard-agent)** - A browser agent with no LLM in the loop — deterministic code plus Jev, a System One model. ~118ms per decision, typed and auditable.  
  <sub>0 stars · Python · MIT · updated 2026-09-18</sub>
- **[zbendhiba/camel-jev-routing](https://github.com/zbendhiba/camel-jev-routing)** - No description provided.  
  <sub>0 stars · Java · updated 2026-10-01</sub>

### Evaluation and judging

- **[TianyuCodings/NanoJev](https://github.com/TianyuCodings/NanoJev)** - A nano replica of Jev: parallel decisions, dynamic candidates, and an end-to-end training pipeline.  
  <sub>2626 stars · Python · MIT · updated 2026-12-18</sub>
- **[bespokelabsai/nimble](https://github.com/bespokelabsai/nimble)** - Local typed decisions, contrastive data curation, and model evaluation.  
  <sub>2362 stars · Python · updated 2026-12-22</sub>
- **[nokia-applied-research/AnyJev](https://github.com/nokia-applied-research/AnyJev)** - Turn any LLM into a Jev-style decision model: typed decisions, real probabilities, no training. (continue updating, welcome any issue and PR request)  
  <sub>1745 stars · Python · Apache-2.0 · updated 2026-10-21</sub>
- **[mode-io/vllm-jev](https://github.com/mode-io/vllm-jev)** - Native vLLM serving for Jev decision models  
  <sub>961 stars · Python · Apache-2.0 · updated 2026-12-20</sub>
- **[kitfunso/hippo-memory](https://github.com/kitfunso/hippo-memory)** - One memory for every agent you'll ever use. Hippo writes what you teach a coding agent into a store in your repo, and your other agents read that same store.  
  <sub>809 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[featherless-ai/simple-jev](https://github.com/featherless-ai/simple-jev)** - Turn any open model into a classifier/jev endpoint  
  <sub>666 stars · Python · Apache-2.0 · updated 2026-11-11</sub>
- **[TianyuCodings/JevHarness](https://github.com/TianyuCodings/JevHarness)** - LLM-authored task-specific Jev harnesses with optional full-trajectory reward reflection and GEPA evolution.  
  <sub>536 stars · Python · updated 2026-12-18</sub>
- **[droidrun/mobile-jev](https://github.com/droidrun/mobile-jev)** - Local agent runtime for Mobilerun. Turn plain-language goals into actions on Android and iOS phones: run a fast decision model, a planner/executor, or macro replay with agent handoff. Runs on your machine; use it to run and compare agents on benchmarks.  
  <sub>492 stars · Python · MIT · updated 2026-12-22</sub>
- **[BillionsBobby/JevRouter](https://github.com/BillionsBobby/JevRouter)** - A lightweight Jev-powered router for models, tools, and subagents  
  <sub>477 stars · TypeScript · MIT · updated 2026-11-29</sub>
- **[Zefan-Cai/Open-Jev](https://github.com/Zefan-Cai/Open-Jev)** - No description provided.  
  <sub>459 stars · Python · MIT · updated 2026-10-04</sub>
- **[osolmaz/switch](https://github.com/osolmaz/switch)** - A framework for building decision-model harnesses for any kind of task. Your program offers the model a short list of next steps, and the model picks one at a time until it can answer.  
  <sub>457 stars · TypeScript · MIT · updated 2026-12-15</sub>
- **[malevrigns/agent-jev](https://github.com/malevrigns/agent-jev)** - AgentJev-0.6B - a fast 'System One' decision model for AI Agents: feed it any unstructured state (diffs, traces, logs) and structured questions, get calibrated probability distributions back in one ~50ms forward pass. Zero output-token decoding.  
  <sub>378 stars · Python · Apache-2.0 · updated 2026-10-30</sub>
- **[fstandhartinger/jevbench](https://github.com/fstandhartinger/jevbench)** - JevBench by Benchmark Heaven: benchmark and leaderboard for AI decision models, measuring typed decision accuracy, calibration, latency and cost.  
  <sub>371 stars · Python · MIT · updated 2026-10-15</sub>
- **[imikerussell/beebots](https://github.com/imikerussell/beebots)** - Three AI trading bees on OKX, every decision by Jev. Paper trading by default. Not financial advice.  
  <sub>342 stars · TypeScript · MIT · updated 2026-11-05</sub>
- **[sutro-sh/jev-align](https://github.com/sutro-sh/jev-align)** - Build calibrated AI Functions from human feedback using Jev and GEPA.  
  <sub>323 stars · Python · Apache-2.0 · updated 2026-11-04</sub>
- **[monteduro/killmyidea](https://github.com/monteduro/killmyidea)** - Describe your startup idea. Jev decides: kill it, fix it or ship it.  
  <sub>283 stars · TypeScript · MIT · updated 2026-11-04</sub>
- **[NiazMorshed2007/jev-review](https://github.com/NiazMorshed2007/jev-review)** - Local-first MCP plugin for continuous software-quality review by AI coding agents, powered by Jev.  
  <sub>264 stars · TypeScript · MIT · updated 2026-09-17</sub>
- **[native-bond-lab/Jev-Interaction](https://github.com/native-bond-lab/Jev-Interaction)** - Full-duplex voice for coding agents: talk to Claude Code and DeepSeek Harness out loud. A cascade with turn-taking as plain-language decisions judged by Jev.  
  <sub>262 stars · Python · Apache-2.0 · updated 2026-12-16</sub>
- **[Sheltercosmo/jev4pg](https://github.com/Sheltercosmo/jev4pg)** - Established strong JEV based natural language to SQL performance and well-covered semantic operators for PostgreSQL with optimized cost and latency. Reusable evidence, with native execution, parallel plans and explainable embeddings in development preview.  
  <sub>246 stars · Python · Apache-2.0 · updated 2026-10-26</sub>
- **[disler/pi-durable-news-agent](https://github.com/disler/pi-durable-news-agent)** - A proactive pi-durable news agent that sweeps on a cron tick and ranks every story as Hype, Facts and Signal with jev. Runs on your Mac, an always-on Mac mini or a VM.  
  <sub>199 stars · TypeScript · MIT · updated 2026-10-18</sub>
- **[SiliconLabAI/OpenJev](https://github.com/SiliconLabAI/OpenJev)** - OpenSource Jev  
  <sub>189 stars · TypeScript · MIT · updated 2026-09-22</sub>
- **[kshetrajna12/reflex](https://github.com/kshetrajna12/reflex)** - A small open decision model: state + typed questions -> calibrated probabilities. A Jev / System One re-creation on Qwen3.5.  
  <sub>178 stars · Python · MIT · updated 2026-10-06</sub>
- **[allebee/jevk5](https://github.com/allebee/jevk5)** - JevK5: open-weight alternative to TypeSafe Jev. Typed decisions with probabilities in one forward pass; Apache-2.0 weights and code.  
  <sub>175 stars · Python · Apache-2.0 · updated 2026-09-28</sub>
- **[SimpleJev/JevAny](https://github.com/SimpleJev/JevAny)** - Open infrastructure for training, evaluating, and deploying System 1 decision models across language and multimodal backbones.  
  <sub>170 stars · Python · Apache-2.0 · updated 2026-12-21</sub>
- **[weitianxin/JevAny](https://github.com/weitianxin/JevAny)** - Open infrastructure for training, evaluating, and deploying System 1 decision models across language and multimodal backbones.  
  <sub>170 stars · Python · Apache-2.0 · updated 2026-12-21</sub>
- **[y0usaf/pi-jev](https://github.com/y0usaf/pi-jev)** - TypeSafe Jev as a decision layer for the Pi coding agent: a measured tool-call gate plus jev_ask for typed, calibrated answers  
  <sub>170 stars · TypeScript · MIT · updated 2026-10-31</sub>
- **[dorkitude/webctl](https://github.com/dorkitude/webctl)** - Smart web search CLI for agents, backed by Jev. Saves a lot of tokens.  
  <sub>168 stars · Go · MIT · updated 2026-11-07</sub>
- **[Dicklesworthstone/skillranker](https://github.com/Dicklesworthstone/skillranker)** - Rust CLI powered by Jev from TypeSafe.ai that ranks agent skills for the next step using live session context. Includes Claude Code hooks, structured JSON, abstention, and local feedback. Requires a TypeSafe API key.  
  <sub>154 stars · Rust · updated 2026-12-14</sub>
- **[mizchi/jev-lint](https://github.com/mizchi/jev-lint)** - lint text in code by jev scorerer  
  <sub>145 stars · TypeScript · MIT · updated 2026-12-16</sub>
- **[UditAkhourii/quicksilver](https://github.com/UditAkhourii/quicksilver)** - Claude Code skill: hand bulk judgment calls to Jev. 86% fewer Claude tokens on a 12-task benchmark, up to 20x faster. One-line npx install.  
  <sub>144 stars · JavaScript · MIT · updated 2026-09-25</sub>
- **[qkal/Canny](https://github.com/qkal/Canny)** - Stops AI coding agents from claiming work is done without evidence. Deterministic hooks decide, TypeSafe's Jev advises. Append-only ledger, zero runtime dependencies.  
  <sub>137 stars · TypeScript · MIT · updated 2026-11-13</sub>
- **[codegirl-007/jevlint](https://github.com/codegirl-007/jevlint)** - A linter to codify code taste using Jev  
  <sub>129 stars · Go · MIT · updated 2026-11-27</sub>
- **[Heman10x-NGU/Verdict-open-jev](https://github.com/Heman10x-NGU/Verdict-open-jev)** - Non-autoregressive decision engine on ModernBERT (151M) with calibrated uncertainty (RLCD), TypeSafe AI Jev benchmark audit, and in-browser WebGPU playground  
  <sub>122 stars · Python · updated 2026-10-21</sub>
- **[ChetasLua/jevmeter](https://github.com/ChetasLua/jevmeter)** - Put a live Jev (TypeSafe) meter on any video: every sentence scored, rendered as a 16:9 edit  
  <sub>119 stars · Python · MIT · updated 2026-12-17</sub>
- **[AkashPriyadarshii/jev-curate](https://github.com/AkashPriyadarshii/jev-curate)** - High-throughput synthetic and pretraining dataset sifter for TypeSafe Jev. Rust streaming core, Parquet and JSONL I/O, typed Choice/Score/Noul judgments, speculative fan-out, 24.0 rows/sec measured.  
  <sub>117 stars · Rust · MIT · updated 2026-12-18</sub>
- **[GhalebDweikat/winnow](https://github.com/GhalebDweikat/winnow)** - A calibrated context sieve for Claude Code: every tool result is judged by a System One model before it enters context.  
  <sub>117 stars · Python · MIT · updated 2026-10-06</sub>
- **[jonathanavis96/jev-kit](https://github.com/jonathanavis96/jev-kit)** - Everything you need to run TypeSafe's Jev with Claude Code: a tool-call guard, tier guard, file search, browser agent, review, belay, compaction and installers.  
  <sub>95 stars · Python · MIT · updated 2026-11-13</sub>
- **[realZachi/typesafe-adblock](https://github.com/realZachi/typesafe-adblock)** - 🧹 Fun project: a Chrome extension that asks a tiny AI decision model (TypeSafe Jev) "is this DOM element an ad?" and pops it off the page. BYOK, no backend, not a real ad blocker.  
  <sub>95 stars · JavaScript · MIT · updated 2026-09-17</sub>
- **[HITsz-TMG/JevEmbed](https://github.com/HITsz-TMG/JevEmbed)** - Meet JevEmbed — turn embeddings into decisions. Choose, score, and judge with your choice of embedding model.  
  <sub>83 stars · Python · Apache-2.0 · updated 2026-12-16</sub>
- **[hyperspaceai/jevcache](https://github.com/hyperspaceai/jevcache)** - A decision cache for TypeSafe Jev-class models — memoize decisions so repeats are free, deterministic, and shareable. One 2 MB binary.  
  <sub>79 stars · updated 2026-09-19</sub>
- **[alanhuangyoo/OpenJev](https://github.com/alanhuangyoo/OpenJev)** - OpenJev: open-source, local alternative to Jev. System-One decision models: typed questions in, calibrated probabilities out; general decisions and browser-agent steps.  
  <sub>77 stars · Python · Apache-2.0 · updated 2026-10-09</sub>
- **[kouhxp/gutsy](https://github.com/kouhxp/gutsy)** - Local decision model with calibrated probabilities: send a state and yes/no, choice or score questions, get a probability for every option. 0.8B GGUF on CPU, Jev-style API.  
  <sub>75 stars · HTML · Apache-2.0 · updated 2026-10-05</sub>
- **[michaelswissa/jevry](https://github.com/michaelswissa/jevry)** - Your browser. Ready to act. An MIT-licensed desktop browser agent for website tasks, cited research, and supported games.  
  <sub>74 stars · TypeScript · MIT · updated 2026-10-07</sub>
- **[RenaGao/jev-dataops](https://github.com/RenaGao/jev-dataops)** - An open-source JEV-powered workbench for streaming data selection, quality evaluation, automatic LoRA training and held-out model evaluation.  
  <sub>74 stars · Python · MIT · updated 2026-10-08</sub>
- **[achimala/jev-paint](https://github.com/achimala/jev-paint)** - Use Jev to make art!  
  <sub>69 stars · JavaScript · MIT · updated 2026-09-19</sub>
- **[lykycy123/RoboJEV](https://github.com/lykycy123/RoboJEV)** - Two-stage JEV control of a Franka Panda in MuJoCo  
  <sub>64 stars · Python · Apache-2.0 · updated 2026-09-27</sub>
- **[L123121/Vue3_WUT_RAG](https://github.com/L123121/Vue3_WUT_RAG)** - 武理小精灵是一个面向武汉理工大学校园场景的全栈agent，基于 Vue 3 + Pinia + Express + Qdrant + SQLite 构建。系统通过JEV 决策模型双引擎路由（影子/灰度/强制三模式）自动识别用户意图，在普通对话、知识库检索（RAG）和 Agent 工具调用三种模式间智能路由，并以 SSE 流式返回回答、来源引用与执行轨迹。  
  <sub>60 stars · JavaScript · updated 2026-12-19</sub>
- **[bodepudimuneendra-netizen/ConsciousDB](https://github.com/bodepudimuneendra-netizen/ConsciousDB)** - A database-agnostic Agentic GraphRAG framework using swappable System One models (local Laya / cloud Jev). A plug-and-play intelligence layer featuring a complete 4-phase pipeline, continuous evaluation and custom A* traversal for any graph database.  
  <sub>59 stars · Python · Apache-2.0 · updated 2026-11-02</sub>
- **[bodepudimuneendra-netizen/laya-jev-GraphRAG](https://github.com/bodepudimuneendra-netizen/laya-jev-GraphRAG)** - A database-agnostic Agentic GraphRAG framework using swappable System One models (local Laya / cloud Jev). A plug-and-play intelligence layer featuring a complete 4-phase pipeline, continuous evaluation and custom A* traversal for any graph database.  
  <sub>59 stars · Python · Apache-2.0 · updated 2026-11-02</sub>
- **[DeepAleph/jevreel](https://github.com/DeepAleph/jevreel)** - A zero-embedding approach to video intelligence, using Jev: contact sheets + typed decisions, as MCP tools and a skill for any coding agent.  
  <sub>56 stars · Python · MIT · updated 2026-12-10</sub>
- **[unicodeveloper/jevocks](https://github.com/unicodeveloper/jevocks)** - Everyday Stocks Status with Jev  
  <sub>55 stars · TypeScript · updated 2026-09-18</sub>
- **[buberlo/jev-trader](https://github.com/buberlo/jev-trader)** - 24/7 market-making system around Jev (TypeSafe System One) decisions: deterministic state, calibrated judgments, hard risk vetoes.  
  <sub>53 stars · Python · MIT · updated 2026-09-19</sub>
- **[intikhab49/open-jev-typed-decision-engine](https://github.com/intikhab49/open-jev-typed-decision-engine)** - Open reproduction of TypeSafe Jev: a 150M typed decision engine (noul/choice/score in one non-autoregressive pass, calibrated confidence). 0.697 vs Jev's 0.727, 2.5x better calibrated, 4x faster, free. Trains on a Colab T4 in 30 min.  
  <sub>53 stars · Python · Apache-2.0 · updated 2026-10-06</sub>
- **[VGabriel45/polymarket-btc5m-jev-trading](https://github.com/VGabriel45/polymarket-btc5m-jev-trading)** - TypeScript trading bots for Polymarket's BTC Up or Down 5m/15m markets: a Binance-lead lag bot and a Chainlink fair-value bot. Paper trading by default.  
  <sub>52 stars · TypeScript · MIT · updated 2026-12-21</sub>
- **[DevMortimer/pi-typesafe](https://github.com/DevMortimer/pi-typesafe)** - TypeSafe decisions for Pi: batched evaluation tool, terminal playground, and typed API for extension authors  
  <sub>51 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[jkrup/jeveryword](https://github.com/jkrup/jeveryword)** - Text extraction with Jev: field extraction, PII detection and exact quotes, built on TypeSafe's Jev.  
  <sub>51 stars · JavaScript · MIT · updated 2026-09-20</sub>
- **[Eliot5566/JEV-Paper-Radar](https://github.com/Eliot5566/JEV-Paper-Radar)** - Turn research interests or paper links into a ranked reading list in Claude. Retrieve public abstracts, keep reasons and sources, and export HTML/CSV/JSON/RSS. Uploadable skill; no separate model API key. CLI and scheduled Jev/Claude workflows also included.  
  <sub>50 stars · Python · MIT · updated 2026-12-22</sub>
- **[kbhuw/jev-sift](https://github.com/kbhuw/jev-sift)** - Classify first. Read selectively. A portable agent plugin and MCP tool for batch text classification.  
  <sub>50 stars · JavaScript · updated 2026-09-18</sub>
- **[PyModel/jev-judge-mcp](https://github.com/PyModel/jev-judge-mcp)** - Typed judgment tools for MCP agents. TypeSafe's Jev model as verify, screen, find, classify, rerank, decide, compare, extract, review, gate, and score: the model judges, policy decides auto, review, or escalate.  
  <sub>50 stars · Python · MIT · updated 2026-11-20</sub>
- **[YuanKJing/Jev-as-Policy](https://github.com/YuanKJing/Jev-as-Policy)** - The highly anticipated open-source repository for JEV as Policy enables one-click setup of the simulation environment. Evaluations of Astra + JEV on benchmarks such as RoboTwin will also be released soon.  
  <sub>50 stars · Python · MIT · updated 2026-09-21</sub>
- **[theaiautomators/jev-arena](https://github.com/theaiautomators/jev-arena)** - A local evaluation lab for decision models. Compare accuracy, speed and memory requirements through an interactive dashboard, inspectable test cases, workflow replays and shareable reports.  
  <sub>48 stars · Python · MIT · updated 2026-09-28</sub>
- **[cclank/jevclip](https://github.com/cclank/jevclip)** - Jev-powered video highlights and cited summaries from subtitles and scripts  
  <sub>45 stars · Python · MIT · updated 2026-09-24</sub>
- **[EvoScientist/SearchJev](https://github.com/EvoScientist/SearchJev)** - SearchJev: a fast and calibrated System-1 model for search agents (training code)  
  <sub>44 stars · Python · Apache-2.0 · updated 2026-10-04</sub>
- **[JoshuaSP/open-jev](https://github.com/JoshuaSP/open-jev)** - Typed JSON inference with DiffusionGemma, with Every and Jev benchmark results  
  <sub>44 stars · Python · MIT · updated 2026-09-16</sub>
- **[dorkitude/skimmer](https://github.com/dorkitude/skimmer)** - Skim pages, files, and lists with Jev: keep only what helps with your goal. Saves agent tokens.  Built with go/cobra.  
  <sub>42 stars · Go · MIT · updated 2026-12-01</sub>
- **[ronadin2002/jev-cua](https://github.com/ronadin2002/jev-cua)** - Voice and text control for macOS. One floating bar, live UI action selection with Jev, and a continuous observe–act–verify loop.  
  <sub>42 stars · Swift · updated 2026-09-23</sub>
- **[mithalouni/system-one-open](https://github.com/mithalouni/system-one-open)** - Open replica of TypeSafe's Jev: typed calibrated decisions in one forward pass, on Gemma 4 E2B / Gemma 3 270M (Modal)  
  <sub>41 stars · Python · updated 2026-09-17</sub>
- **[samdotmak/jev-recall](https://github.com/samdotmak/jev-recall)** - Retrieve by relevance, not resemblance: filter an AI assistant's memories with TypeSafe's Jev  
  <sub>40 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[shantanugoel/ask-jev-skill](https://github.com/shantanugoel/ask-jev-skill)** - Skill for Hermes, and other agents, to ask typesafe's jev  
  <sub>40 stars · Python · MIT · updated 2026-09-17</sub>
- **[iammrduncan/inference-benchmarks](https://github.com/iammrduncan/inference-benchmarks)** - This is a LLM Gateway that mimics typesafe ai structured output. Like an imposter Jev.  
  <sub>39 stars · TypeScript · MIT · updated 2026-10-18</sub>
- **[iammrduncan/typesafe-ai-benchmark](https://github.com/iammrduncan/typesafe-ai-benchmark)** - This is a LLM Gateway that mimics typesafe ai structured output. Like an imposter Jev.  
  <sub>39 stars · TypeScript · MIT · updated 2026-10-18</sub>
- **[cth9191/jev-compaction-plus](https://github.com/cth9191/jev-compaction-plus)** - Claude Code compaction in ~0.5 s instead of ~35 s: Jev keeps what's still needed word for word and moves the rest to a drawer file. Fork of fast-jev-compaction.  
  <sub>38 stars · TypeScript · MIT · updated 2026-10-02</sub>
- **[zhihz/openjev](https://github.com/zhihz/openjev)** - Local bilingual probability decisions from context, questions, and candidate answers. Independent research preview inspired by TypeSafe Jev.  
  <sub>37 stars · Python · Apache-2.0 · updated 2026-11-28</sub>
- **[jiangkoumo/ego-decision-layer](https://github.com/jiangkoumo/ego-decision-layer)** - Pluggable decision layer for the ego lite browser: one System One (Jev) call per step replaces the per-step LLM turn, and the backend can be swapped for a local OpenAI-compatible model. Fail-closed execution guards. The measured one — raw bench data, 16 suites, changelog with corrections.  
  <sub>36 stars · JavaScript · MIT · updated 2026-12-10</sub>
- **[jiangkoumo/ego-jev](https://github.com/jiangkoumo/ego-jev)** - Pluggable decision layer for the ego lite browser: one System One (Jev) call per step replaces the per-step LLM turn, and the backend can be swapped for a local OpenAI-compatible model. Fail-closed execution guards. The measured one — raw bench data, 16 suites, changelog with corrections.  
  <sub>36 stars · JavaScript · MIT · updated 2026-12-10</sub>
- **[lukstei/slop-grader](https://github.com/lukstei/slop-grader)** - Jev-powered, rule-based grader for text files. Runs every rule against every line in parallel. No skimming, no missed lines.  
  <sub>36 stars · TypeScript · MIT · updated 2026-10-29</sub>
- **[jev-ids/jev-ids](https://github.com/jev-ids/jev-ids)** - Blazing-Fast Token-Efficient Intrusion Detection System (IDS) based on TypeSafe's Jev.  
  <sub>35 stars · Python · MIT · updated 2026-12-08</sub>
- **[GodsBoy/jev-agent-skill-router](https://github.com/GodsBoy/jev-agent-skill-router)** - Typed, confidence-aware agent skill routing with TypeSafe Jev.  
  <sub>34 stars · Python · MIT · updated 2026-09-16</sub>
- **[smkrv/jev-calibrate](https://github.com/smkrv/jev-calibrate)** - Calibrate Jev questions against your own labels: tune criteria on labelled examples, confirm on a held-out set, get a verdict per question. Unofficial.  
  <sub>34 stars · TypeScript · MIT · updated 2026-11-30</sub>
- **[deepdave98/jev-playground](https://github.com/deepdave98/jev-playground)** - GTM workflows with Jev: datasets, prompts, and benchmark results.  
  <sub>33 stars · Python · updated 2026-11-30</sub>
- **[karminski/Jev-Quantum](https://github.com/karminski/Jev-Quantum)** - 亚微秒级 System-1 模型，准确率服从高斯分布  
  <sub>33 stars · Rust · MIT · updated 2026-09-21</sub>
- **[compozy/yoshi](https://github.com/compozy/yoshi)** - Context-pruning proxy for Claude Code and Codex: Jev judges which history is still needed, measured not claimed. POC here now, heading soon into https://github.com/compozy/compozy  
  <sub>32 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[jcpsimmons/jev-macos-loop](https://github.com/jcpsimmons/jev-macos-loop)** - Open-source macOS AI computer use and native GUI automation on Apple silicon. Jev + OmniParser CoreML + Apple Vision OCR. Bring your own OpenRouter, Vercel AI Gateway, or TypesafeAI token.  
  <sub>32 stars · JavaScript · AGPL-3.0 · updated 2026-09-18</sub>
- **[PromptEngineer48/laya-vs-jev-arena](https://github.com/PromptEngineer48/laya-vs-jev-arena)** - Laya (open source, local) vs TypeSafe Jev (API): two AI models race in Snake and fight in a Mortal-Kombat-style arena. Every move is a real model decision.  
  <sub>32 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[ZJU-REAL/CUA-JEV](https://github.com/ZJU-REAL/CUA-JEV)** - Jev for Computer Use  
  <sub>32 stars · Python · updated 2026-11-24</sub>
- **[RiskAverseTech/toolgate](https://github.com/RiskAverseTech/toolgate)** - A measured tool-call firewall for AI agents: allow, ask or deny before the agent acts. Claude Code mod and hook, MCP proxy. Built on TypeSafe Jev, measured on real sessions with a blind second labeler.  
  <sub>31 stars · TypeScript · MIT · updated 2026-11-03</sub>
- **[Zaious/jev-capability-atlas](https://github.com/Zaious/jev-capability-atlas)** - Independent, evidence-based map of when TypeSafe's Jev actually holds up vs. breaks down — real API-call receipts, not a leaderboard. 中文為主的雙語 repo。  
  <sub>30 stars · Python · MIT · updated 2026-09-24</sub>
- **[AbdelStark/jev-benchmarks](https://github.com/AbdelStark/jev-benchmarks)** - Probability-aware evaluation for typed decision models: calibration, selective risk, latency, and reproducible benchmarks.  
  <sub>29 stars · Python · Apache-2.0 · updated 2026-09-17</sub>
- **[phyous/tsai-sc](https://github.com/phyous/tsai-sc)** - TypeSafe Jev controls original StarCraft shareware through keyboard and mouse with recorded action probabilities.  
  <sub>29 stars · Python · MIT · updated 2026-09-16</sub>
- **[yijunyu/jev-rs](https://github.com/yijunyu/jev-rs)** - System One judgments (noul/choice/score) from any LLM in one prefill — a Rust, Jev-compatible /v1/systemone engine  
  <sub>27 stars · Rust · Apache-2.0 · updated 2026-09-28</sub>
- **[Eriskii/ErisLint](https://github.com/Eriskii/ErisLint)** - Rust linter powered by configurable Jev rules, with a VS Code extension.  
  <sub>26 stars · Rust · AGPL-3.0 · updated 2026-09-18</sub>
- **[myc0576/SmartMoney-Cub](https://github.com/myc0576/SmartMoney-Cub)** - Read-only trading journal and review harness: Jev typed judgments, agent integration, and a reproducible finance benchmark. No orders, no advice.  
  <sub>26 stars · Python · MIT · updated 2026-12-03</sub>
- **[oso95/x-scanner](https://github.com/oso95/x-scanner)** - Chrome extension that labels every post you scroll past on X with typed Jev judgments and a live cost counter  
  <sub>26 stars · TypeScript · MIT · updated 2026-09-27</sub>
- **[zjunlp/JevLoop](https://github.com/zjunlp/JevLoop)** - Acta: A Decision-Centric Runtime for Agents  
  <sub>26 stars · TypeScript · Apache-2.0 · updated 2026-10-05</sub>
- **[AgoraIO-Community/convoai-jev-vad](https://github.com/AgoraIO-Community/convoai-jev-vad)** - Jev VAD: client-side turn detection for Agora Conversational AI — manual SoS/EoS and semantic barge-in judged by TypeSafe Jev  
  <sub>25 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[filedcom/playjev](https://github.com/filedcom/playjev)** - Fast, typed browser automation powered by Jev and Playwright  
  <sub>25 stars · TypeScript · MIT · updated 2026-12-20</sub>
- **[harshithsunku/learn-jev-end-to-end](https://github.com/harshithsunku/learn-jev-end-to-end)** - Learn Jev end to end: a free hands-on course. Build 13 AI agent use cases with a fast brain (Jev) and a slow brain (LLM). One OpenRouter key.  
  <sub>25 stars · Jupyter Notebook · MIT · updated 2026-09-23</sub>
- **[ItIsCuthNotCup/MetaCog](https://github.com/ItIsCuthNotCup/MetaCog)** - Metacognition for any agent. Drastically improves accuracy with almost no increase in cost.  
  <sub>25 stars · Python · MIT · updated 2026-09-30</sub>
- **[rorshopping/jev-on-a-laptop](https://github.com/rorshopping/jev-on-a-laptop)** - Unofficial study: Jev-style parallel typed decisions on stock 1.5B-8B models on an Apple Silicon laptop. Benchmarks, research notes, and a Hugging Face Space demo.  
  <sub>25 stars · Python · updated 2026-09-17</sub>
- **[aifabrice/jev-rag](https://github.com/aifabrice/jev-rag)** - Jev RAG (Jev-RAG / JevRAG): open-source local knowledge search with BM25 + Jev reranking, agentic and hybrid retrieval, cited answers, and reproducible benchmarks.  
  <sub>24 stars · Python · MIT · updated 2026-12-20</sub>
- **[buberlo/dsh-jev](https://github.com/buberlo/dsh-jev)** - Jev-powered decision layer for DeepSeek Harness  
  <sub>24 stars · TypeScript · MIT · updated 2026-10-03</sub>
- **[lyramakesmusic/jevbot](https://github.com/lyramakesmusic/jevbot)** - discord bot for jev that lets it talk  
  <sub>23 stars · Python · updated 2026-09-24</sub>
- **[codejunkie99/jev-engineering](https://github.com/codejunkie99/jev-engineering)** - Jev Engineering: Typed Decision Systems for Reliable Agent Workflows. Paper, diagrams, and companion examples by Av1dlive.  
  <sub>22 stars · JavaScript · updated 2026-09-21</sub>
- **[dominicrico/jev-router](https://github.com/dominicrico/jev-router)** - Claude Code plugin: automatic Claude model routing. Picks Haiku, Sonnet or Opus and the reasoning effort per prompt, step and subagent; effort cap, prompt-cache guard, status band, benchmarks.  
  <sub>22 stars · TypeScript · MIT · updated 2026-12-11</sub>
- **[atoma-run/atoma](https://github.com/atoma-run/atoma)** - Audit how AI agent work was produced and checked.  
  <sub>21 stars · TypeScript · AGPL-3.0 · updated 2026-12-22</sub>
- **[ckorhonen/jev-lint](https://github.com/ckorhonen/jev-lint)** - A fuzzy linter for coding agents. It checks the code your agent writes against your team's best practices while the agent is still working, not at code review.  
  <sub>21 stars · HTML · MIT · updated 2026-12-10</sub>
- **[hev/reranker](https://github.com/hev/reranker)** - Use Jev (TypeSafe's System One model) as a calibrated reranker: one call, up to 30 documents, a probability per document. Apache-2.0.  
  <sub>21 stars · Jupyter Notebook · Apache-2.0 · updated 2026-11-15</sub>
- **[leofmarciano/groot](https://github.com/leofmarciano/groot)** - 🌳 Groot 1 is a open typed-decision model, with a pure Bend engine. Beats Jev on zero-shot typed decisions (75.3% vs 73.7%).  
  <sub>21 stars · Python · Apache-2.0 · updated 2026-10-23</sub>
- **[mgtf/atoma](https://github.com/mgtf/atoma)** - Audit how AI agent work was produced and checked.  
  <sub>21 stars · TypeScript · AGPL-3.0 · updated 2026-12-22</sub>
- **[charlesdove977/competitor-hunter](https://github.com/charlesdove977/competitor-hunter)** - Local web app: Claude Code runs the hunt, Jev judges every competitor post, you keep the winners. Saved-post analysis, Ask AI, My Studio.  
  <sub>20 stars · Python · MIT · updated 2026-10-23</sub>
- **[eugeniughelbur/jev-engineering](https://github.com/eugeniughelbur/jev-engineering)** - Coding-agent tools on TypeSafe's Jev, measured in public. review-router: caught 13 of 13 CVE fixes a filename rule sent to a quick review. jev-gate: a strict second lock, 0 of 12 dangerous test commands ran where Claude Code's auto mode let 8 run.  
  <sub>20 stars · Python · MIT · updated 2026-10-25</sub>
- **[NiazMorshed2007/jcr](https://github.com/NiazMorshed2007/jcr)** - A Jev-powered resolver for agent harnesses to find deterministic commands and their context in a nested capability tree.  
  <sub>20 stars · JavaScript · MIT · updated 2026-09-20</sub>
- **[QuicqDev/Jev-vs-ML](https://github.com/QuicqDev/Jev-vs-ML)** - Jev-vs-ML  
  <sub>20 stars · Jupyter Notebook · updated 2026-09-22</sub>
- **[Endgame-Labs/understudy](https://github.com/Endgame-Labs/understudy)** - A drop-in, CPU-only proxy for System One models (Jev, Rune, Clef). It learns each repeated question from the lead, then answers it itself.  
  <sub>19 stars · Rust · MIT · updated 2026-12-01</sub>
- **[kieranklaassen/ruby_llm-typesafe](https://github.com/kieranklaassen/ruby_llm-typesafe)** - TypeSafe structured-output provider for RubyLLM 2  
  <sub>19 stars · Ruby · MIT · updated 2026-12-02</sub>
- **[perixtar/jev-e2e](https://github.com/perixtar/jev-e2e)** - Natural-language end-to-end tests for web apps, powered by Jev and Playwright.  
  <sub>19 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[Singularity-Compute/super-decider](https://github.com/Singularity-Compute/super-decider)** - Decisions, not essays: a choice, a yes or no, or a score with a calibrated probability. Open weights, Jev-compatible API, adaptive thinking.  
  <sub>19 stars · Python · Apache-2.0 · updated 2026-11-23</sub>
- **[cadeos/jev-grounds](https://github.com/cadeos/jev-grounds)** - Chrome extension: a badge rating how well-argued an article is, via the Jev API.  
  <sub>18 stars · JavaScript · updated 2026-09-21</sub>
- **[Das-rebel/a3m-router](https://github.com/Das-rebel/a3m-router)** - ⚡ Adaptive multi-model LLM router — 80+ providers, pheromone-trail failover, parallel ensemble, semantic cache. Cuts AI costs 90%. Drop-in OpenAI proxy. Self-hosted.  
  <sub>18 stars · TypeScript · MIT · updated 2026-12-20</sub>
- **[lzq-0529/jev-span](https://github.com/lzq-0529/jev-span)** - Zero-shot named entity recognition on TypeSafe Jev. Define entity types in plain words — no training data, no GPU. 73.7 strict F1 across 12 Chinese/English NER benchmarks, with calibrated scores and auditable traces. 零样本命名实体识别。  
  <sub>18 stars · Python · MIT · updated 2026-09-28</sub>
- **[Nutlope/jev-fraud](https://github.com/Nutlope/jev-fraud)** - Use Jev with Kimi K3 for hard classification  
  <sub>18 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[zachlandes/trolley-bench](https://github.com/zachlandes/trolley-bench)** - Trolley bench v1: Jev and nine open decision models on 1,098 trolley-problem states, with runners, raw answers and analysis  
  <sub>18 stars · HTML · updated 2026-10-15</sub>
- **[AbdelStark/lejudge-jev-jepa](https://github.com/AbdelStark/lejudge-jev-jepa)** - Natural-language constraints for JEPA world-model planning, judged by a decision model instead of an LLM.  
  <sub>17 stars · Python · MIT · updated 2026-09-24</sub>
- **[darkmatter/adhere](https://github.com/darkmatter/adhere)** - A linter for rules a normal linter can't check. (powered by Typesafe)  
  <sub>17 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[green-dalii/pi-shift-router](https://github.com/green-dalii/pi-shift-router)** - Per-turn model routing for the Pi coding agent: a small judge picks the cheap or the strong tier for each message, with multi-model failover, task-level orchestration, and an optional decision-model judge (Jev) that answers with a calibrated probability instead of prose.  
  <sub>17 stars · TypeScript · MIT · updated 2026-12-16</sub>
- **[kiwi0719/jev-edge](https://github.com/kiwi0719/jev-edge)** - Typed-judgment admission control at the traffic edge: three-layer prompt-injection and abuse filter for nginx/OpenResty, powered by TypeSafe Jev. Fail-open, cached, hot-reloadable.  
  <sub>17 stars · Lua · Apache-2.0 · updated 2026-12-08</sub>
- **[tiffygk/jev-mode](https://github.com/tiffygk/jev-mode)** - Claude Code/Codex skills, evals, harnesses/context tools, and learning resources that make it easy to build with Jev, TypeSafe's System One model. All materials pull directly from their canonical cookbooks and documentation.  
  <sub>17 stars · Python · updated 2026-12-14</sub>
- **[BrendanH18/jev_fsd](https://github.com/BrendanH18/jev_fsd)** - An open-source 3D driving simulator and benchmark built on OpenStreetMap. Compare rules, decision models, LLMs, and custom agents across twelve neighbourhoods in eleven Canadian cities, or drive the routes yourself.  
  <sub>16 stars · JavaScript · MIT · updated 2026-12-22</sub>
- **[haalp/mergeone](https://github.com/haalp/mergeone)** - A super fast open-source merge gateway for repositories where most commits are written by agents.  
  <sub>16 stars · Python · updated 2026-12-20</sub>
- **[JuneYaooo/jev-healthcare-lab](https://github.com/JuneYaooo/jev-healthcare-lab)** - Jev vs DeepSeek 医疗任务对比：12 类场景、96 项测试，效果、耗时与费用一览。 | Jev vs DeepSeek on 96 healthcare tasks across 12 scenarios: quality, latency, cost and open experiment data.  
  <sub>16 stars · Python · updated 2026-10-13</sub>
- **[prasanthj/duckdb-jev](https://github.com/prasanthj/duckdb-jev)** - High-throughput, robust native DuckDB extension for batched and streaming TypeSafe/Jev classification, scoring, and semantic predicates from SQL.  
  <sub>16 stars · C++ · Apache-2.0 · updated 2026-10-21</sub>
- **[S1LV3RJ1NX/openjev](https://github.com/S1LV3RJ1NX/openjev)** - Open System One models: typed decisions with calibrated probabilities, trainable on your own data. No text generation.  
  <sub>16 stars · Python · Apache-2.0 · updated 2026-09-23</sub>
- **[tyler-dot-earth/patdown](https://github.com/tyler-dot-earth/patdown)** - Block, steer, and "fuzzy lint" with Jev to make agents follow your rules and conventions. CLI, github action, pi package, claude extension, and more. Built with Effect + TypeScript.  
  <sub>16 stars · TypeScript · updated 2026-09-24</sub>
- **[yibie/laya-jev-lab](https://github.com/yibie/laya-jev-lab)** - Independent measurements of typed-decision models: Jev (TypeSafe API) vs Laya (open weights), and a local-first cascade that matches Jev's accuracy at 1.8x the speed  
  <sub>16 stars · Python · MIT · updated 2026-09-20</sub>
- **[AntonioCoppe/jev-harness](https://github.com/AntonioCoppe/jev-harness)** - Decision harness for TypeSafe Jev — confidence gates, shadow mode, recipes, and evals. Claude CLI 48.9s → Jev 1.3s on the same row-filter job.  
  <sub>15 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[doeixd/jev-pref](https://github.com/doeixd/jev-pref)** - Turn your AGENTS.md preferences into a fast, Jev-powered AI linter.  
  <sub>15 stars · JavaScript · MIT · updated 2026-09-18</sub>
- **[Emlembow/jev-graph-search](https://github.com/Emlembow/jev-graph-search)** - Jev-assisted retrieval and evidence-preserving inspection for local Markdown, Obsidian vaults, and Logseq Markdown graphs.  
  <sub>15 stars · JavaScript · MIT · updated 2026-10-22</sub>
- **[harshwasan/jev-sentinel](https://github.com/harshwasan/jev-sentinel)** - Pi coding-agent extension: TypeSafe Jev checks for tool calls, tool outputs and replies (prompt injection, approvals, secret scrubbing, task pinning)  
  <sub>15 stars · TypeScript · MIT · updated 2026-12-15</sub>
- **[harshwasan/pi-jev-sentinel](https://github.com/harshwasan/pi-jev-sentinel)** - Pi coding-agent extension: TypeSafe Jev checks for tool calls, tool outputs and replies (prompt injection, approvals, secret scrubbing, task pinning)  
  <sub>15 stars · TypeScript · MIT · updated 2026-12-15</sub>
- **[Kevthetech143/super-jev](https://github.com/Kevthetech143/super-jev)** - A small, extensible decision-to-action harness for TypeSafe Jev  
  <sub>15 stars · Python · MIT · updated 2026-12-04</sub>
- **[stefafafan/jev](https://github.com/stefafafan/jev)** - An unofficial, provider-neutral Unix client for Jev from TypeSafe AI. Written in Go.  
  <sub>15 stars · Go · MIT · updated 2026-12-17</sub>
- **[Twister915/typesafe-ai](https://github.com/Twister915/typesafe-ai)** - Typed TypeSafe AI clients for Rust, with async and blocking backends and observable retries.  
  <sub>15 stars · Rust · Apache-2.0 · updated 2026-09-16</sub>
- **[keta1930/what-the-jev](https://github.com/keta1930/what-the-jev)** - What can Jev actually do? Reproducible experiments and research reports exploring its capabilities and limits.  
  <sub>14 stars · Python · MIT · updated 2026-10-23</sub>
- **[madeye/pi-jev](https://github.com/madeye/pi-jev)** - Jev-assisted file retrieval and request caching for faster Pi workflows  
  <sub>14 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[Micha0827/snapjudge](https://github.com/Micha0827/snapjudge)** - Typed decisions (choice / score / yes-no) from local Qwen models on Apple Silicon. Probabilities come straight from the logits, no text generation. TypeSafe-compatible HTTP API, runs on MLX.  
  <sub>14 stars · Python · MIT · updated 2026-09-21</sub>
- **[nibzard/decision-model-benchmark](https://github.com/nibzard/decision-model-benchmark)** - Independent, reproducible benchmark: a decision model (jev), eight constrained LLMs, and deterministic baselines on typed decisions - accuracy, calibration, latency, cost, failure modes  
  <sub>14 stars · HTML · updated 2026-12-20</sub>
- **[rssr25/sys1bench](https://github.com/rssr25/sys1bench)** - Benchmark for typed System One decision models (Jev, Laya, and whatever comes next): calibration against a noise floor, framing sensitivity, selective prediction, ordinal fidelity, interference, robustness. pip install sys1bench.  
  <sub>14 stars · Python · Apache-2.0 · updated 2026-09-29</sub>
- **[abhixhek/jevcal](https://github.com/abhixhek/jevcal)** - Stop guessing confidence thresholds: calibrate, threshold, and drift-check typed decision models (TypeSafe Jev) against an LLM teacher.  
  <sub>13 stars · Python · MIT · updated 2026-09-18</sub>
- **[carlaiau/jev-reranking](https://github.com/carlaiau/jev-reranking)** - Search engine experimentation on the TREC collections. Currently focused on zero-shot reranking implementations with typesafe.ai's JEV model  
  <sub>13 stars · Python · MIT · updated 2026-09-25</sub>
- **[ethanplusai/jev-chat-for-twitch](https://github.com/ethanplusai/jev-chat-for-twitch)** - Filter any live Twitch chat with Jev: a bring-your-own-key Chrome extension  
  <sub>13 stars · JavaScript · MIT · updated 2026-09-19</sub>

<sub>1114 more in this category are tracked in [`data/registry.json`](data/registry.json).</sub>

### Guardrails and safety

- **[leepokai/jev-guard](https://github.com/leepokai/jev-guard)** - Auto mode for every coding agent, built on Jev: risk-scores every tool call with session context (deny / ask / allow), flags prompt injection in results, checks skills and plugins. Claude Code, Codex, Copilot, Gemini, Cursor, pi, OpenCode, ACP.  
  <sub>162 stars · JavaScript · MIT · updated 2026-10-02</sub>
- **[aaddrick/building-with-typesafe-jev](https://github.com/aaddrick/building-with-typesafe-jev)** - Unofficial skill that teaches coding agents to build with TypeSafe AI's Jev: typed decisions, calibrated confidence, and prior art from 150+ community projects.  
  <sub>159 stars · Python · MIT · updated 2026-10-01</sub>
- **[cobusgreyling/Jev](https://github.com/cobusgreyling/Jev)** - Unofficial TypeSafe Jev showcase — System One decisions, not chat.  
  <sub>145 stars · Python · MIT · updated 2026-12-06</sub>
- **[wobsoriano/oxlint-plugin-jev](https://github.com/wobsoriano/oxlint-plugin-jev)** - No description provided.  
  <sub>100 stars · TypeScript · MIT · updated 2026-09-24</sub>
- **[alvarobartt/sys1](https://github.com/alvarobartt/sys1)** - Blazing fast, self-hosted structured decisions for open models with a TypeSafe AI compatible API, written in Rust.  
  <sub>63 stars · Rust · Apache-2.0 · updated 2026-11-08</sub>
- **[brainstormity/Jev-Moderation-Bot](https://github.com/brainstormity/Jev-Moderation-Bot)** - A Discord moderation bot that filters messages in real-time using a System 1 AI model  
  <sub>52 stars · Python · MIT · updated 2026-09-22</sub>
- **[shiftynick/jev-axi](https://github.com/shiftynick/jev-axi)** - Agent-ergonomic CLI for TypeSafe's Jev: fast calibrated judgments (pick, rate, check, rank, triage, guard) from the shell  
  <sub>51 stars · TypeScript · MIT · updated 2026-12-20</sub>
- **[nexibeo/jev-cookbook](https://github.com/nexibeo/jev-cookbook)** - Practical, tested recipes for TypeSafe's Jev decision model on OpenRouter: support triage, database indexing, file organizing, tagging, taxonomies, dedupe, PII detection, extraction, search re-ranking and a browser agent.  
  <sub>40 stars · JavaScript · MIT · updated 2026-09-26</sub>
- **[dark-hxx/jev-safety-gateway](https://github.com/dark-hxx/jev-safety-gateway)** - 位于 nginx 与大模型后端之间的前置过滤反向代理：逐请求提取用户输入交给 JEV 判定，有害拦截、正常透明放行  
  <sub>34 stars · Go · AGPL-3.0 · updated 2026-10-08</sub>
- **[jomatsu/pi-jev-auto-mode](https://github.com/jomatsu/pi-jev-auto-mode)** - Jev (TypeSafe System One) backed auto mode for the Pi coding agent: semantically auto-approves bash, write, and edit tool calls and fails closed when a decision cannot be made.  
  <sub>34 stars · TypeScript · MIT · updated 2026-10-18</sub>
- **[AskTheWay/dsh-jev-interceptor](https://github.com/AskTheWay/dsh-jev-interceptor)** - ⚡ Millisecond System-1 judgement for every tool call in DeepSeek Harness — Jev-powered risk classification & evidence-gated auto-approval. Fail-closed by construction. dsh 生态第一个 System-1 决策插件  
  <sub>22 stars · TypeScript · MIT · updated 2026-11-29</sub>
- **[backmeupplz/jev_antispam_bot](https://github.com/backmeupplz/jev_antispam_bot)** - @jev_antispam_bot: free, open-source anti-spam bot for Telegram groups that deletes spam without captchas  
  <sub>22 stars · TypeScript · MIT · updated 2026-12-19</sub>
- **[Nasrallah-AL/jev-cli](https://github.com/Nasrallah-AL/jev-cli)** - Command-line tool for TypeSafe's Jev AI model: typed judgments, agent tool-call gating, local models  
  <sub>22 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[leesk212/JEV-CPU](https://github.com/leesk212/JEV-CPU)** - Run SemIf (Jev-style semantic-if decisions) on a CPU — no GPU. Reads typed option probabilities straight from an open model in one forward pass, plus a web UI.  
  <sub>21 stars · Python · MIT · updated 2026-09-19</sub>
- **[jesset/pi-verdict](https://github.com/jesset/pi-verdict)** - A minimal  permission gate for Pi in the style of Claude Code's auto mode  
  <sub>16 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[gulbaki/jev-llm-guard](https://github.com/gulbaki/jev-llm-guard)** - Contextual OWASP LLM guardrail powered by Jev, with a Turkish interactive demo  
  <sub>14 stars · JavaScript · MIT · updated 2026-10-01</sub>
- **[Nyarlathoteppppp/pi-heed](https://github.com/Nyarlathoteppppp/pi-heed)** - Runtime constraints for the pi coding agent: checks every side-effecting tool call against what you said, before it runs. Powered by TypeSafe Jev.  
  <sub>14 stars · TypeScript · MIT · updated 2026-11-22</sub>
- **[caio-moliveira/workshop-jev](https://github.com/caio-moliveira/workshop-jev)** - No description provided.  
  <sub>13 stars · Python · updated 2026-10-03</sub>
- **[ismaelsoilet/jev-harness](https://github.com/ismaelsoilet/jev-harness)** - Zero-dependency System One decision harness: 5 semantic gates saving frontier AI agent tokens on trivial errors & doom loops. Python + TypeScript + Rust. MCP-compatible.  
  <sub>12 stars · Python · MIT · updated 2026-12-20</sub>
- **[zhangxaochen/dsh-jev](https://github.com/zhangxaochen/dsh-jev)** - Jev (System One decision model) plugin suite for DeepSeek Harness (dsh)  
  <sub>12 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[atvari-eu/opencode-decisions](https://github.com/atvari-eu/opencode-decisions)** - OpenCode plugin for decision models (System One, Jev): automatic decisions, built directly into the agent  
  <sub>11 stars · TypeScript · MIT · updated 2026-12-17</sub>
- **[atvari-eu/opencode-system-one](https://github.com/atvari-eu/opencode-system-one)** - OpenCode plugin for decision models (System One, Jev): automatic decisions, built directly into the agent  
  <sub>11 stars · TypeScript · MIT · updated 2026-12-17</sub>
- **[fazlerocks/jev-adblock](https://github.com/fazlerocks/jev-adblock)** - Open-source AI ad blocker for Chrome. No filter lists: TypeSafe AI's Jev model decides what is an ad. Bring your own key.  
  <sub>11 stars · TypeScript · MIT · updated 2026-09-22</sub>
- **[jackie-cqz/dsh-jev-plugin](https://github.com/jackie-cqz/dsh-jev-plugin)** - DeepSeek Harness plugin for TypeSafe Jev: typed decisions, configurable guardrails, and Web UI result cards.  
  <sub>10 stars · TypeScript · MIT · updated 2026-10-27</sub>
- **[Sur-Cai/macos-computer-use-kit](https://github.com/Sur-Cai/macos-computer-use-kit)** - AX-first computer use for AI agents on macOS with optional Jev (TypeSafe System One) semantic guards: calibrated target/input judgments before an irreversible action, decisions kept in code. Accessibility-tree targeting, window-scoped input, clipboard-safe paste, read-back verification. Ships a pip CLI, a pi package and a DeepSeek Harness plugin.  
  <sub>10 stars · Python · MIT · updated 2026-11-30</sub>
- **[AIAnytime/Jev-Router](https://github.com/AIAnytime/Jev-Router)** - Decision-first, OpenAI-compatible AI router powered by Jev typed decisions. Routes every request to the right LLM, agent or tool with explainable traces, fallbacks, guardrails and cost savings.  
  <sub>8 stars · Python · MIT · updated 2026-11-04</sub>
- **[vibe-with-me-tools/n8n-nodes-jev](https://github.com/vibe-with-me-tools/n8n-nodes-jev)** - Helper n8n community node for Jev by TypeSafe. Classify, route, and score text with questions you define, and get a probability for every answer so unsure items can go to review.  
  <sub>8 stars · TypeScript · MIT · updated 2026-09-29</sub>
- **[ItisShikhar/gg-friggin-ez](https://github.com/ItisShikhar/gg-friggin-ez)** - Fast, drop-in multilingual profanity and toxicity screener for Node.js, powered by System 1 models like TypeSafe AI Jev and Laya. Catches leetspeak, character spacing, and romanized profanity across languages including Kannada, Telugu, Tamil, Hindi, and Bengali. ~50-500ms latency.  
  <sub>7 stars · TypeScript · MIT · updated 2026-10-27</sub>
- **[AkashPriyadarshii/jev-scout](https://github.com/AkashPriyadarshii/jev-scout)** - Zero-hallucination open-source repo and crate scout powered by TypeSafe AI Jev System One scoring  
  <sub>6 stars · Rust · MIT · updated 2026-10-08</sub>
- **[Dino-Kupinic/blackrose](https://github.com/Dino-Kupinic/blackrose)** - The decision layer for LLM apps  
  <sub>6 stars · Python · MIT · updated 2026-12-21</sub>
- **[caiovicentino/jev-shield](https://github.com/caiovicentino/jev-shield)** - Semantic MCP firewall powered by Jev — screens every tool call, tool result, and tool description with calibrated System One verification. 94% block recall, 0 false positives, ~$0.00002/check.  
  <sub>5 stars · JavaScript · MIT · updated 2026-09-17</sub>
- **[Charlyhno-eng/jev-document-classification](https://github.com/Charlyhno-eng/jev-document-classification)** - JEV Document Classification enables the rapid and cost-effective classification of text-based documents using AI, leveraging TypeSafe's "System One" model.  
  <sub>5 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[matthew004-web/heyreach-jev-bot](https://github.com/matthew004-web/heyreach-jev-bot)** - Signal-based LinkedIn outbound scoring for HeyReach, running on Jev (TypeSafe System One).  
  <sub>5 stars · Python · updated 2026-09-23</sub>
- **[Muriel-Gasparini/ban4life](https://github.com/Muriel-Gasparini/ban4life)** - Autonomous anti-spam and moderation engine for WhatsApp groups powered by TypeSafe Jev System-1 judgment primitives and zero-latency two-tier defense.  
  <sub>5 stars · TypeScript · MIT · updated 2026-09-25</sub>
- **[rishi-raj-jain/pg-redact](https://github.com/rishi-raj-jain/pg-redact)** - Content-aware PII redaction enforced in Neon Postgres: a redact() SQL function reveals or seals each field by your role.  
  <sub>5 stars · TypeScript · updated 2026-09-19</sub>
- **[Waxmell114514/jev-compaction](https://github.com/Waxmell114514/jev-compaction)** - A context compactor that can only score, never write — so an agent's memory can't hold a fact the transcript never contained. Working demo, runs offline.  
  <sub>5 stars · Python · MIT · updated 2026-10-14</sub>
- **[abhaybhargav/juardrails](https://github.com/abhaybhargav/juardrails)** - Go guardrail management for Jev with YAML policies, namespaces, access control, audit logging, and a REST API  
  <sub>4 stars · Go · updated 2026-10-04</sub>
- **[adtyavrdhn/pydantic-jev-examples](https://github.com/adtyavrdhn/pydantic-jev-examples)** - Pydantic AI capabilities made stronger with Jev: small runnable demos, one file each  
  <sub>4 stars · Python · updated 2026-09-17</sub>
- **[codaaiteam/jev-typesafe-ai](https://github.com/codaaiteam/jev-typesafe-ai)** - Unofficial developer notes & examples for Jev, TypeSafe AI's System One model. Try it free: jevtypesafeai.com  
  <sub>4 stars · updated 2026-09-19</sub>
- **[daniel-nordstein/SystemOneDotNet](https://github.com/daniel-nordstein/SystemOneDotNet)** - .NET client for TypeSafe System One (Jev) — typed questions in, typed answers with probabilities and confidence out. No prompt engineering, no output parsing.  
  <sub>4 stars · C# · MIT · updated 2026-09-21</sub>
- **[DataGobes/jev-demos](https://github.com/DataGobes/jev-demos)** - Small, honest demos of TypeSafe's Jev inside tools data engineers already use  
  <sub>4 stars · Python · MIT · updated 2026-12-16</sub>
- **[frodi-karlsson/onesie](https://github.com/frodi-karlsson/onesie)** - Gate scripts and CI on fast, calibrated System One judgments like Jev: a score, a choice or an exit code from one Unix-pipeable command.  
  <sub>4 stars · Go · MIT · updated 2026-12-20</sub>
- **[JabbaKadabra/SystemOneDotNet](https://github.com/JabbaKadabra/SystemOneDotNet)** - .NET client for TypeSafe System One (Jev) — typed questions in, typed answers with probabilities and confidence out. No prompt engineering, no output parsing.  
  <sub>4 stars · C# · MIT · updated 2026-09-21</sub>
- **[Khalil-Alturk/mbc2](https://github.com/Khalil-Alturk/mbc2)** - AI video censor & auto-cutter in Rust (GUI + CLI). Detect and cut nudity, French kisses, or custom scenes with Jev or Gemini Decision 2 + FFmpeg (~$0.07/ep).  
  <sub>4 stars · Rust · MIT · updated 2026-12-19</sub>
- **[nanami-0713/dsh-jev-decide](https://github.com/nanami-0713/dsh-jev-decide)** - DSH plugin: register TypeSafe Jev (System One decision model) as an agent tool — jev_decide returns calibrated probabilities (noul/choice/score) for routing/triage/guardrail judgments, no text generation. 把 TypeSafe Jev 决策模型注册为 DSH agent 工具  
  <sub>4 stars · JavaScript · MIT · updated 2026-09-30</sub>
- **[soderlind/jev-comment-triage](https://github.com/soderlind/jev-comment-triage)** - Async Jev-powered WordPress comment triage: For every comment Jev answers three independent questions in the context of its post: how it relates to the post, whether it is spam, and whether it is abusive.  
  <sub>4 stars · PHP · updated 2026-11-30</sub>
- **[alexdoandev/jev-laya-dsh](https://github.com/alexdoandev/jev-laya-dsh)** - User → Jev(Laya) → Agent — a local System-1 decision layer for DeepSeek Harness agents. Laya (open, Jev-compatible) routes prompts, gates risky tool calls and swaps models in milliseconds. 100% local, $0/token. MIT.  
  <sub>3 stars · JavaScript · MIT · updated 2026-10-07</sub>
- **[alexj11324/open-jev-approvals](https://github.com/alexj11324/open-jev-approvals)** - Binary approval gate for Codex and Claude Code — every intercepted tool call is reviewed by TypeSafe JEV and composed through a versioned local policy, with scoped authorization.  
  <sub>3 stars · Go · MIT · updated 2026-09-20</sub>
- **[apscot/laya-java](https://github.com/apscot/laya-java)** - Pure-Java port of Laya typed-decision models (choice, score, yes/no) with Jev and OpenAI Decisions compatible endpoints. Spring Boot starter and Gradle plugin included.  
  <sub>3 stars · Java · Apache-2.0 · updated 2026-10-12</sub>
- **[codaaiteam/jev-mcp](https://github.com/codaaiteam/jev-mcp)** - MCP server for Jev (TypeSafe AI's System One model) — give any agent typed, calibrated decisions: classify, score, check, gate risky tool calls. Try free: jevtypesafeai.com  
  <sub>3 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[CogFlux/opencode-jev-guard](https://github.com/CogFlux/opencode-jev-guard)** - OpenCode 2 plugin that sends every shell command (local or via FarHand) to TypeSafe's Jev and asks you first when it leaves files outside the project, installs software globally, changes global settings, is harmful or exposes private data  
  <sub>3 stars · TypeScript · MIT · updated 2026-09-25</sub>
- **[coo-quack/jev-pii-checker](https://github.com/coo-quack/jev-pii-checker)** - CLI that finds PII in text with TypeSafe Jev: presence, sensitivity, and located spans  
  <sub>3 stars · TypeScript · MIT · updated 2026-12-20</sub>
- **[geilt/typesafe-cli](https://github.com/geilt/typesafe-cli)** - CLI and agent skill for TypeSafe System One (Jev): typed Choice, Score, and Noul judgments.  
  <sub>3 stars · Python · updated 2026-09-17</sub>
- **[jev-ai/jev-api](https://github.com/jev-ai/jev-api)** - Jev AI  
  <sub>3 stars · HTML · updated 2026-09-21</sub>
- **[novacon/ohmyjev](https://github.com/novacon/ohmyjev)** - Jev, batteries included, for Claude Code, Codex, pi and omp: no permission prompts for safe commands, long output trimmed, the right skill loaded, and destructive commands (rm -rf, force push) or data exfiltration stopped until you say yes.  
  <sub>3 stars · TypeScript · MIT · updated 2026-11-03</sub>
- **[sperictao/dsh-auto-review-jev](https://github.com/sperictao/dsh-auto-review-jev)** - DeepSeek Harness plugin: per-tool-call Auto-permission review powered by TypeSafe Jev, with account usage and API-key management inline on its settings page  
  <sub>3 stars · TypeScript · MIT · updated 2026-09-29</sub>
- **[5fd857b17c405664e91a9ba88664ef1f/jev-x-blocker](https://github.com/5fd857b17c405664e91a9ba88664ef1f/jev-x-blocker)** - No description provided.  
  <sub>2 stars · JavaScript · MIT · updated 2026-09-20</sub>
- **[979569650/dsh-typesafe](https://github.com/979569650/dsh-typesafe)** - TypeSafe Jev (System One decision model) as a decision layer for DeepSeek Harness: typed decisions, confidence-gated routing, a cost meter, and an automatic prompt-injection guard over untrusted tool results.  
  <sub>2 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[Aladincz/Jev-Content-Filter](https://github.com/Aladincz/Jev-Content-Filter)** - Jev Content Filter: AI-powered filter for classified ads on auction sites and marketplaces. Hides unwanted listings based on user fulltext criteria. Supports local site Bazoš (implemented) and eBay, Facebook Marketplace (and more, not implemented yet).  
  <sub>2 stars · JavaScript · MIT · updated 2026-10-27</sub>
- **[apuravmanhas/chronos](https://github.com/apuravmanhas/chronos)** - A TypeScript decision runtime that wraps Jev's probabilistic AI outputs with strict deterministic guardrails and tamper-evident audit logs  
  <sub>2 stars · TypeScript · Apache-2.0 · updated 2026-09-24</sub>
- **[ashrafumair111-lab/JEV-AI-QUIKSTART](https://github.com/ashrafumair111-lab/JEV-AI-QUIKSTART)** - No description provided.  
  <sub>2 stars · Python · MIT · updated 2026-11-08</sub>
- **[blockstars-labs/30x-JEV](https://github.com/blockstars-labs/30x-JEV)** - Pálpito para 30X: clusterización dinámica y alertas de riesgo con JEV (TypeSafe AI)  
  <sub>2 stars · Python · updated 2026-10-18</sub>
- **[dataiku/dss-plugin-typesafe-ai](https://github.com/dataiku/dss-plugin-typesafe-ai)** - No description provided.  
  <sub>2 stars · Python · Apache-2.0 · updated 2026-10-29</sub>
- **[dnevado/jev-trader](https://github.com/dnevado/jev-trader)** - Backtesting US stock strategies with pandas indicators, OpenAI fundamentals and Jev (TypeSafe) decisions  
  <sub>2 stars · Python · MIT · updated 2026-10-07</sub>
- **[ed25519pub/jev-x-blocker](https://github.com/ed25519pub/jev-x-blocker)** - No description provided.  
  <sub>2 stars · JavaScript · MIT · updated 2026-09-20</sub>
- **[elliothux/tweet-911](https://github.com/elliothux/tweet-911)** - Real-time AI / solicitation / parrot-bot scores for X posts and replies. Chrome extension + Workers API on open-compute, judged by TypeSafe Jev.  
  <sub>2 stars · TypeScript · updated 2026-09-20</sub>
- **[Gitmaxd/agent-seek](https://github.com/Gitmaxd/agent-seek)** - Agent Seek — precision web recall for agents. You.com discover + TypeSafe Jev ranking. MCP + REST. Live demo: https://agentseek.dev  
  <sub>2 stars · Python · MIT · updated 2026-09-23</sub>
- **[h1code2/jev-x-blocker](https://github.com/h1code2/jev-x-blocker)** - No description provided.  
  <sub>2 stars · JavaScript · MIT · updated 2026-09-20</sub>
- **[jyje/pilot-typesafeai-jev](https://github.com/jyje/pilot-typesafeai-jev)** - 👩‍🔬 Pilot of the decision model 'jev' from TypeSafe AI  
  <sub>2 stars · Jupyter Notebook · MIT · updated 2026-11-03</sub>
- **[Kmasterrr/use-jev](https://github.com/Kmasterrr/use-jev)** - Claude Code / Codex skill for bounded semantic decisions via Jev (typesafe/jev-1.13) on OpenRouter  
  <sub>2 stars · JavaScript · MIT · updated 2026-09-29</sub>
- **[lamhotsiagian/jev-model-labs](https://github.com/lamhotsiagian/jev-model-labs)** - Companion code for Engineering Decision Systems with JEV (AI Engineering Insider). A production-style toolkit (jevkit) plus eleven hands-on labs, one per chapter, for building decision systems on TypeSafe's Jev System One model.  
  <sub>2 stars · Python · updated 2026-09-29</sub>
- **[lucianoon/backoffice-agents](https://github.com/lucianoon/backoffice-agents)** - Back-office agents pilot: the LLM generates and reasons, Jev (TypeSafe AI) decides, routes and verifies  
  <sub>2 stars · Python · MIT · updated 2026-10-27</sub>
- **[MattiooFR/mcp-server-jev](https://github.com/MattiooFR/mcp-server-jev)** - Typed AI decisions for Codex, Claude and any MCP client, powered by TypeSafe Jev. Classify, score and evaluate with one generic tool.  
  <sub>2 stars · JavaScript · MIT · updated 2026-10-26</sub>
- **[nanami-0713/jev-resume-screening](https://github.com/nanami-0713/jev-resume-screening)** - TypeSafe Jev (System One) 简历-JD 匹配度初筛：判据模板 + 正/负/陷阱三类样本测试档案，判据 v1→v3 迭代全程可复现 / Resume-JD screening with TypeSafe Jev: atomic questions, calibrated criteria v1→v3, full reproducible test archive  
  <sub>2 stars · JavaScript · updated 2026-09-25</sub>
- **[navidkashani/jev-guard](https://github.com/navidkashani/jev-guard)** - Spam protection for WordPress comments, reviews and Contact Form 7 using the Jev decision model (independent, unaffiliated)  
  <sub>2 stars · PHP · GPL-2.0 · updated 2026-12-16</sub>
- **[nexibeo/jev-organize](https://github.com/nexibeo/jev-organize)** - Throw in a pile of company files and get them classified and organized by department, type, sensitivity, date, counterparty and PII, with an index for AI agents. Powered by TypeSafe's Jev on OpenRouter (17¢ per 1,000 files). Zero-dependency Node CLI + Claude skill + Codex agent.  
  <sub>2 stars · JavaScript · MIT · updated 2026-09-19</sub>
- **[NISH1001/reflex-guard](https://github.com/NISH1001/reflex-guard)** - Guardrails built with jev-like models (jev, laya, etc.)  
  <sub>2 stars · Python · MIT · updated 2026-10-17</sub>
- **[ryanzen9/XFlow](https://github.com/ryanzen9/XFlow)** - Jev for your X. | 由 Jev 驱动的 X 内容过滤扩展。| X content filtering extension powered by Jev.  
  <sub>2 stars · TypeScript · updated 2026-10-09</sub>
- **[saembit/jeff-bot](https://github.com/saembit/jeff-bot)** - jeff, a Discord bot that is nothing but Jev decisions from TypeSafe, built with botbox  
  <sub>2 stars · Python · MIT · updated 2026-11-22</sub>
- **[veronalabs/jev-guard](https://github.com/veronalabs/jev-guard)** - Spam protection for WordPress comments, reviews and Contact Form 7 using the Jev decision model (independent, unaffiliated)  
  <sub>2 stars · PHP · GPL-2.0 · updated 2026-12-16</sub>
- **[veronalabs/spamlens](https://github.com/veronalabs/spamlens)** - Spam protection for WordPress comments, reviews and Contact Form 7 using the Jev decision model (independent, unaffiliated)  
  <sub>2 stars · PHP · GPL-2.0 · updated 2026-12-16</sub>
- **[alexsasha2750/jev-ai](https://github.com/alexsasha2750/jev-ai)** - Browser-based decision tool powered by Typesafe AI Jev using Pollinations API, turning context and structured questions into verdicts, confidence estimates, and score distributions.  
  <sub>1 stars · JavaScript · MIT · updated 2026-10-05</sub>
- **[alsoleg89/jev-bouncer](https://github.com/alsoleg89/jev-bouncer)** - Claude Code plugin: a 3-cent bouncer for your agent's shell. Jev typed probabilities auto-allow routine commands, deny destructive ones, and flag prompt injection in tool results.  
  <sub>1 stars · Python · MIT · updated 2026-09-20</sub>
- **[bismawy/pi-jev-eye](https://github.com/bismawy/pi-jev-eye)** - Ultra-lean supervisor for Pi: zero-token regex guardrails, test verification tracking, and TypeSafe Jev semantic slop gate.  
  <sub>1 stars · TypeScript · MIT · updated 2026-11-17</sub>
- **[blacksinisterx/jev-guard](https://github.com/blacksinisterx/jev-guard)** - a security decision layer sitting between an AI agent and tool execution  
  <sub>1 stars · TypeScript · updated 2026-09-25</sub>
- **[celolopes/jev-dev-harness](https://github.com/celolopes/jev-dev-harness)** - Open-source developer harness and runtime safety toolkit for AI coding agents powered by TypeSafe AI / Jev  
  <sub>1 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[codaaiteam/jev-loop-detector](https://github.com/codaaiteam/jev-loop-detector)** - Catch an AI agent stuck in a loop — Jev grades each step progress/repeating/stuck/escalate. Single-file, no build. Use free: jevtypesafeai.com/tools/agent-loop-detector  
  <sub>1 stars · HTML · MIT · updated 2026-09-24</sub>
- **[Coding-Dev-Tools/jev-decision](https://github.com/Coding-Dev-Tools/jev-decision)** - Zero-dependency System 1 decision engine, calibrated guardrails, and token optimization client for Jev (TypeSafe AI)  
  <sub>1 stars · Python · MIT · updated 2026-10-18</sub>
- **[d0ng231/jev-gtw](https://github.com/d0ng231/jev-gtw)** - JEV Gateway: PII/PHI guardrails for coding agents. Local MCP server, 0.8B inspector, and agent skills for Codex and Claude Code.  
  <sub>1 stars · Python · MIT · updated 2026-10-28</sub>
- **[generallymatthew/factlabel](https://github.com/generallymatthew/factlabel)** - A nutrition label for AI-written content: audits what AI agents say about data, blocks what doesn't hold up, and shows readers why. Powered by Jev.  
  <sub>1 stars · Python · Apache-2.0 · updated 2026-09-21</sub>
- **[jev-ai/jev-model](https://github.com/jev-ai/jev-model)** - Jev AI  
  <sub>1 stars · HTML · updated 2026-09-21</sub>
- **[jev-merge-queue-lab/jev-dev-harness](https://github.com/jev-merge-queue-lab/jev-dev-harness)** - Open-source developer harness and runtime safety toolkit for AI coding agents powered by TypeSafe AI / Jev  
  <sub>1 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[Jhonnyr97/JevGuard](https://github.com/Jhonnyr97/JevGuard)** - Claude Code + Codex CLI plugin that verifies the agent follows project rules through a System One (Jev) model  
  <sub>1 stars · TypeScript · MIT · updated 2026-09-22</sub>
- **[kjaymiller/jev-box-demo](https://github.com/kjaymiller/jev-box-demo)** - Jev 1.14 Box visual localization demo on a Fly.io Sprite, via OpenRouter.  
  <sub>1 stars · JavaScript · MIT · updated 2026-12-11</sub>
- **[notsointresting/sift](https://github.com/notsointresting/sift)** - Triage the noise, flag the rest. Free, browser-based, BYOP batch triage/moderation powered by Pollinations' jev typed-decision model. No signup.  
  <sub>1 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[oteissonniere/rone](https://github.com/oteissonniere/rone)** - Make decisions readable. Rust CLI and local console for System One decision models (Clef, Laya, Jev).  
  <sub>1 stars · Rust · MIT · updated 2026-12-22</sub>
- **[phoenix1331/laravel-jev-moderation](https://github.com/phoenix1331/laravel-jev-moderation)** - Confidence-aware content moderation for Laravel: classify any Eloquent model with Jev and route each item to passed, flagged for human review, or blocked, using per-category thresholds.  
  <sub>1 stars · PHP · MIT · updated 2026-10-24</sub>
- **[prabhatpankaj/typesafe-POC](https://github.com/prabhatpankaj/typesafe-POC)** - No description provided.  
  <sub>1 stars · Python · updated 2026-09-21</sub>
- **[Umbylicus/umby-jev-stack](https://github.com/Umbylicus/umby-jev-stack)** - Portable agent skill: TypeSafe Jev as a cheap code-review classifier (HTTP + optional jev-review MCP)  
  <sub>1 stars · JavaScript · MIT · updated 2026-10-05</sub>
- **[yourtion/dsh-decision](https://github.com/yourtion/dsh-decision)** - Extensible judgment layer for DeepSeek Harness and Pi: structured probability providers, shared tool-risk policy, and shadow audit traces. Jev adapter included.  
  <sub>1 stars · TypeScript · MIT · updated 2026-12-16</sub>
- **[AkashNaickar/scamcheck](https://github.com/AkashNaickar/scamcheck)** - ScamCheck - paste a suspicious message and get a scam verdict + risk score, powered by Jev (TypeSafe AI). Web app, HTTP API and MV3 browser extension.  
  <sub>0 stars · TypeScript · MIT · updated 2026-10-01</sub>
- **[akras14/jevbro](https://github.com/akras14/jevbro)** - Command-line browser agent: Jev picks every action, a small LLM only writes text.  
  <sub>0 stars · TypeScript · Apache-2.0 · updated 2026-09-21</sub>
- **[aleksvega/jev-skill-router](https://github.com/aleksvega/jev-skill-router)** - Jev-powered skill router & security auditor for any AI agent (Codex, Claude Code, OpenCode, Hermes): ONE cheap decision per request tells the model WHICH skill to load; scans skill libraries for prompt injection & dangerous commands.  
  <sub>0 stars · JavaScript · MIT · updated 2026-10-16</sub>
- **[andrest04/jev-lab](https://github.com/andrest04/jev-lab)** - A local Node lab for TypeSafe's Jev (System One): typed questions in, probabilities out. The API key never leaves your machine.  
  <sub>0 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[backdrop-contrib/ai_provider_typesafeai](https://github.com/backdrop-contrib/ai_provider_typesafeai)** - Provides TypeSafe AI and Jev native decision models for the AI module.  
  <sub>0 stars · PHP · GPL-2.0 · updated 2026-12-19</sub>
- **[balewgize/jev-ticket-triage](https://github.com/balewgize/jev-ticket-triage)** - A small demo showing a cheaper way to route support tickets.  
  <sub>0 stars · Python · MIT · updated 2026-09-23</sub>
- **[cedrecs/jev-yarn](https://github.com/cedrecs/jev-yarn)** - An AI assisted storytelling party game.  Everyone submits a line to add to the shared story, the AI bot ("Jev") picks the winner, and the story continues to grow.  Everyone takes turns submitting a theme after each story.  Jev scores every finished story out of 100.  
  <sub>0 stars · JavaScript · MIT · updated 2026-09-26</sub>
- **[chrisl10/jevengineeringgate](https://github.com/chrisl10/jevengineeringgate)** - Calibrated decision layer and risk gate for AI coding agents. Routes yes/no, routing and scoring judgments to the Jev System One model at ~$0.0000123 per decision, then enforces the result deterministically through Claude Code PreToolUse hooks. Fitted thresholds, not guessed.  
  <sub>0 stars · MIT · updated 2026-10-12</sub>
- **[codaaiteam/jev-skill](https://github.com/codaaiteam/jev-skill)** - Agent skill: call the Jev (TypeSafe System One) Decision API from Claude Code, Cursor or any agent  
  <sub>0 stars · updated 2026-09-19</sub>
- **[danmana/jev-paints](https://github.com/danmana/jev-paints)** - Tell Jev what to paint and watch it happen, one gesture at a time. TypeSafe's Jev + p5.brush.  
  <sub>0 stars · TypeScript · updated 2026-09-22</sub>
- **[Danzstorm/radar-anti-estafas](https://github.com/Danzstorm/radar-anti-estafas)** - Live audience demo: Jev (TypeSafe) decides in under a second if a message is a scam. Cloudflare Workers + Durable Objects.  
  <sub>0 stars · TypeScript · updated 2026-09-25</sub>
- **[darrenli6/jev-block-ad](https://github.com/darrenli6/jev-block-ad)** - An open-source AI ad blocker for Chrome, built on TypeSafe AI's Jev model. No filter lists. Jev looks at each suspicious element and decides.  
  <sub>0 stars · TypeScript · MIT · updated 2026-09-22</sub>
- **[devbux/typesafe-mcp](https://github.com/devbux/typesafe-mcp)** - A standard Model Context Protocol (MCP) server that exposes TypeSafe AI's Jev decision model as typed tools.  
  <sub>0 stars · TypeScript · MIT · updated 2026-12-21</sub>
- **[dgr8akki/slop-radar](https://github.com/dgr8akki/slop-radar)** - AI slop detector for your LinkedIn feed: labels posts Human, Unclear or AI slop as you scroll, with the signals on hover. MV3 Chrome extension, bring your own key.  
  <sub>0 stars · JavaScript · MIT · updated 2026-11-01</sub>
- **[diegohh0411/n8n-nodes-system-one](https://github.com/diegohh0411/n8n-nodes-system-one)** - n8n community node for System One decision models (Jev, Clef) via OpenRouter, TypeSafe, Cloudflare Workers AI, or any compatible endpoint  
  <sub>0 stars · TypeScript · MIT · updated 2026-10-06</sub>
- **[digitalfrost84/openclaw-jev-openrouter](https://github.com/digitalfrost84/openclaw-jev-openrouter)** - OpenClaw plugin: TypeSafe AI Jev System One via OpenRouter decisions endpoint (fork of jason-allen-oneal/openclaw-plugin-typesafe-ai)  
  <sub>0 stars · TypeScript · MIT · updated 2026-12-13</sub>
- **[eshwaradarapu/cross_doc_agentic_rag](https://github.com/eshwaradarapu/cross_doc_agentic_rag)** - No description provided.  
  <sub>0 stars · Python · updated 2026-10-25</sub>
- **[fabricio852/jevshift](https://github.com/fabricio852/jevshift)** - ⚡ Token Saver & Fast Decision Layer for OpenAI Codex — powered by Jev  
  <sub>0 stars · JavaScript · MIT · updated 2026-09-18</sub>
- **[fbadaro/hello-jev](https://github.com/fbadaro/hello-jev)** - Demo do JEV (TypeSafe AI): central de atendimento com guardrail, triagem e roteamento de LLM em uma única chamada, + apresentação animada  
  <sub>0 stars · HTML · updated 2026-10-01</sub>
- **[finrod21/jev-transaction-guard](https://github.com/finrod21/jev-transaction-guard)** - Autonomous settlement circuit breaker protecting ledgers against CVE/RCE balance bypasses, nocturnal draining, and prompt injection attacks using TypeSafe Jev.  
  <sub>0 stars · Python · updated 2026-09-20</sub>
- **[gbesse/jev-guardrails-fr-arena](https://github.com/gbesse/jev-guardrails-fr-arena)** - Compare règles, Jev et un serveur Shieldstral sur les mêmes cas français.  
  <sub>0 stars · JavaScript · MIT · updated 2026-11-12</sub>
- **[gbesse/jev-pii](https://github.com/gbesse/jev-pii)** - Inventory personal data with local checks first and optional column-level semantic classification.  
  <sub>0 stars · Python · MIT · updated 2026-11-12</sub>
- **[gbesse/strapi-plugin-jev-review](https://github.com/gbesse/strapi-plugin-jev-review)** - Strapi 5 editorial review and publish guard powered by TypeSafe Jev  
  <sub>0 stars · JavaScript · MIT · updated 2026-10-18</sub>
- **[geranitin/TYPESAFE_JEV](https://github.com/geranitin/TYPESAFE_JEV)** - No description provided.  
  <sub>0 stars · Python · MIT · updated 2026-09-19</sub>
- **[ghosthat-studio/keeping-an-npc-on-quest](https://github.com/ghosthat-studio/keeping-an-npc-on-quest)** - Companion code for Old Nain episode 002: keeping an LLM-run NPC on quest with staged facts and Jev, TypeSafe's System One model, checking every line. For educational use only.  
  <sub>0 stars · Python · Apache-2.0 · updated 2026-10-12</sub>
- **[hamr0/rwxlite](https://github.com/hamr0/rwxlite)** - Small local classifier that labels API operations r/w/x on the fly, in Jev-shaped JSON. Companion to rwxmap.  
  <sub>0 stars · Python · Apache-2.0 · updated 2026-11-23</sub>
- **[HiveScaleSystems/jev-guard](https://github.com/HiveScaleSystems/jev-guard)** - AI chat moderation for Minecraft (Paper/Folia) and Hytale servers, powered by TypeSafe's Jev model. Works with the TypeSafe API or Cloudflare AI Gateway.  
  <sub>0 stars · Java · MIT · updated 2026-10-01</sub>
- **[ikabeee/laya-client](https://github.com/ikabeee/laya-client)** - Self-hosted, Jev-compatible REST API for Laya System-1 decisions. FastAPI + OpenAPI + Scalar, Clean Architecture, Docker-ready.  
  <sub>0 stars · Python · MIT · updated 2026-11-01</sub>
- **[imbilawork/jev-demo](https://github.com/imbilawork/jev-demo)** - Demonstrator for Jev, the typed-decision model: dashboard, CLI and Cloudflare Worker proxy  
  <sub>0 stars · HTML · updated 2026-09-22</sub>
- **[indranildchandra/hybrid-intent-router](https://github.com/indranildchandra/hybrid-intent-router)** - Explainable intent routing: a four-tier cascade of regex, TF-IDF/CatBoost, System One decision models (Jev, Laya, CLM) and an LLM fallback, with calibrated probabilities and a replayable decision record at every exit. Runs locally on Ollama, GPU or CPU.  
  <sub>0 stars · Python · MIT · updated 2026-10-01</sub>
- **[jason-allen-oneal/openclaw-plugin-typesafe-ai](https://github.com/jason-allen-oneal/openclaw-plugin-typesafe-ai)** - TypeSafe AI (Jev System One) plugin for OpenClaw - sub-100ms group triage, tool safety guardrails, compaction curation, and model routing  
  <sub>0 stars · TypeScript · MIT · updated 2026-10-25</sub>
- **[jonathanhecl/jev-chat-agent](https://github.com/jonathanhecl/jev-chat-agent)** - Twitch bot that classifies messages in real time using Jev-Style-2B-Decision-v3 and logs the result.  
  <sub>0 stars · JavaScript · updated 2026-11-10</sub>
- **[juanlentino/jev-comment-analysis](https://github.com/juanlentino/jev-comment-analysis)** - Backs the WordPress AI plugin's Comment Moderation with TypeSafe Jev, through Connector for TypeSafe Jev  
  <sub>0 stars · PHP · GPL-2.0 · updated 2026-12-08</sub>
- **[JularDepick/Jev-Examiner](https://github.com/JularDepick/Jev-Examiner)** - An AI content moderation workflow powered by the [TypeSafe/Jev model](https://typesafe.ai).  
  <sub>0 stars · JavaScript · Apache-2.0 · updated 2026-09-20</sub>
- **[justinramos101/ask-jev](https://github.com/justinramos101/ask-jev)** - An agent skill for structured decisions with Jev: choose options, score candidates, check claims, and rank files.  
  <sub>0 stars · JavaScript · MIT · updated 2026-12-05</sub>
- **[JWE24-code/dsh-jev-loop](https://github.com/JWE24-code/dsh-jev-loop)** - Jev (TypeSafe System One) judgments at the DeepSeek Harness agent-loop gates. No UI dependency.  
  <sub>0 stars · TypeScript · MIT · updated 2026-12-17</sub>
- **[leandrosilva712/jev-use-cases](https://github.com/leandrosilva712/jev-use-cases)** - No description provided.  
  <sub>0 stars · Python · updated 2026-10-16</sub>
- **[mooshee/typesafe-jev-keys](https://github.com/mooshee/typesafe-jev-keys)** - Create and manage TypeSafe Jev API keys from your terminal.  
  <sub>0 stars · Python · MIT · updated 2026-09-22</sub>
- **[nemoshlag/jev-guard](https://github.com/nemoshlag/jev-guard)** - Local PII detection and guarding powered by jev  
  <sub>0 stars · Python · Apache-2.0 · updated 2026-12-18</sub>
- **[nshazly/jev-ai-system-one-tutorial](https://github.com/nshazly/jev-ai-system-one-tutorial)** - Hands-on Python tutorial for Jev-style System One decision models: typed choice, true/false and score answers with probabilities. Runs locally on Nimble via Ollama, with a side-by-side comparison against hosted Jev.  
  <sub>0 stars · Python · Apache-2.0 · updated 2026-12-06</sub>
- **[OGZamasu/JevBot](https://github.com/OGZamasu/JevBot)** - Open-source Jev-powered Discord spam moderation with an allowlisted dashboard  
  <sub>0 stars · TypeScript · MIT · updated 2026-10-08</sub>
- **[Olli0103/openclaw-typesafe-ai](https://github.com/Olli0103/openclaw-typesafe-ai)** - Optional typed TypeSafe AI Jev decisions for OpenClaw, with SecretRef credentials and strict API validation.  
  <sub>0 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[owen-alderson/outreach-desk](https://github.com/owen-alderson/outreach-desk)** - Self-hosted outreach desk: Claude writes the emails, Jev decides, you approve every send. FastAPI + HTMX, with an n8n node.  
  <sub>0 stars · Python · MIT · updated 2026-12-07</sub>
- **[Peter-A-P/access-to-information-redaction](https://github.com/Peter-A-P/access-to-information-redaction)** - Redaction proposals for access-to-information releases that read context like a reviewer: deterministic rules, then Jev, a calibrated decision model, on placeholders only, a person deciding every page with an append-only audit log, and leak and over-redaction rates with confidence intervals.  
  <sub>0 stars · Python · updated 2026-11-08</sub>
- **[randilt/jev-policies](https://github.com/randilt/jev-policies)** - PoC: an AI Gateway guardrail policy for WSO2 API Platform, backed by TypeSafe AI's Jev model  
  <sub>0 stars · Go · updated 2026-09-23</sub>
- **[Ranjith1717-CPU/Jev](https://github.com/Ranjith1717-CPU/Jev)** - GHDW Jev  
  <sub>0 stars · HTML · updated 2026-10-06</sub>
- **[rashedInt32/jev-gates](https://github.com/rashedInt32/jev-gates)** - Six calibrated gates for Claude Code, judged by TypeSafe Jev: rules, scope, intent, done, claims, and commit honesty. Each one escalates, none ever approves.  
  <sub>0 stars · JavaScript · MIT · updated 2026-10-06</sub>
- **[rdrgio/eslint-plugin-nestjs-pii](https://github.com/rdrgio/eslint-plugin-nestjs-pii)** - No description provided.  
  <sub>0 stars · TypeScript · updated 2026-09-23</sub>
- **[reulison/jev-exemplo-uso](https://github.com/reulison/jev-exemplo-uso)** - Aplicativo de linha de comando em Python que identifica o formato de um arquivo de texto e, se ele for compatível, solicita ao Jev uma avaliação de conteúdo potencialmente sensível.  
  <sub>0 stars · Python · updated 2026-10-10</sub>
- **[Romay777/laya-telegram-mod](https://github.com/Romay777/laya-telegram-mod)** - Self-hosted AI moderation bot for Telegram groups. Catches spam, ads and insults with the open Laya model running locally on CPU, or with the Jev API. Escalating mutes, appeals, admin menu. RU/EN.  
  <sub>0 stars · Python · Apache-2.0 · updated 2026-10-01</sub>

<sub>16 more in this category are tracked in [`data/registry.json`](data/registry.json).</sub>

### Infrastructure and tooling

- **[OpenByteInc/QuantDinger](https://github.com/OpenByteInc/QuantDinger)** - The most complete open-source, self-hosted Agentic Trading OS—AI research, Python strategies, factor discovery, backtesting, optimization, paper/live multi-asset execution, risk controls, monitoring, MCP, and multi-tenant SaaS in one auditable stack.  
  <sub>14609 stars · Python · Apache-2.0 · updated 2026-12-21</sub>
- **[kerpopule/hermes-jev-skills](https://github.com/kerpopule/hermes-jev-skills)** - Jev-powered model routing, memory, compaction, skill selection, computer and browser use for Hermes agents (also Claude Code and Codex)  
  <sub>1409 stars · Python · MIT · updated 2026-12-22</sub>
- **[wy-coliney/jev-browser-use](https://github.com/wy-coliney/jev-browser-use)** - 5–10x faster browser operations: Jev clicks, Codex thinks and verifies. Built at EZCollegeApp.  
  <sub>1103 stars · JavaScript · MIT · updated 2026-10-19</sub>
- **[jkudish/jev-mcp](https://github.com/jkudish/jev-mcp)** - Fast, cheap, typed judgments from TypeSafe's Jev model, as MCP tools.  
  <sub>608 stars · JavaScript · MIT · updated 2026-12-16</sub>
- **[notque/vexjoy-agent](https://github.com/notque/vexjoy-agent)** - VexJoy AI Agent with Jev Intelligent Routing - /do routes plain-English requests to the right specialist agent and gates the work with reviews, tests, and a learning loop.  
  <sub>457 stars · Python · MIT · updated 2026-12-22</sub>
- **[jkudish/jev-browser](https://github.com/jkudish/jev-browser)** - Browser use using Typesafe's Jev model  
  <sub>386 stars · JavaScript · MIT · updated 2026-12-16</sub>
- **[itsmostafa/system-one-connector](https://github.com/itsmostafa/system-one-connector)** - System One MCP connector to evaluate anything fast and cheap. Give your AI agent direct access to models like: Jev, D1, CLM and Laya  
  <sub>368 stars · Go · MIT · updated 2026-12-03</sub>
- **[itsmostafa/typesafe-mcp](https://github.com/itsmostafa/typesafe-mcp)** - System One MCP connector to evaluate anything fast and cheap. Give your AI agent direct access to models like: Jev, D1, CLM and Laya  
  <sub>368 stars · Go · MIT · updated 2026-12-03</sub>
- **[FerryCorleone/crush-monitor](https://github.com/FerryCorleone/crush-monitor)** - Crush 好感监控器：用 Jev 分析微信聊天的情绪、意图和回复表现。本机部署，使用自己的 API Key。  
  <sub>339 stars · TypeScript · MIT · updated 2026-11-02</sub>
- **[ekzhang/openjev-sglang](https://github.com/ekzhang/openjev-sglang)** - Jev-compatible API endpoint based on open models (prefill-only)  
  <sub>334 stars · Python · updated 2026-10-01</sub>
- **[flaviomartil/herdr-jev](https://github.com/flaviomartil/herdr-jev)** - Jev-driven multi-model triage and Triad orchestration plugin for Herdr and AI-Harness  
  <sub>287 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[0xNatoshi/jev-codex-router](https://github.com/0xNatoshi/jev-codex-router)** - Per-turn model & reasoning routing for Codex, driven by Jev (TypeSafe System One): picks the model, thinking depth and speed mode for every turn.  
  <sub>275 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[socai-io/jev-social](https://github.com/socai-io/jev-social)** - Open-source, local-first social media research agent for Instagram, TikTok, and LinkedIn. Jev routes read-only steps; socai CLI captures cited browser evidence.  
  <sub>249 stars · JavaScript · MIT · updated 2026-12-01</sub>
- **[agent-labs-dev/fastbrowse](https://github.com/agent-labs-dev/fastbrowse)** - A fast browser agent: Jev picks each action from what is on the page, an LLM reads and plans, and every claim in an answer cites a quote from the page.  
  <sub>239 stars · Rust · MIT · updated 2026-12-22</sub>
- **[asukaminato0721/telegram-summary-bot](https://github.com/asukaminato0721/telegram-summary-bot)** - Summarize group chat with AI, LLM && query group chat, FREE to deploy your own, support img, link meta info, reply to, auto fold result, jev block ads, 支持中文检索.  
  <sub>209 stars · TypeScript · Apache-2.0 · updated 2026-12-21</sub>
- **[dbreunig/building-with-jev-skill](https://github.com/dbreunig/building-with-jev-skill)** - A skill for writing and improving programs that call Jev, TypeSafe's System One model  
  <sub>171 stars · updated 2026-10-29</sub>
- **[kyegomez/open-jev](https://github.com/kyegomez/open-jev)** - an open-source, from-first-principles reconstruction of the ideas behind TypeSafe AI's Jev, written in pytorch  
  <sub>168 stars · Python · Apache-2.0 · updated 2026-09-21</sub>
- **[keltokhy/jgrep](https://github.com/keltokhy/jgrep)** - grep, but the pattern is a description. Filters lines by meaning with TypeSafe's Jev decision model: ~200 ms and a thousandth of a cent per line.  
  <sub>142 stars · Python · MIT · updated 2026-12-22</sub>
- **[Ying-Kai-Liao/jev-browser](https://github.com/Ying-Kai-Liao/jev-browser)** - Browser automation where an LLM plans and Jev (Typesafe System One) decides. Library, CLI and MCP server.  
  <sub>139 stars · JavaScript · MIT · updated 2026-11-30</sub>
- **[peterfriese/jev-foundation-models](https://github.com/peterfriese/jev-foundation-models)** - A lightweight, native Swift 6 bridge integrating TypeSafe AI's Jev System One decision model into Apple's Foundation Models framework.  
  <sub>136 stars · Swift · Apache-2.0 · updated 2026-11-29</sub>
- **[peterfriese/system-one-foundation-models](https://github.com/peterfriese/system-one-foundation-models)** - A lightweight, native Swift 6 bridge integrating TypeSafe AI's Jev System One decision model into Apple's Foundation Models framework.  
  <sub>136 stars · Swift · Apache-2.0 · updated 2026-11-29</sub>
- **[w3cj/jev-chat](https://github.com/w3cj/jev-chat)** - A tool calling chat bot built with Jev and no LLM.  
  <sub>128 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[devagrawal09/stanley-code](https://github.com/devagrawal09/stanley-code)** - Bounded TypeSafe Jev workflows for coding agents.  
  <sub>120 stars · TypeScript · MIT · updated 2026-11-17</sub>
- **[nassim-arifette/jevgrep](https://github.com/nassim-arifette/jevgrep)** - Jev-powered semantic code search for coding agents — find behavior across repositories via CLI or MCP, with exact source excerpts and line numbers.  
  <sub>119 stars · TypeScript · MIT · updated 2026-11-24</sub>
- **[1Panel-dev/laya-server](https://github.com/1Panel-dev/laya-server)** - A self-hosted API and web interface for Laya’s structured decision models, compatible with the TypeSafe Jev API format.  
  <sub>113 stars · Python · Apache-2.0 · updated 2026-10-10</sub>
- **[AkashPriyadarshii/jev-seo](https://github.com/AkashPriyadarshii/jev-seo)** - Free Rust SEO and GEO toolkit powered by TypeSafe Jev: 58-rule audits, site crawls, AI citation checks, rank drift, CI gates, 15-tool MCP. Zero cost.  
  <sub>110 stars · Rust · MIT · updated 2026-11-27</sub>
- **[pithings/advocaat](https://github.com/pithings/advocaat)** - A small, type-safe client for asking AI questions about your data, powered by TypeSafe Jev.  
  <sub>109 stars · TypeScript · MIT · updated 2026-12-07</sub>
- **[alexei-led/claude-router](https://github.com/alexei-led/claude-router)** - Claude Code plugin that picks the model and effort for each turn (micro, low, medium, or high tier), advised by Jev, Clef, OpenAI, or a local Ollama classifier.  
  <sub>98 stars · JavaScript · MIT · updated 2026-12-22</sub>
- **[theNetworkChuck/jev-guide](https://github.com/theNetworkChuck/jev-guide)** - Companion guide for the NetworkChuck video 'You need to learn Jev RIGHT NOW': try Jev in the Playground, call the API, let your coding agent use it, build a model router. Tested on jev-1.14.0.  
  <sub>97 stars · MIT · updated 2026-10-27</sub>
- **[PerryLink/jevcore](https://github.com/PerryLink/jevcore)** - TypeSafe Jev for DeepSeek Harness, the Model Context Protocol, and plain Node: typed judgments instead of prose, offline by default.  
  <sub>93 stars · TypeScript · Apache-2.0 · updated 2026-12-20</sub>
- **[shitianfang/jev-use](https://github.com/shitianfang/jev-use)** - Claude Code / Codex / pi plugin that hands agent steps needing no text output to Jev (TypeSafe's judgment model) — measured p50 ~230 ms and ~$0.02 per 1,000 judgments, with typed escalation back to the LLM  
  <sub>91 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[sharziki/semdecide](https://github.com/sharziki/semdecide)** - Typed semantic decisions for Unix pipelines and CI, powered by TypeSafe AI Jev.  
  <sub>89 stars · Python · MIT · updated 2026-11-07</sub>
- **[Oqura-ai/optim-jev](https://github.com/Oqura-ai/optim-jev)** - Jev based decision tools for claude code and codex  
  <sub>88 stars · Python · MIT · updated 2026-10-26</sub>
- **[IAmUnbounded/save-token-jev-clean](https://github.com/IAmUnbounded/save-token-jev-clean)** - No description provided.  
  <sub>83 stars · TypeScript · MIT · updated 2026-10-02</sub>
- **[bnsd55/jevmlx](https://github.com/bnsd55/jevmlx)** - Jev-style parallel constrained decisions for any MLX model on Apple Silicon. Typed, schema-valid JSON in one forward pass.  
  <sub>79 stars · Python · MIT · updated 2026-10-20</sub>
- **[iamaamir/system-one](https://github.com/iamaamir/system-one)** - Provider-neutral System One runtime for TypeScript and Pi  
  <sub>78 stars · TypeScript · updated 2026-12-11</sub>
- **[Protocol-Lattice/GoEventBus](https://github.com/Protocol-Lattice/GoEventBus)** - GoEventBus — high-performance event bus with a decision layer.  
  <sub>76 stars · Go · MIT · updated 2026-10-05</sub>
- **[mizchi/jev-playground](https://github.com/mizchi/jev-playground)** - No description provided.  
  <sub>75 stars · TypeScript · updated 2026-12-01</sub>
- **[TheoOliveira/pi-jev](https://github.com/TheoOliveira/pi-jev)** - Semantic tool routing and typed System One decisions for the Pi coding agent using TypeSafe Jev  
  <sub>75 stars · TypeScript · MIT · updated 2026-11-17</sub>
- **[andududu/jeview](https://github.com/andududu/jeview)** - An unofficial local visualizer for Jev (TypeSafe): a live view of every call your code makes. Not affiliated with TypeSafe AI.  
  <sub>69 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[burnigtm/jev-mcp](https://github.com/burnigtm/jev-mcp)** - MCP server that puts TypeSafe Jev on the coding loop in Cursor, Codex, and any MCP client  
  <sub>69 stars · TypeScript · MIT · updated 2026-10-24</sub>
- **[mars-tw/jev-trading-command-center](https://github.com/mars-tw/jev-trading-command-center)** - Open-source paper-trading research app integrating TypeSafe Jev, animated 3D model pets, and a safe offline demo.  
  <sub>68 stars · Python · MIT · updated 2026-11-03</sub>
- **[r-ms/mini-jev](https://github.com/r-ms/mini-jev)** - mini-Jev: what a Jev-style typed-decision interface looks like on a frozen Qwen3-4B — read the option letter's logits instead of generating JSON. Preregistered experiment, results, teaching bench.  
  <sub>67 stars · Python · MIT · updated 2026-09-18</sub>
- **[FrancoisChastel/jev-code](https://github.com/FrancoisChastel/jev-code)** - Jev, TypeSafe's System One classifier, as a tool inside Claude Code, Codex, Pi, and OpenCode: typed classify, check, score, rank, and ask, plus one-command setup.  
  <sub>64 stars · TypeScript · MIT · updated 2026-12-19</sub>
- **[kyu1204/jgrep](https://github.com/kyu1204/jgrep)** - grep for what code does, not what it's called. Semantic code search powered by TypeSafe Jev.  
  <sub>64 stars · TypeScript · MIT · updated 2026-10-15</sub>
- **[yusukebe/hono-jev-router](https://github.com/yusukebe/hono-jev-router)** - Route HTTP requests by meaning. A semantic router for Hono powered by Jev.  
  <sub>54 stars · TypeScript · MIT · updated 2026-11-12</sub>
- **[kieranklaassen/truffler](https://github.com/kieranklaassen/truffler)** - Sniff out the right record: Jev-powered search for Rails with index-time labels, query understanding, and streamed reranking on top of your own keyword and embedding search  
  <sub>53 stars · Ruby · MIT · updated 2026-10-02</sub>
- **[tacticocc/Jevbridge](https://github.com/tacticocc/Jevbridge)** - ACP and MCP adapter that bridges TypeSafe Jev with any LLM — computer use and typed decisions alongside Codex, Claude, Grok, and OpenCode.  
  <sub>53 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[tacticodotai/Jevbridge](https://github.com/tacticodotai/Jevbridge)** - ACP and MCP adapter that bridges TypeSafe Jev with any LLM — computer use and typed decisions alongside Codex, Claude, Grok, and OpenCode.  
  <sub>53 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[nico-martin/open-jev](https://github.com/nico-martin/open-jev)** - open-jev is a browser-focused TypeScript library for typed decisions: one piece of text (the state) plus any number of typed questions go in, and one forward pass returns a calibrated probability distribution per question. Nothing is generated, so an answer is always one of the options you provided.  
  <sub>50 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[shaharia-lab/jev-cli](https://github.com/shaharia-lab/jev-cli)** - Command-line tool for TypeSafe AI's Jev model. Ask yes/no, multiple-choice and rubric questions about any text and get calibrated probabilities back. Answers become exit codes for shells and CI, JSON for scripts, and MCP tools for AI agents.  
  <sub>50 stars · Rust · Apache-2.0 · updated 2026-12-12</sub>
- **[zhengxuyu/litjev](https://github.com/zhengxuyu/litjev)** - Turn any off-the-shelf LLM into a Jev -like decision layer  
  <sub>48 stars · Python · Apache-2.0 · updated 2026-10-01</sub>
- **[BorisLeMeec/jev](https://github.com/BorisLeMeec/jev)** - A claude code plugin for jev  
  <sub>45 stars · Go · MIT · updated 2026-09-18</sub>
- **[davila7/jev-explained](https://github.com/davila7/jev-explained)** - Jev Explained  
  <sub>44 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[xiongQvQ/-b2b-lead-hunter-skill](https://github.com/xiongQvQ/-b2b-lead-hunter-skill)** - AI Agent Skill for B2B lead research, decision-maker discovery, customs checks, outreach drafting & controlled sending. Works with Claude Code, Cursor, Cline & Hermes.外贸客户挖掘 AI 技能包：找海外买家、挖决策人、查海关信号、写开发信、受控发送。支持 Claude Code / Cursor / Cline / Hermes 四平台。  
  <sub>44 stars · Python · updated 2026-11-05</sub>
- **[AkashPriyadarshii/jev-superpowers](https://github.com/AkashPriyadarshii/jev-superpowers)** - Systematic software development framework for AI coding agents upgraded with TypeSafe Jev System One typed decisions  
  <sub>40 stars · HTML · MIT · updated 2026-10-08</sub>
- **[Alurith/jeff](https://github.com/Alurith/jeff)** - Catch code issues before they catch you.  
  <sub>38 stars · Go · Apache-2.0 · updated 2026-09-20</sub>
- **[awesamarth/jevdrive](https://github.com/awesamarth/jevdrive)** - Cheap, fast computer use for any AI agent, powered by TypeSafe Jev and built on Cua Driver  
  <sub>38 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[mizchi/jev-test-filter](https://github.com/mizchi/jev-test-filter)** - Score every test against a git diff with Jev, and emit the filter arguments vitest, node:test, Playwright, cargo test and go test already understand  
  <sub>38 stars · TypeScript · MIT · updated 2026-11-20</sub>
- **[PanAchy/jevvy](https://github.com/PanAchy/jevvy)** - Jev-powered plugins for coding agents  
  <sub>35 stars · TypeScript · MIT · updated 2026-12-17</sub>
- **[statelyai/jevspresso](https://github.com/statelyai/jevspresso)** - Jev + espresso machine + state machine (XState)  
  <sub>35 stars · TypeScript · updated 2026-10-23</sub>
- **[win4r/jev-skill-suggester](https://github.com/win4r/jev-skill-suggester)** - 用 TypeSafe Jev 推荐已安装 Skill / Bounded installed-skill recommendations with TypeSafe Jev. Python CLI, Codex skill, bilingual docs and live examples.  
  <sub>35 stars · Python · MIT · updated 2026-11-26</sub>
- **[keltokhy/jsort](https://github.com/keltokhy/jsort)** - sort by meaning: order lines along a plain-English dimension, from pairwise comparisons judged by TypeSafe's Jev model  
  <sub>31 stars · Python · MIT · updated 2026-12-22</sub>
- **[AgriciDaniel/gatekeeper](https://github.com/AgriciDaniel/gatekeeper)** - Routes each request to the right AI agent or skill before your AI picks one. Your rules decide what code can; Jev (TypeSafe) makes the typed call. Installs as Claude Code hooks.  
  <sub>30 stars · Python · MIT · updated 2026-09-23</sub>
- **[madxmike/gallant](https://github.com/madxmike/gallant)** - Gallant is a customizable linter built to utilize Decision Models (i.e. Jev, Clef, and other system one models) to lint your code, documents, and any other text-based files.  
  <sub>28 stars · Go · MIT · updated 2026-12-01</sub>
- **[Brainwires/jevwire](https://github.com/Brainwires/jevwire)** - Jev decision layer for agents: MCP server, embeddable DecisionModel library, and an escalate-only Claude Code plugin (TypeSafe AI's Jev)  
  <sub>27 stars · TypeScript · MIT · updated 2026-12-04</sub>
- **[bgivenb/flick-computer-use](https://github.com/bgivenb/flick-computer-use)** - Fast browser and macOS computer use for MCP agents. Local execution, TypeSafe Jev decisions, verified outcomes.  
  <sub>26 stars · TypeScript · MIT · updated 2026-09-27</sub>
- **[blakestone-x/jev-mcp](https://github.com/blakestone-x/jev-mcp)** - MCP server for TypeSafe Jev: typed classify, score, check, match and screen for any agent, with confidence on every answer  
  <sub>25 stars · Python · MIT · updated 2026-12-21</sub>
- **[Enntity/sparkscore](https://github.com/Enntity/sparkscore)** - Local typed decisions on DGX Spark with Glitter (D3-Ultra 27B for text/images, Nemotron 3.5 Decision 8B for text)  
  <sub>25 stars · Python · Apache-2.0 · updated 2026-12-16</sub>
- **[jiawei686/jev-ultrafast-mcp](https://github.com/jiawei686/jev-ultrafast-mcp)** - Hand a whole browser task off in one call: a decision model drives the page server-side, so a flow costs one call, not a turn per click. Ref-based element tables, code-checked assertions, zero-model macro replay, over the Chrome DevTools Protocol.  
  <sub>25 stars · Python · MIT · updated 2026-09-23</sub>
- **[Protocol-Lattice/harness-router](https://github.com/Protocol-Lattice/harness-router)** - A decision layer embedded into the harness tool-selection loop  
  <sub>25 stars · Python · MIT · updated 2026-09-30</sub>
- **[DECRUX9812/typesafe-skill-router](https://github.com/DECRUX9812/typesafe-skill-router)** - TypeSafe (Jev) skill routing for Hermes Agent: names the one skill worth loading, before the model call. Opt-in, stdlib only, ~$0.001 per routed turn.  
  <sub>24 stars · Python · MIT · updated 2026-12-22</sub>
- **[shimo4228/jev-skill-router](https://github.com/shimo4228/jev-skill-router)** - Reference implementation for Jev builders: a Claude Code hook that asks TypeSafe's Jev which installed skill fits each prompt and logs the answer. Run for a week and then removed; the README keeps the parts that carry over and the measurement.  
  <sub>24 stars · Python · MIT · updated 2026-10-10</sub>
- **[tumf/jev-cli](https://github.com/tumf/jev-cli)** - Small dependency-free CLI for TypeSafe Jev  
  <sub>23 stars · Python · MIT · updated 2026-11-25</sub>
- **[wangdada8208/codex-cua-jev](https://github.com/wangdada8208/codex-cua-jev)** - Bridge Codex native macOS Computer Use runtime to any AI agent without login, guided by TypeSafe Jev model  
  <sub>23 stars · JavaScript · MIT · updated 2026-11-29</sub>
- **[trungdq88/jev-tetris](https://github.com/trungdq88/jev-tetris)** - Jev play Tetris in real-time against other AI models  
  <sub>22 stars · JavaScript · updated 2026-10-07</sub>
- **[WXK-AI/jev-opus](https://github.com/WXK-AI/jev-opus)** - Claude Opus 5.5 with the effort level re-decided every step by the TypeSafe Jev reflex — without breaking the prompt cache. CLI + Claude Code plugin.  
  <sub>22 stars · TypeScript · MIT · updated 2026-12-15</sub>
- **[dirien/jev-router](https://github.com/dirien/jev-router)** - Pass-through model router for Claude Code and Codex CLI that picks a model tier per human turn with Jev, TypeSafe AI's decision model  
  <sub>20 stars · JavaScript · Apache-2.0 · updated 2026-10-29</sub>
- **[wd041216-bit/zero-api-key-web-search](https://github.com/wd041216-bit/zero-api-key-web-search)** - Jev-powered search infrastructure for AI agents: zero API keys, MCP-ready, LLM-context aware, with local neural evidence verification.  
  <sub>20 stars · Python · MIT · updated 2026-09-21</sub>
- **[Friedjof/jev-mobile](https://github.com/Friedjof/jev-mobile)** - Fast structured Android control loops with TypeSafe Jev and Mobile MCP  
  <sub>19 stars · Python · MIT · updated 2026-09-18</sub>
- **[gnipbao/jev-remix-cutter](https://github.com/gnipbao/jev-remix-cutter)** - Agent Skill and Python CLI for local video remixing, Jev judgments, and originality reports.  
  <sub>19 stars · Python · MIT · updated 2026-10-11</sub>
- **[mejiasd3v/pi-jev-router](https://github.com/mejiasd3v/pi-jev-router)** - Automatic model routing for Pi using TypeSafe's Jev through Vercel AI Gateway  
  <sub>19 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[gnipbao/jev-highlight-cutter](https://github.com/gnipbao/jev-highlight-cutter)** - 按个人偏好与目标时长剪辑长视频高光：Jev 评分、可追溯选片、本地 FFmpeg 粗剪。AI agent skill with evidence-based highlight selection.  
  <sub>18 stars · Python · MIT · updated 2026-10-06</sub>
- **[Larkspur-Wang/Jev_steer_or_queue](https://github.com/Larkspur-Wang/Jev_steer_or_queue)** - Let TypeSafe Jev decide whether a message you send mid-turn should steer, queue, or interrupt your coding agent. Claude Code plugin; Codex CLI in testing.  
  <sub>18 stars · Python · MIT · updated 2026-09-24</sub>
- **[vynnlee/jev-mail](https://github.com/vynnlee/jev-mail)** - Autonomous 24/7 Zero-Inbox triage for Gmail powered by TypeSafe Jev System One  
  <sub>18 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[Ice-Hazymoon/jevlint](https://github.com/Ice-Hazymoon/jevlint)** - Semantic lint rules for the code-review questions a deterministic linter can't express  
  <sub>17 stars · TypeScript · MIT · updated 2026-11-12</sub>
- **[prismhq/jev-router](https://github.com/prismhq/jev-router)** - Open-source LLM router that uses TypeSafe's Jev to pick a model, on top of LiteLLM  
  <sub>17 stars · Python · MIT · updated 2026-09-17</sub>
- **[da-vinci-noob/pi-jev-model-router](https://github.com/da-vinci-noob/pi-jev-model-router)** - Route pi prompts to task-appropriate model tiers with TypeSafe Jev typed judgments. Budget-aware, with automatic fallback.  
  <sub>16 stars · TypeScript · MIT · updated 2026-11-29</sub>
- **[forvela/jev-agent-browser](https://github.com/forvela/jev-agent-browser)** - Fast, bounded browser agents powered by Jev and agent-browser — typed actions, research, classification, and safe orchestration.  
  <sub>16 stars · JavaScript · MIT · updated 2026-10-03</sub>
- **[TheAdaply/jev-apply](https://github.com/TheAdaply/jev-apply)** - Fill job applications from your saved answers, without inventing personal details.  
  <sub>16 stars · JavaScript · MIT · updated 2026-11-01</sub>
- **[utk2103/jev-studio](https://github.com/utk2103/jev-studio)** - if you're experimenting with jev it will be easier from here  
  <sub>16 stars · Python · MIT · updated 2026-11-15</sub>
- **[emirbartu/jev-for-all](https://github.com/emirbartu/jev-for-all)** - Jev for every agentic development workflow — the System One decision model wired into whatever harness an agent codes in: OpenCode today, Claude Code and Hermes adapters next.  
  <sub>15 stars · TypeScript · MIT · updated 2026-10-08</sub>
- **[huntedman/JevLint](https://github.com/huntedman/JevLint)** - Configurable semantic linting powered by Jev, with file-level NOUL judgments and a magic-strings plugin.  
  <sub>15 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[iamtoomas/JevLint](https://github.com/iamtoomas/JevLint)** - Configurable semantic linting powered by Jev, with file-level NOUL judgments and a magic-strings plugin.  
  <sub>15 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[justinhe16/trade-jev](https://github.com/justinhe16/trade-jev)** - Backtest Jev (TypeSafe) as a BUY/SELL/HOLD trader on NQ L10 order-book data  
  <sub>15 stars · Python · MIT · updated 2026-12-21</sub>
- **[kylemclaren/jevql](https://github.com/kylemclaren/jevql)** - Semantic SQL for Postgres, powered by Jev  
  <sub>15 stars · Go · MIT · updated 2026-09-19</sub>
- **[moritzkremb/jev-sales-copilot](https://github.com/moritzkremb/jev-sales-copilot)** - Live sales-call copilot on TypeSafe Jev: per-utterance closing probability, signals and next-best-move; syncs to a real recorded call; tailored phrasing via Claude Haiku 4.5, verified by Jev  
  <sub>15 stars · Python · updated 2026-09-23</sub>
- **[sedum-dev/sedum](https://github.com/sedum-dev/sedum)** - Plain-English browser e2e tests cheap enough to run on every PR. Built on Jev and Playwright, open source, bring your own key.  
  <sub>15 stars · TypeScript · MIT · updated 2026-12-02</sub>
- **[sunil-sadasivan/jevernetes](https://github.com/sunil-sadasivan/jevernetes)** - Live Kubernetes log analysis, contextual investigation, and agent handoff powered by Jev.  
  <sub>15 stars · Go · MIT · updated 2026-12-06</sub>
- **[Eniip/jev-game-tools](https://github.com/Eniip/jev-game-tools)** - No description provided.  
  <sub>14 stars · Python · updated 2026-09-19</sub>
- **[integrate-your-mind/jev-codex-plugin](https://github.com/integrate-your-mind/jev-codex-plugin)** - Jev Workflows for Codex and Claude Code: open-source decision consultation, failure diagnosis, and evidence-based completion review  
  <sub>14 stars · JavaScript · MIT · updated 2026-11-08</sub>
- **[leonaaardob/fast-dev-compaction](https://github.com/leonaaardob/fast-dev-compaction)** - Codex plugin: verbatim Jev-guided context restoration around session compaction. Port of tamaratran/fast-jev-compaction to Codex lifecycle hooks.  
  <sub>14 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[NomenAK/jev-tools](https://github.com/NomenAK/jev-tools)** - Six evidence-oriented tools for pi and omp coding agents, compatible with the Jev API format.  
  <sub>14 stars · TypeScript · MIT · updated 2026-10-07</sub>
- **[bgrablin/hermes-switchyard](https://github.com/bgrablin/hermes-switchyard)** - Hermes Agent plugin providing explicit Jev decision tools, predictive field projection, staged large-catalog skill routing, and cache-locked compaction — with local receipts.  
  <sub>13 stars · Python · MIT · updated 2026-12-16</sub>
- **[cmungall/jevotron](https://github.com/cmungall/jevotron)** - CLI-first field-level anomaly detection for structured files and text, powered by Jev  
  <sub>13 stars · Python · BSD-3-Clause · updated 2026-10-11</sub>
- **[jacks3tr/Jev-Desktop](https://github.com/jacks3tr/Jev-Desktop)** - Jev Desktop lets AI agents use Windows applications through MCP or the command line. Hand off a task and let Jev observe windows, choose controls, type supplied text, and navigate locally. Your agent gets the result or a request for help instead of handling every click.  
  <sub>13 stars · Python · MIT · updated 2026-12-09</sub>
- **[nozomi-koborinai/jev-spec](https://github.com/nozomi-koborinai/jev-spec)** - ⚡ Catch spec drift on every commit: check your code against your Markdown specs with TypeSafe AI's Jev model.  
  <sub>13 stars · TypeScript · MIT · updated 2026-09-29</sub>
- **[rajdhakad9826/jev-router](https://github.com/rajdhakad9826/jev-router)** - LLM router that picks the cheapest model capable of handling a query, using TypeSafe's Jev for fast classification instead of an LLM call.  
  <sub>13 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[redwolf2019/laya-rs](https://github.com/redwolf2019/laya-rs)** - Pure Rust runtime + HTTP server for Laya System-1 models，Linux / CPU-first / multilingual / ONNX Runtime  
  <sub>13 stars · Rust · MIT · updated 2026-10-12</sub>
- **[romiluz13/jevmory](https://github.com/romiluz13/jevmory)** - Coding-agent memory where every fact is a verbatim quote graded by TypeSafe Jev's calibrated confidence. Local-first, SQLite receipts, zero dependencies.  
  <sub>13 stars · Python · MIT · updated 2026-10-06</sub>
- **[southpolesteve/probably](https://github.com/southpolesteve/probably)** - A small programming language for LLM workflows, powered by Jev.  
  <sub>13 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[win4r/pi-jev-router](https://github.com/win4r/pi-jev-router)** - Task-boundary model routing for Pi Coding Agent, powered by TypeSafe Jev. Conservative policies, exact caching, and observable failover.  
  <sub>13 stars · TypeScript · MIT · updated 2026-11-26</sub>
- **[alexei-led/pi-model-router](https://github.com/alexei-led/pi-model-router)** - Independent Pi extension for four-tier model routing with optional privacy-gated Jev advice, deterministic baselines, budget controls, and safe fallbacks.  
  <sub>12 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[matthewp/flue-jev-demo](https://github.com/matthewp/flue-jev-demo)** - Flue agent routing with TypeSafe Jev through Cloudflare AI Gateway  
  <sub>12 stars · TypeScript · updated 2026-09-18</sub>
- **[anyfilter/anyfilter](https://github.com/anyfilter/anyfilter)** - Hide anything you don't want to see on any site. X for now, more to come.  
  <sub>11 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[okooo5km/jev](https://github.com/okooo5km/jev)** - Typed decisions from the shell: an unofficial stdlib-Python CLI and Agent Skill for TypeSafe's Jev model, via the TypeSafe API (default) or OpenRouter. Yes/no, choice and ordinal scores with calibrated probabilities, semantic grep and batch mode.  
  <sub>11 stars · Python · Apache-2.0 · updated 2026-09-19</sub>
- **[SoyJorgePilo/jev-demo](https://github.com/SoyJorgePilo/jev-demo)** - jev-demo: Jev decide, el LLM razona. Tres demos para alumnos  
  <sub>11 stars · TypeScript · updated 2026-10-14</sub>
- **[win4r/jev-security-scan](https://github.com/win4r/jev-security-scan)** - 使用 TypeSafe Jev 审查 Skill 与 MCP 可疑行为 | Review Agent Skills and MCP code with Jev, static evidence, and explicit coverage gaps  
  <sub>11 stars · Python · MIT · updated 2026-11-26</sub>
- **[47vigen/catherd](https://github.com/47vigen/catherd)** - Herds coding agents: autopilot builds from your own Claude Code session — Claude plans and verifies, Codex and opencode write the code, Jev picks the model.  
  <sub>10 stars · TypeScript · MIT · updated 2026-12-05</sub>
- **[arcships/android-use](https://github.com/arcships/android-use)** - Android control for Dim Agent and local MCP clients, with a live screen, native UI automation, and optional Jev decisions.  
  <sub>10 stars · Python · MIT · updated 2026-11-10</sub>
- **[bobuk/pi-jewter](https://github.com/bobuk/pi-jewter)** - Role- and tier-aware model routing for the Pi coding agent, powered by Jev.  
  <sub>10 stars · TypeScript · MIT · updated 2026-11-24</sub>
- **[cristianoliveira/jeq](https://github.com/cristianoliveira/jeq)** - What happens when jev meets jq? Intelligence you can pipe for quick experimentation and scripts  
  <sub>10 stars · Go · MIT · updated 2026-09-27</sub>
- **[felipenunes07/playbook-sales-copilot](https://github.com/felipenunes07/playbook-sales-copilot)** - Copiloto de vendas ao vivo com o Jev (TypeSafe): probabilidade de fechamento, sinais e próxima jogada — em português  
  <sub>10 stars · Python · updated 2026-10-28</sub>
- **[GeekLinkDev/jev-subtitle-translator](https://github.com/GeekLinkDev/jev-subtitle-translator)** - Translate SRT subtitles with structured LLM output and check every translation with Jev.  
  <sub>10 stars · Python · GPL-3.0 · updated 2026-10-31</sub>
- **[himomohi/aside-jev](https://github.com/himomohi/aside-jev)** - Aside agents decide with TypeSafe Jev (System One: Choice/Score/Noul). Not a Cua binding — Jev is the model, Aside is the browser runtime.  
  <sub>10 stars · Python · MIT · updated 2026-09-21</sub>
- **[jackbarunz/jev-tool-router](https://github.com/jackbarunz/jev-tool-router)** - Jev-powered MCP tool routing for Codex  
  <sub>10 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[KorenKrita/cliproxy-embeddings-rerank-forward](https://github.com/KorenKrita/cliproxy-embeddings-rerank-forward)** - Native CLIProxyAPI plugin that forwards OpenAI-compatible /v1/embeddings requests to an upstream provider  
  <sub>10 stars · Go · MIT · updated 2026-12-10</sub>
- **[legostin/jev-mcp](https://github.com/legostin/jev-mcp)** - MCP server that lets Claude Code, Codex & AI agents drive a real Chrome browser with JEV (TypeSafe System One): ~100 ms typed decisions, calibrated confidence, human-in-the-loop questions, safety gates and a debug trace.  
  <sub>10 stars · TypeScript · MIT · updated 2026-10-30</sub>
- **[reachjalil/jev-tree](https://github.com/reachjalil/jev-tree)** - Recursive Jev choice over a taxonomy. Select from more than 255 options without breaking TypeSafe Jev's choice cap.  
  <sub>10 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[romanmeclazcke/codex-sift](https://github.com/romanmeclazcke/codex-sift)** - Model routing for OpenAI Codex CLI. Choose a model per task to manage token, credit, and quota usage.  
  <sub>10 stars · TypeScript · MIT · updated 2026-12-03</sub>
- **[schainks/system_one_client](https://github.com/schainks/system_one_client)** - Elixir client for System One decision models: TypeSafe Jev, Cloudflare Clef, OpenRouter, self-hosted (CLM). Full probability distributions, behaviour + stub, retries, telemetry.  
  <sub>10 stars · Elixir · Apache-2.0 · updated 2026-12-21</sub>
- **[spoonnotfound/soupbase](https://github.com/spoonnotfound/soupbase)** - Jev x 海龟汤  
  <sub>10 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[stas4000/claude-subagent-router](https://github.com/stas4000/claude-subagent-router)** - Claude Code sub-agents: an Opus 5.5 lead, Sonnet 5.5 or Opus 5.5 builders picked per sub-task by a Jev classifier, and a guard so Sonnet never runs at max effort.  
  <sub>10 stars · Python · MIT · updated 2026-09-29</sub>
- **[sufianetaouil/every](https://github.com/sufianetaouil/every)** - Ask a yes/no question of every function in a codebase. Ranked answers in seconds, for cents. Grep whose pattern is a question, powered by TypeSafe Jev.  
  <sub>10 stars · Python · MIT · updated 2026-09-17</sub>
- **[sumleo/prompt2jev](https://github.com/sumleo/prompt2jev)** - Agent skill and CLI that turn natural language, an LLM prompt, or the code that runs one into a TypeSafe Jev decision: typed state, Choice/Score/Noul questions, and a runnable script  
  <sub>10 stars · Python · MIT · updated 2026-09-21</sub>
- **[tic-top/llm2jev](https://github.com/tic-top/llm2jev)** - Any chat model, any engine (SGLang, vLLM, transformers) as a Jev-compatible probability decision service: one prefill, one label token  
  <sub>10 stars · Python · MIT · updated 2026-09-24</sub>
- **[adarshmishra07/jcm-router](https://github.com/adarshmishra07/jcm-router)** - Local proxy that picks the Claude model and effort per message using TypeSafe Jev. Routes subagents, leaves your cached main chat alone.  
  <sub>9 stars · TypeScript · MIT · updated 2026-09-17</sub>
- **[ansidium/jev-codex-bridge](https://github.com/ansidium/jev-codex-bridge)** - Jev model and reasoning-effort routing for Codex Desktop and CLI  
  <sub>9 stars · JavaScript · MIT · updated 2026-10-31</sub>
- **[fatelei/jev-compact](https://github.com/fatelei/jev-compact)** - Jev-scored context compaction for OpenAI Codex CLI — scores every tool call before compaction and restores critical tool outputs verbatim after it  
  <sub>9 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[kaustav1996/reflex](https://github.com/kaustav1996/reflex)** - A coding agent and personal assistant with System One reflexes (TypeSafe Jev) on top of the Pi coding agent  
  <sub>9 stars · TypeScript · MIT · updated 2026-10-27</sub>
- **[kraayenjon/jev-linkedin-saved-classifier](https://github.com/kraayenjon/jev-linkedin-saved-classifier)** - Read your LinkedIn saved posts into a filterable board, classified by Jev.  
  <sub>9 stars · Python · MIT · updated 2026-09-30</sub>
- **[mithril-lang/typed-decisions](https://github.com/mithril-lang/typed-decisions)** - Jev-shaped typed-decision model (state + Choice/Score/Noul questions -> calibrated probabilities, one pass) on ModernBERT / DeBERTa / LLaDA-MoE, with measured latency, accuracy, calibration and training cost  
  <sub>9 stars · Python · updated 2026-11-25</sub>
- **[MoeclubM/PlayJev](https://github.com/MoeclubM/PlayJev)** - Better Jev playground  
  <sub>9 stars · TypeScript · MIT · updated 2026-10-15</sub>
- **[okjpg/jev-hermes-router](https://github.com/okjpg/jev-hermes-router)** - Escolhe o modelo certo pra cada mensagem no Hermes, usando o Jev da TypeSafe. Codex e Claude via assinatura.  
  <sub>9 stars · Python · MIT · updated 2026-09-27</sub>
- **[rawwerks/one-system](https://github.com/rawwerks/one-system)** - Use local and hosted classifiers aka decision models aka Jev-like models, all through a single TypeSafe API  
  <sub>9 stars · TypeScript · MIT · updated 2026-09-25</sub>
- **[Tech-Byte-Frontier/jevgate](https://github.com/Tech-Byte-Frontier/jevgate)** - Code-review gate for CI and coding agents: asks TypeSafe Jev small typed questions about functions, files, tests and docs, and reports findings with locations and probabilities  
  <sub>9 stars · Rust · Apache-2.0 · updated 2026-12-01</sub>
- **[typakon4/jev-layer](https://github.com/typakon4/jev-layer)** - Portable System-1 decision layer for agent harnesses with host-owned routing, receipts, replay, and fail-open integrations.  
  <sub>9 stars · JavaScript · MIT · updated 2026-10-15</sub>
- **[valentynkit/jev-skip](https://github.com/valentynkit/jev-skip)** - YouTube sponsor skipper that reads the captions and decides at watch time: a probability heatmap on the seek bar, no crowd database  
  <sub>9 stars · TypeScript · MIT · updated 2026-10-09</sub>
- **[wide3751/sommelier](https://github.com/wide3751/sommelier)** - Claude Code plugin that picks the right model and effort for each task, using TypeSafe Jev judgments.  
  <sub>9 stars · TypeScript · MIT · updated 2026-10-16</sub>
- **[aaronshaf/opencode-jev-orchestrator](https://github.com/aaronshaf/opencode-jev-orchestrator)** - Keeps OpenCode on a cheap sticky model for warm cache; Jev escalates hard turns to stronger subagents.  
  <sub>8 stars · TypeScript · MIT · updated 2026-11-20</sub>

<sub>857 more in this category are tracked in [`data/registry.json`](data/registry.json).</sub>

### Examples and templates

- **[jarrodwatts/jev-trader](https://github.com/jarrodwatts/jev-trader)** - One AI trade decision every Monad block. Jev on Kuru MON-USDC.  
  <sub>3183 stars · TypeScript · MIT · updated 2026-10-13</sub>
- **[AgriciDaniel/jev-seo](https://github.com/AgriciDaniel/jev-seo)** - Live SEO audit for any website from one homepage URL, judged by Jev. PDF, XLSX and Markdown reports.  
  <sub>1134 stars · Python · MIT · updated 2026-09-22</sub>
- **[anishfn/shapeshift](https://github.com/anishfn/shapeshift)** - An input that becomes what you mean: one text box that morphs into the right UI as you type. Powered by TypeSafe Jev, works offline.  
  <sub>1098 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[YI-LON/ppj-paperjev](https://github.com/YI-LON/ppj-paperjev)** - Offline-first resilience network for blackouts and disasters - phone mesh, on-device Claude, Solana proof.  
  <sub>863 stars · Rust · updated 2026-11-10</sub>
- **[githubnext/localjev](https://github.com/githubnext/localjev)** - No description provided.  
  <sub>851 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[devagrawal09/jev-review](https://github.com/devagrawal09/jev-review)** - A staged code-review workflow and local dashboard built with TypeSafe Jev.  
  <sub>711 stars · TypeScript · MIT · updated 2026-09-17</sub>
- **[moritzkremb/jev-voice-browser](https://github.com/moritzkremb/jev-voice-browser)** - Control a real browser by voice. Jev (TypeSafe System One) decides intent + target in ~300 ms per spoken word; Playwright acts — often before you finish the sentence.  
  <sub>438 stars · JavaScript · MIT · updated 2026-12-08</sub>
- **[qbeka/jev-job-search](https://github.com/qbeka/jev-job-search)** - Find software internships and new-grad jobs, fill the application forms, check every answer on the page, and send the ones you approve. JEV decides, code acts, Claude writes. Runs on your machine with Claude Code.  
  <sub>424 stars · TypeScript · MIT · updated 2026-12-22</sub>
- **[kitze/unclutter](https://github.com/kitze/unclutter)** - WXT browser extension: Jev-powered page clutter removal with reusable template rules.  
  <sub>399 stars · TypeScript · MIT · updated 2026-12-13</sub>
- **[FBddcz/embodied-jev](https://github.com/FBddcz/embodied-jev)** - EmbodiedJev: MuJoCo robot decision workbench with MiniCPM5-2B, Jev and compatible model APIs  
  <sub>346 stars · Python · MIT · updated 2026-12-17</sub>
- **[libingzheren/Jev-Mem](https://github.com/libingzheren/Jev-Mem)** - Jev-Mem: System-One Controlled Agentic Memory  
  <sub>303 stars · Python · MIT · updated 2026-09-28</sub>
- **[standardagents/jevpilot](https://github.com/standardagents/jevpilot)** - A playable Three.js driving simulator with Jev-powered autopilot  
  <sub>243 stars · JavaScript · updated 2026-09-17</sub>
- **[ielab/llm-rankers](https://github.com/ielab/llm-rankers)** - Document Ranking with Large Language Models.  
  <sub>216 stars · Python · Apache-2.0 · updated 2026-12-18</sub>
- **[HarnessRouter/SystemOneHarness](https://github.com/HarnessRouter/SystemOneHarness)** - The System One harness for System One models. Run Jev and other System One models locally or directly on HarnessRouter.ai.  
  <sub>207 stars · Python · Apache-2.0 · updated 2026-11-24</sub>
- **[JamesANZ/JevPromptShield](https://github.com/JamesANZ/JevPromptShield)** - Learn solidity with examples  
  <sub>207 stars · Solidity · MIT · updated 2026-12-14</sub>
- **[luobosibing2/dsh-jev-plugin](https://github.com/luobosibing2/dsh-jev-plugin)** - Native DeepSeek Harness (DSH) plugin integrating TypeSafe Jev or Decision api like luna as a System One decision layer for agent selection, supervision, corrections, and approvals.  
  <sub>196 stars · JavaScript · MIT · updated 2026-11-27</sub>
- **[uehaj/sys1grep](https://github.com/uehaj/sys1grep)** - grep by meaning, across languages. TypeSafe Jev scores every line against a meaning; combine meanings with AND/OR/NOT. 意味で探す grep。日本語で英語を、英語で日本語を検索できる  
  <sub>158 stars · JavaScript · updated 2026-11-11</sub>
- **[kevinbadi/jev-voice](https://github.com/kevinbadi/jev-voice)** - Talk to your Mac. Local whisper.cpp + one Jev (TypeSafe) call per command + macOS automation.  
  <sub>143 stars · Python · MIT · updated 2026-09-23</sub>
- **[christianmat/jev-pokemon](https://github.com/christianmat/jev-pokemon)** - Jev, an AI decision model, plays Pokémon Red. It beat the game in 37h 40m.  
  <sub>140 stars · TypeScript · GPL-2.0 · updated 2026-09-28</sub>
- **[sdras/jev-webmcp-extension](https://github.com/sdras/jev-webmcp-extension)** - A small extension that demos the combination of Jev x WebMCP  
  <sub>140 stars · JavaScript · Apache-2.0 · updated 2026-09-20</sub>
- **[henryklunaris/hey-jev](https://github.com/henryklunaris/hey-jev)** - No description provided.  
  <sub>135 stars · Python · updated 2026-10-31</sub>
- **[NanmiCoder/jev-arena](https://github.com/NanmiCoder/jev-arena)** - Jev 模型介绍与实测：通过 Choice / Score / Noul 将自然语言转为带类型的判断与概率，用于分类、评分和路由；支持与 DeepSeek 等模型对比评论打标、速度与结果，含 CSV/Excel 导入、原速回放与离线报告。  
  <sub>128 stars · JavaScript · MIT · updated 2026-09-20</sub>
- **[mrnugget/jev-shell-history](https://github.com/mrnugget/jev-shell-history)** - Fish-style zsh history autosuggestions ranked by Jev (TypeSafe)  
  <sub>120 stars · TypeScript · updated 2026-09-18</sub>
- **[virajbhartiya/laya-vs-jev](https://github.com/virajbhartiya/laya-vs-jev)** - Laya vs Jev: local MLX and hosted AI decisions playing T-Rex side by side, with live metrics and replay recording  
  <sub>119 stars · Python · Apache-2.0 · updated 2026-09-21</sub>
- **[ellipsis-dev/blink](https://github.com/ellipsis-dev/blink)** - Codebase search powered by Jev from @typesafe-ai  
  <sub>107 stars · TypeScript · updated 2026-09-16</sub>
- **[lyuyiqi/open-jev-fast](https://github.com/lyuyiqi/open-jev-fast)** - Faster inference backend for Open-Jev-27B: fused CUDA kernels, prefix tree, CUDA Graphs (B300, bf16)  
  <sub>94 stars · Cuda · MIT · updated 2026-09-28</sub>
- **[Dimweaker/jev-libero](https://github.com/Dimweaker/jev-libero)** - Fine-grained robot control with Jev, physics previews, and configurable LIBERO tasks.  
  <sub>88 stars · Python · MIT · updated 2026-09-21</sub>
- **[OmniJev/PlayJev](https://github.com/OmniJev/PlayJev)** - 🚀🚀 A 0.8B JEV-like multimodal model playing GUI games directly from raw pixels.  
  <sub>75 stars · JavaScript · Apache-2.0 · updated 2026-09-24</sub>
- **[buer2233/jev-ui-test](https://github.com/buer2233/jev-ui-test)** - Jev 决策模型驱动的 UI 自动化测试框架：不生成「下一步做什么」的文字，而是在候选元素里直接打分；一句话写用例，pytest 执行，Allure 出报告，每个操作决策中位 458 ms（UI test automation driven by the Jev decision model — scored decisions, not generated prose; ~458 ms per decision）  
  <sub>74 stars · Python · MIT · updated 2026-11-24</sub>
- **[Nisaka520/JevIntent](https://github.com/Nisaka520/JevIntent)** - 微信（FkWeChat 插件）：长按消息分析意图 / 情绪 / 回复姿态，只在本机弹提示，对方无感知  
  <sub>73 stars · Java · MIT · updated 2026-10-06</sub>
- **[EliaAlberti/jev-rules](https://github.com/EliaAlberti/jev-rules)** - Jev picks which of your rules apply to each prompt, so Claude only sees the ones that matter.  
  <sub>68 stars · JavaScript · MIT · updated 2026-09-27</sub>
- **[zisshh/computer-use](https://github.com/zisshh/computer-use)** - A blazing fast computer-use powered by JEV  
  <sub>67 stars · Python · MIT · updated 2026-09-30</sub>
- **[SAGAR-TAMANG/sarvam-jev](https://github.com/SAGAR-TAMANG/sarvam-jev)** - Generation-free typed decisions on Indic LLMs. An open Jev-style inference engine on sarvam-1: constrained logit readout instead of autoregressive JSON. Runs client-side in the browser.  
  <sub>66 stars · Python · updated 2026-09-18</sub>
- **[aurorainfra/grev](https://github.com/aurorainfra/grev)** - Thinking coreutils  
  <sub>63 stars · Go · Apache-2.0 · updated 2026-10-02</sub>
- **[uu889/laya-opencv](https://github.com/uu889/laya-opencv)** - OpenCV 与判定模型（Laya / Jev）结合的本地工作台：OpenCV 看图测量，硬规则管数字，模型下结论。用于水果采摘、杂草与害虫监测、钢管和纺织物质检。 | OpenCV + Laya/Jev decision models in a one-click local workbench: OpenCV measures, hard rules settle the numbers, the model gives the verdict. For agriculture and quality inspection.  
  <sub>61 stars · Python · MIT · updated 2026-10-23</sub>
- **[hotchpotch/jev-reranker](https://github.com/hotchpotch/jev-reranker)** - Jev-powered relevance filtering and reranking for RAG in Python.  
  <sub>60 stars · Python · MIT · updated 2026-11-15</sub>
- **[skeptrunedev/jev-recruiter](https://github.com/skeptrunedev/jev-recruiter)** - A Jev powered LinkedIn recruiting agent. Watch it browse relevant profiles, save links, and review evidence against your hiring brief.  
  <sub>55 stars · Python · MIT · updated 2026-09-19</sub>
- **[altryne/jevify](https://github.com/altryne/jevify)** - An agent skill to discover TypeSafe Jev opportunities, design typed questions, and learn from recent community experiments.  
  <sub>54 stars · Python · MIT · updated 2026-09-26</sub>
- **[ZeroGold/call-coach-ai](https://github.com/ZeroGold/call-coach-ai)** - Jev powered call coach  
  <sub>54 stars · HTML · MIT · updated 2026-10-04</sub>
- **[artemnovitckii/ad-pattern-lab](https://github.com/artemnovitckii/ad-pattern-lab)** - Open-source Jev ad research: native image recognition, seven creative classifications, clickable findings, optional Apify collection and Fireworks/Groq speech.  
  <sub>53 stars · JavaScript · MIT · updated 2026-10-26</sub>
- **[giuliosmall/pg_typesafe](https://github.com/giuliosmall/pg_typesafe)** - Pre-alpha PostgreSQL extension for TypeSafe AI (Jev) categorical classification  
  <sub>53 stars · C · MIT · updated 2026-09-24</sub>
- **[Jev-Engineering/cookbook](https://github.com/Jev-Engineering/cookbook)** - Build typed Jev decisions with offline-first Jupyter notebook recipes for Choice, Noul, Score, and Box.  
  <sub>48 stars · Jupyter Notebook · MIT · updated 2026-12-22</sub>
- **[chy4pro/jev-for-chrome](https://github.com/chy4pro/jev-for-chrome)** - Jev for Chrome: drives the tab you are looking at with TypeSafe Jev, a sub-second decision model. Community port of browser-use/jev-ultrafast, not affiliated with TypeSafe.  
  <sub>46 stars · TypeScript · MIT · updated 2026-10-01</sub>
- **[jlowin/vibecheck](https://github.com/jlowin/vibecheck)** - ✨✅ The easiest decisions your code will ever make.  
  <sub>45 stars · Python · updated 2026-09-24</sub>
- **[valentynkit/jev-belay](https://github.com/valentynkit/jev-belay)** - Claude Code Stop hook that blocks an unverified done: reads the transcript for evidence, asks Jev once, fails open on everything else  
  <sub>45 stars · JavaScript · MIT · updated 2026-10-09</sub>
- **[frankda/jev-poly-crypto-demo](https://github.com/frankda/jev-poly-crypto-demo)** - No description provided.  
  <sub>43 stars · TypeScript · updated 2026-09-23</sub>
- **[sgoedecke/system-one](https://github.com/sgoedecke/system-one)** - Batched single-token choice inference for open language models, compatible with TypeSafe  
  <sub>41 stars · Python · updated 2026-09-18</sub>
- **[danvega/jev-spring-boot-starter](https://github.com/danvega/jev-spring-boot-starter)** - A simple Spring Boot 4 starter for TypeSafe Jev using Spring MVC and RestClient  
  <sub>40 stars · Java · updated 2026-10-30</sub>
- **[lukaske/jev-doom-agent](https://github.com/lukaske/jev-doom-agent)** - A browser-native Doom agent experiment with structured spatial state, composable AI controls, live decision telemetry, and a Chocolate Doom WebAssembly runtime.  
  <sub>40 stars · TypeScript · updated 2026-09-17</sub>
- **[bcharleson/jev-gtm-cookbook](https://github.com/bcharleson/jev-gtm-cookbook)** - 15 open-source outbound recipes on TypeSafe Jev. Score your LinkedIn network or any lead list against your ICP, catch job changes, triage replies. Local, zero dependencies. 16,711 connections scored for $0.73.  
  <sub>39 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[I-You-Dream/jev-from-scratch](https://github.com/I-You-Dream/jev-from-scratch)** - 从零开源复刻 Jev（System One）决策模型范式，基于 Qwen 基座训练，支持 Choice / Noul 原语，包含推理、微调、ECE 概率校准完整工程链路。  
  <sub>38 stars · Python · updated 2026-10-27</sub>
- **[tshmieldev/sharp](https://github.com/tshmieldev/sharp)** - Filter your X.com feed with Jev or any LLM  
  <sub>36 stars · TypeScript · MIT · updated 2026-12-07</sub>
- **[colliber/duckdb-jev](https://github.com/colliber/duckdb-jev)** - DuckDB extension: typed Jev answers as real SQL types  
  <sub>34 stars · C++ · MIT · updated 2026-09-18</sub>
- **[GPT-AGI/OpenJev](https://github.com/GPT-AGI/OpenJev)** - Opensource Jev  
  <sub>33 stars · Python · MIT · updated 2026-09-20</sub>
- **[Bewinxed/jevgpt](https://github.com/Bewinxed/jevgpt)** - A chatbot built on a model that cannot generate text (TypeSafe AI's Jev, driven autoregressively)  
  <sub>32 stars · TypeScript · MIT · updated 2026-09-17</sub>
- **[stolinski/gpui-agent](https://github.com/stolinski/gpui-agent)** - Jev-driven native GPUI testing: Rust accessibility bridge, bounded goal runners, and one-call pi integration.  
  <sub>32 stars · TypeScript · MIT · updated 2026-09-22</sub>
- **[patrol-jev/patrol-jev](https://github.com/patrol-jev/patrol-jev)** - 현장 사진을 넣으면 쓰던 결과보고서 양식(.hwpx) 그대로. 모델은 사진을 읽고, 규칙이 판단하고, 코드가 문장을 씁니다.  
  <sub>31 stars · TypeScript · MIT · updated 2026-12-20</sub>
- **[TypeSafeAI/typesafe-playground](https://github.com/TypeSafeAI/typesafe-playground)** - Community TypeSafe AI playground: 110 use cases, games, dilemmas and model challenges, with editable prompts, A/B comparisons and a mobile-friendly UI.  
  <sub>30 stars · TypeScript · MIT · updated 2026-12-08</sub>
- **[ankit-aglawe/tinyjev](https://github.com/ankit-aglawe/tinyjev)** - A tiny jev-like model that answers Choice, Score and Noul questions in one forward pass and returns calibrated probabilities. MLX or PyTorch, fully offline, System One compatible.  
  <sub>29 stars · Python · MIT · updated 2026-10-01</sub>
- **[GPTchatly/Forma](https://github.com/GPTchatly/Forma)** - No description provided.  
  <sub>29 stars · JavaScript · MIT · updated 2026-11-21</sub>
- **[erkamyaman/jev-enforce](https://github.com/erkamyaman/jev-enforce)** - 📏 Claude Code plugin that makes Claude follow your AGENTS.md: every reply and edit checked by TypeSafe Jev ✅  
  <sub>27 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[NicoSKOOL/jev-internal-links](https://github.com/NicoSKOOL/jev-internal-links)** - Claude Code skill: find every internal link your site is missing, decided by TypeSafe's Jev model. One command, about $1, interactive report.  
  <sub>27 stars · Python · MIT · updated 2026-11-10</sub>
- **[simonw/llm-typesafe](https://github.com/simonw/llm-typesafe)** - LLM plugin for accessing Jev and other TypeSafe AI models  
  <sub>27 stars · Python · Apache-2.0 · updated 2026-09-22</sub>
- **[gaborishka/jev-canvas](https://github.com/gaborishka/jev-canvas)** - Draw on a tldraw canvas with your voice and a pointing finger. Jev (TypeSafe System One) decides action, target and place in ~350 ms per spoken word.  
  <sub>26 stars · JavaScript · MIT · updated 2026-09-19</sub>
- **[khordoo/jev-reflex-autonomy-lab](https://github.com/khordoo/jev-reflex-autonomy-lab)** - Real-time drone swarm autonomy simulation using Jev for fast System 1 reflex decisions and collision avoidance, with optional System 2 reasoning for strategic guidance  
  <sub>26 stars · TypeScript · MIT · updated 2026-09-26</sub>
- **[liaoyuhua/jev-trip](https://github.com/liaoyuhua/jev-trip)** - Two Minds, One Trip.  
  <sub>26 stars · TypeScript · MIT · updated 2026-09-24</sub>
- **[BoundaryML/feelings](https://github.com/BoundaryML/feelings)** - .feels() on anything — the AI if statement as a real, typed method. Jev + BAML.  
  <sub>24 stars · BAML · updated 2026-09-19</sub>
- **[CommandCodeAI/cmd-mod-jev-nudge](https://github.com/CommandCodeAI/cmd-mod-jev-nudge)** - Command Code mod: nudges the agent to keep going when it stops with work left, judged by Jev  
  <sub>23 stars · TypeScript · MIT · updated 2026-09-22</sub>
- **[bl888m/jev-bot](https://github.com/bl888m/jev-bot)** - JEV-powered market decision bot for stocks, crypto and memes. State in, BUY/SELL/HOLD/AVOID out, paper by default  
  <sub>22 stars · Python · updated 2026-10-24</sub>
- **[ItisNoMatter/kojev](https://github.com/ItisNoMatter/kojev)** - Kotlin Multiplatform client for Jev that returns your own enum/sealed types instead of string keys.  
  <sub>22 stars · Kotlin · MIT · updated 2026-10-24</sub>
- **[stas4000/jev-linkmap](https://github.com/stas4000/jev-linkmap)** - Rebuild a site's internal link map in seconds with Jev, race Claude Opus 5 on the same queue, and let a deep model rewrite the rubric from the disagreements.  
  <sub>22 stars · HTML · updated 2026-10-17</sub>
- **[imohitmayank/jevfill](https://github.com/imohitmayank/jevfill)** - No description provided.  
  <sub>20 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[runta-dev/jot](https://github.com/runta-dev/jot)** - The first general-purpose System One agent for Jev  
  <sub>20 stars · TypeScript · updated 2026-09-18</sub>
- **[sosopop/jev_stock](https://github.com/sosopop/jev_stock)** - An experimental JEV-powered framework for forecasting short-term stock price direction from structured market data.  
  <sub>19 stars · Python · updated 2026-09-17</sub>
- **[doeixd/discern](https://github.com/doeixd/discern)** - Craft Type-Safe Uncertainty-aware semantic pattern matching, control flow, and smart procedures for Effect DecisionModel and Jev  
  <sub>18 stars · TypeScript · MIT · updated 2026-09-25</sub>
- **[cocktailpeanut/jevthoven](https://github.com/cocktailpeanut/jevthoven)** - AI Music (MIDI) generator powered by Jev  
  <sub>17 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[Seheta/netizen](https://github.com/Seheta/netizen)** - Simulate how Indonesian netizens react to a post before it goes live (TypeSafe/Jev)  
  <sub>17 stars · Python · MIT · updated 2026-11-03</sub>
- **[valentynkit/jev-commit](https://github.com/valentynkit/jev-commit)** - pre-commit hook: one Jev call judges whether your commit message matches the diff, plus debug leftovers, scope creep, and a secret belt  
  <sub>17 stars · Python · MIT · updated 2026-10-09</sub>
- **[TarunTomar122/jev-askable-arm](https://github.com/TarunTomar122/jev-askable-arm)** - Zero-shot English goals on a sim Franka. Jev chains hardcoded primitives.  
  <sub>15 stars · Python · MIT · updated 2026-09-17</sub>
- **[bradAGI/ruling](https://github.com/bradAGI/ruling)** - Typed, calibrated decisions from a local model. No text generated.  
  <sub>14 stars · Python · MIT · updated 2026-10-25</sub>
- **[goodrahstar/pdf-race](https://github.com/goodrahstar/pdf-race)** - Docling → Jev vs Docling → Gemini 3.8 Flash vs Gemini reading the PDF: same documents, one clock, scored against arXiv's own metadata  
  <sub>14 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[jev-ai/jev-agent-skill](https://github.com/jev-ai/jev-agent-skill)** - Jev AI agent skill for typed decisions  
  <sub>14 stars · updated 2026-09-21</sub>
- **[anxkhn/JevPlaysPokemon](https://github.com/anxkhn/JevPlaysPokemon)** - Jev plays Generation 3 Pokémon via Showdown and a real FireRed ROM.  
  <sub>13 stars · HTML · GPL-3.0 · updated 2026-12-03</sub>
- **[carldaws/hunch](https://github.com/carldaws/hunch)** - Probabilistic control flow for Ruby and Rails - powered by TypeSafe's Jev  
  <sub>13 stars · Ruby · MIT · updated 2026-09-25</sub>
- **[dfinke/Jev](https://github.com/dfinke/Jev)** - PowerShell decisions with TypeSafe AI's Jev model: https://typesafe.ai/blog/introducing-system-one-models-and-jev  
  <sub>13 stars · PowerShell · MIT · updated 2026-10-16</sub>
- **[dfolloni82/x-filter](https://github.com/dfolloni82/x-filter)** - Extensão do Chrome que oculta da timeline do X os posts que não são do seu interesse, usando o Jev da TypeSafe.  
  <sub>13 stars · JavaScript · MIT · updated 2026-12-16</sub>
- **[Mawfyy/jevflow](https://github.com/Mawfyy/jevflow)** - Probabilistic AI decisions as composable backend primitives — typed judgments (noul/score/choice), deterministic thresholds, and explainable workflows. Powered by TypeSafe's Jev, provider-agnostic.  
  <sub>13 stars · TypeScript · updated 2026-09-20</sub>
- **[parable-work/jev-datafusion](https://github.com/parable-work/jev-datafusion)** - DataFusion SQL functions for typed judgments. TypeSafe is one server.  
  <sub>13 stars · Rust · Apache-2.0 · updated 2026-09-22</sub>
- **[Bring-AI/jev-numeric](https://github.com/Bring-AI/jev-numeric)** - JevNext · More than Choice — A simple algorithm that equips any Jev-like model with numerical control.  
  <sub>12 stars · Python · updated 2026-09-25</sub>
- **[Bring-AI/JevNext](https://github.com/Bring-AI/JevNext)** - JevNext · More than Choice — A simple algorithm that equips any Jev-like model with numerical control.  
  <sub>12 stars · Python · updated 2026-09-25</sub>
- **[jeffonelson/jev-bigquery-cloudrun](https://github.com/jeffonelson/jev-bigquery-cloudrun)** - Classify support tickets in BigQuery with Jev and Cloud Run  
  <sub>12 stars · Python · updated 2026-12-03</sub>
- **[kzkhykw/jev-auto-ime](https://github.com/kzkhykw/jev-auto-ime)** - 打っている言葉が日本語か英語かをJevに聞いて、Macの入力モードを切り替える道具。個人利用のみ。  
  <sub>12 stars · Python · updated 2026-09-22</sub>
- **[Nancy-Chauhan/hearth-jev-rental-search](https://github.com/Nancy-Chauhan/hearth-jev-rental-search)** - Autonomous multi-source rental search powered by TypeSafe Jev  
  <sub>12 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[ninehills/x-ai-detect](https://github.com/ninehills/x-ai-detect)** - Anti-XAI: Chrome extension & dataset labeler for detecting AI Slop replies on X (Twitter) via Jev / Gemini Decisions API  
  <sub>12 stars · JavaScript · Unlicense · updated 2026-11-20</sub>
- **[nomanjack/wisp](https://github.com/nomanjack/wisp)** - Wisp is a content-aware (using jev by typesafe) video player that softly fades the edges of a video into the page, giving the picture a dreamy feel.  
  <sub>12 stars · JavaScript · MIT · updated 2026-11-28</sub>
- **[teknium1/hermes-and-jev-play-minecraft](https://github.com/teknium1/hermes-and-jev-play-minecraft)** - Hermes Agent plans, Jev (TypeSafe) picks bounded actions, Mineflayer executes: Minecraft with no screenshots or keypresses from a model. Includes the reproduction of rmalde/minecraft-agent's Ender Dragon run.  
  <sub>12 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[web3w/jev-trader](https://github.com/web3w/jev-trader)** - Multilingual Jev trading dashboard with real-time Kuru and Hyperliquid market data, simulated trading, and model decision guides. Live website: https://jev-trader.com  
  <sub>12 stars · TypeScript · MIT · updated 2026-10-04</sub>
- **[Algorythm-Canada/OpenJevSwift](https://github.com/Algorythm-Canada/OpenJevSwift)** - Native Swift implementation of OpenJev, the Jev-compatible typed-decision server: yes/no, choice and score answers read from model probabilities, on Apple silicon Macs and in iPhone apps. Serves Verdict, Laya, DiffusionGemma and JevK5. Apache-2.0.  
  <sub>11 stars · Swift · Apache-2.0 · updated 2026-11-18</sub>
- **[dbt-labs/dbt-decisions](https://github.com/dbt-labs/dbt-decisions)** - dbt package for System One / jev-class decisions inside SQL  
  <sub>11 stars · Python · Apache-2.0 · updated 2026-11-12</sub>
- **[kylemclaren/jevsearch](https://github.com/kylemclaren/jevsearch)** - Site search that understands the question. Ranked by TypeSafe's Jev model.  
  <sub>11 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[limboinf/semantic-live-caption](https://github.com/limboinf/semantic-live-caption)** - 听写纸 · Real-time speech captions with live semantic annotation (key points / emotion / intent) — Confucius4-R2T2 + TypeSafe Jev + DeepSeek  
  <sub>11 stars · HTML · MIT · updated 2026-09-20</sub>
- **[the-sof/home-assistant-typesafe-conversation-agent](https://github.com/the-sof/home-assistant-typesafe-conversation-agent)** - Home Assistant voice agent powered by a System One decision model (TypeSafe Jev, or local through Ollama) instead of an LLM. About 250 ms per command, and it asks when it isn't sure.  
  <sub>11 stars · Python · MIT · updated 2026-11-23</sub>
- **[xinwang-nwpu/jev-mobile](https://github.com/xinwang-nwpu/jev-mobile)** - One TypeSafe Jev decision per step over the A11Y tree, executed via ADB. No screenshots and ultra fast!  
  <sub>11 stars · Python · MIT · updated 2026-11-16</sub>
- **[aaazzam/jev](https://github.com/aaazzam/jev)** - No description provided.  
  <sub>10 stars · Python · updated 2026-09-18</sub>
- **[AmoghCreator/doom-jev](https://github.com/AmoghCreator/doom-jev)** - No description provided.  
  <sub>10 stars · Python · updated 2026-09-17</sub>
- **[Ayushmaniar/jev-voice-computer-use](https://github.com/Ayushmaniar/jev-voice-computer-use)** - Jev voice-controlled computer use: hold a key, speak, and Jev operates your apps. Windows today; macOS, Linux and Android ports welcome.  
  <sub>10 stars · Python · MIT · updated 2026-09-26</sub>
- **[bskkimm/JevSceneMiner](https://github.com/bskkimm/JevSceneMiner)** - Turn driving logs into timestamped maneuver labels, with structured evidence and visual review.  
  <sub>10 stars · Python · Apache-2.0 · updated 2026-11-22</sub>
- **[emnlmn/snap](https://github.com/emnlmn/snap)** - Typed decisions from unstructured state: one forward pass, zero generated text. Local, deterministic, Jev-compatible. Not affiliated with typesafe.ai.  
  <sub>10 stars · Rust · MIT · updated 2026-10-08</sub>
- **[finetuningsingh/intelliprompter](https://github.com/finetuningsingh/intelliprompter)** - A teleprompter of talking points that checks each one off as you cover it, using TypeSafe's Jev Score questions  
  <sub>10 stars · HTML · MIT · updated 2026-09-19</sub>
- **[kylemclaren/jevpdf](https://github.com/kylemclaren/jevpdf)** - Ask a PDF in your own words and watch the matching lines light up. React + pdf.js + TypeSafe Jev.  
  <sub>10 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[lexmount/jev-browser-bridge](https://github.com/lexmount/jev-browser-bridge)** - Plug any CDP browser into Jev — cloud, local or self-hosted, including browsers that never draw a page.  
  <sub>10 stars · Python · Apache-2.0 · updated 2026-10-06</sub>
- **[mukiwu/vault-tag-system](https://github.com/mukiwu/vault-tag-system)** - 在瀏覽器選一個 Markdown vault，用 Jev 逐篇判斷該掛哪些標籤。高信心自動採納，其餘人工審核，可回滾  
  <sub>10 stars · TypeScript · updated 2026-09-24</sub>
- **[narphorium/nl-logic-interpreter](https://github.com/narphorium/nl-logic-interpreter)** - A step-through logic interpreter for natural-language facts and rules, unified with Jev  
  <sub>10 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[raghavpillai/jev-drone](https://github.com/raghavpillai/jev-drone)** - Jev-controlled indoor drone navigation and room search in PX4 and Gazebo, with recorded 3D demos.  
  <sub>10 stars · Python · updated 2026-09-24</sub>
- **[rohit9mehta/dwim](https://github.com/rohit9mehta/dwim)** - Do what I mean: type what you want in plain words and it runs the right menu item in any Mac app. Powered by Jev (bring your own key).  
  <sub>10 stars · Swift · MIT · updated 2026-09-21</sub>
- **[siliconkernel/vllm-jev-decison](https://github.com/siliconkernel/vllm-jev-decison)** - Classification-only typed decisions for vLLM: finite-schema candidate scoring, probabilities, and abstention. No generative fallback.  
  <sub>10 stars · Python · MIT · updated 2026-09-18</sub>
- **[Vicente-MD/jev-resilience](https://github.com/Vicente-MD/jev-resilience)** - Semantic Resilience is a Spring Boot starter for WebFlux that detects failures hidden in HTTP 200 responses and raises exceptions that Resilience4j can count.  
  <sub>10 stars · Java · MIT · updated 2026-12-22</sub>
- **[zaidmukaddam/cascade-search](https://github.com/zaidmukaddam/cascade-search)** - A 27K-parameter in-browser query parser that knows when it doesn't know.  
  <sub>10 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[artemnovitckii/apollo-jev-lead-classifier](https://github.com/artemnovitckii/apollo-jev-lead-classifier)** - Connect saved Apollo contacts or CSVs to JEV, qualify leads and prepare company-specific outreach drafts with message checks and call invitations. Includes AI setup and offline tests.  
  <sub>9 stars · Python · updated 2026-09-26</sub>
- **[comoc/jev-minesweeper](https://github.com/comoc/jev-minesweeper)** - TypeSafe Jev (System One) にブラウザ上のマインスイーパーを解かせるデモ  
  <sub>9 stars · JavaScript · updated 2026-09-20</sub>
- **[inteligenciamilgrau/jevstudio](https://github.com/inteligenciamilgrau/jevstudio)** - Jev Studio para criar programas usando Jev da TypeSafe  
  <sub>9 stars · Python · MIT · updated 2026-09-20</sub>
- **[metalbear-co/jev-auto-approve](https://github.com/metalbear-co/jev-auto-approve)** - Jev PR auto approver  
  <sub>9 stars · JavaScript · MIT · updated 2026-12-13</sub>
- **[wnzn/semif-go](https://github.com/wnzn/semif-go)** - System One-style decision scoring over llama.cpp with multimodal input  
  <sub>9 stars · Go · MIT · updated 2026-09-23</sub>
- **[cachix/jev-action](https://github.com/cachix/jev-action)** - Run Jev judgments in GitHub Actions, including pull request label triage  
  <sub>8 stars · TypeScript · Apache-2.0 · updated 2026-09-23</sub>
- **[FazalAAli/jev-robotics-demo](https://github.com/FazalAAli/jev-robotics-demo)** - Jev (TypeSafe System One) vs Claude Opus 5 driving a simulated robot arm in MuJoCo  
  <sub>8 stars · Python · MIT · updated 2026-09-19</sub>
- **[idiap/optio-audio-jev](https://github.com/idiap/optio-audio-jev)** - Optio-Audio-Jev is an open family of audio decision models that answer choice, yes/no and rating questions about audio with a calibrated probability for every answer, in a single forward pass. This repository contains the code of the paper "Optio-Audio-Jev: An Open, Truly Unified Interface for Audio Decisions" to use, fine-tune and train the models  
  <sub>8 stars · Python · Apache-2.0 · updated 2026-12-17</sub>
- **[Nuu-maan/undertone](https://github.com/Nuu-maan/undertone)** - A text box that tells you how your message sounds before you send it. Powered by Jev.  
  <sub>8 stars · TypeScript · updated 2026-09-23</sub>
- **[pulkitxm/jev-chess-agent](https://github.com/pulkitxm/jev-chess-agent)** - A chess bot opponent player with typed move selection and browser controls  
  <sub>8 stars · JavaScript · updated 2026-09-20</sub>
- **[ranjan2829/AskJev](https://github.com/ranjan2829/AskJev)** - AskJev — Jev autopilot for any website + guard on irreversible clicks (TypeSafe System One, not Claude)  
  <sub>8 stars · TypeScript · MIT · updated 2026-10-14</sub>
- **[tashfeenahmed/jev-deepresearch](https://github.com/tashfeenahmed/jev-deepresearch)** - Deep research crawl where Jev (a System One model) makes every per-page decision and an LLM only plans and writes  
  <sub>8 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[valentynkit/jev.nvim](https://github.com/valentynkit/jev.nvim)** - Neovim: ask the buffer a question, get a quickfix list. Treesitter splits functions, Jev scores each one, probabilities land as virtual text  
  <sub>8 stars · Lua · MIT · updated 2026-10-09</sub>
- **[VBS2004/jev-windows-agent](https://github.com/VBS2004/jev-windows-agent)** - Windows UI Automation extension of arc-cua: a fast, JEV-powered decision loop for desktop computer-use agents  
  <sub>8 stars · Python · MIT · updated 2026-09-27</sub>
- **[xucian/talktojev](https://github.com/xucian/talktojev)** - Generation is Classification: a chatbot with no language model in it. Every word is chosen by a classifier. Code for the paper and the demo at talktojev.com  
  <sub>8 stars · Python · MIT · updated 2026-09-24</sub>
- **[zurfyx/jev-browser-skill](https://github.com/zurfyx/jev-browser-skill)** - Let Jev, TypeSafe's ~100ms decision model, drive your browser. A plug-and-play skill for Claude Code and Codex.  
  <sub>8 stars · JavaScript · MIT · updated 2026-12-19</sub>
- **[amigos-robot/amigos-jev](https://github.com/amigos-robot/amigos-jev)** - a free multi-modal jev API for everyone  
  <sub>7 stars · updated 2026-09-23</sub>
- **[caijinchun/nanojev-arena](https://github.com/caijinchun/nanojev-arena)** - NanoJev Snake Arena: 1v4 human-vs-AI battleship + 100-agent swarm simulator. Local demo of Jev System-One model (open-source mini replica).  
  <sub>7 stars · HTML · MIT · updated 2026-09-19</sub>
- **[christian-taillon/opencode-jev-compactor](https://github.com/christian-taillon/opencode-jev-compactor)** - Jev powered OpenCode compaction  
  <sub>7 stars · TypeScript · MIT · updated 2026-09-30</sub>
- **[Foadsf/jev-for-engineers](https://github.com/Foadsf/jev-for-engineers)** - Eight minimal working examples of TypeSafe's Jev (a System One model) applied to mechanical and electrical engineering: CAD/CAE/CAM routing, FEM result triage, DFM screening, BOM alignment, hallucination-proof extraction. Zero dependencies.  
  <sub>7 stars · Python · MIT · updated 2026-09-16</sub>
- **[jaibhasin/jev-yt-time-saver](https://github.com/jaibhasin/jev-yt-time-saver)** - A Chrome extension that covers distracting YouTube videos with Jev. Show anyway whenever you want.  
  <sub>7 stars · JavaScript · updated 2026-09-23</sub>
- **[joshlarsen/jev-t-rex-runner](https://github.com/joshlarsen/jev-t-rex-runner)** - Chrome dino game played by Typesafe AI Jev model  
  <sub>7 stars · JavaScript · BSD-3-Clause · updated 2026-09-17</sub>
- **[kolibril13/jev-in-blender-experiment](https://github.com/kolibril13/jev-in-blender-experiment)** - No description provided.  
  <sub>7 stars · Python · MIT · updated 2026-09-23</sub>
- **[MithrilMan/your-signal](https://github.com/MithrilMan/your-signal)** - Open-source BYOK Chrome extension for personal, reversible X timeline filters.  
  <sub>7 stars · JavaScript · MIT · updated 2026-09-18</sub>
- **[mountainMath/JevR](https://github.com/mountainMath/JevR)** - R client for the TypeSafe Jev System One API  
  <sub>7 stars · R · updated 2026-09-20</sub>
- **[pasangimhana/fly-x-jev](https://github.com/pasangimhana/fly-x-jev)** - Pavlovian conditioning on the MaleCNS fruit fly connectome, with TypeSafe's Jev picking which descending neuron fires  
  <sub>7 stars · JavaScript · MIT · updated 2026-09-29</sub>
- **[pulkitxm/jev-reader](https://github.com/pulkitxm/jev-reader)** - Browser extension that explains difficult words with simple meanings and examples, powered by Jev.  
  <sub>7 stars · JavaScript · updated 2026-09-20</sub>
- **[sharma-open-source/s1pilot](https://github.com/sharma-open-source/s1pilot)** - System1 AI web testing with deterministic replay and self-healing scripts.  
  <sub>7 stars · TypeScript · Apache-2.0 · updated 2026-10-15</sub>
- **[xhongc/jev-music-tag](https://github.com/xhongc/jev-music-tag)** - 利用 jev 刮削音乐元数据,风格,语言  
  <sub>7 stars · Python · updated 2026-09-23</sub>
- **[zie1ony/jev-talks](https://github.com/zie1ony/jev-talks)** - Yet another experiment that checks Jev's talking skills.  
  <sub>7 stars · Python · updated 2026-10-01</sub>
- **[zzsong1023/jev-market-reflex](https://github.com/zzsong1023/jev-market-reflex)** - Fast typed AI decisions on live crypto markets using TypeSafe AI Jev.  
  <sub>7 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[BenCaunt/jev-box-tracking](https://github.com/BenCaunt/jev-box-tracking)** - Realtime object tracking with TypeSafe Jev Box questions, optical flow, and a Kalman filter  
  <sub>6 stars · Python · Apache-2.0 · updated 2026-10-16</sub>

<sub>696 more in this category are tracked in [`data/registry.json`](data/registry.json).</sub>

### Reading and explainers

- **[DataCamp - Jev: TypeSafe's System One model](https://www.datacamp.com/blog/system-one-models-jev)** - Longer explainer on the model class, the typed question format and where it fits.
- **[LangChain - Building a harness with Jev](https://www.langchain.com/blog/building-a-harness-with-jev)** - Walkthrough of wiring Jev into an agent harness, including the jev-as-a-judge experiment.
- **[TechCrunch - A new kind of AI model from a ChatGPT inventor](https://techcrunch.com/2026/09/18/a-new-kind-of-ai-model-from-a-chatgpt-inventor-is-thrilling-developers/)** - Launch coverage and context on TypeSafe AI's seed round and early adopters.
- **[The Register - TypeSafe AI debuts model for machines that plays Doom](https://www.theregister.com/ai-and-ml/2026/09/16/typesafe-ai-debuts-model-for-machines-that-plays-doom/5296711)** - Coverage of the launch demo, with a sceptical read on the performance claims.
- **[Rizzo-AI-Academy/rizzo-flow](https://github.com/Rizzo-AI-Academy/rizzo-flow)** - The open, local take on Jev: typed decisions from an LLM, without generating a single token  
  <sub>989 stars · Python · Apache-2.0 · updated 2026-09-25</sub>
- **[razorback16/openjev](https://github.com/razorback16/openjev)** - Open, Jev-compatible System One decision server on DiffusionGemma  
  <sub>820 stars · Python · Apache-2.0 · updated 2026-12-05</sub>
- **[tostechbr/partway](https://github.com/tostechbr/partway)** - Voice control for macOS that acts partway through your sentence, built on Jev (TypeSafe)  
  <sub>32 stars · Swift · MIT · updated 2026-09-24</sub>
- **[Akramovic1/jev-pilot](https://github.com/Akramovic1/jev-pilot)** - Let Jev steer Claude Code: the right reasoning effort, subagent model and skill for every prompt. A Claude Code plugin powered by TypeSafe's Jev (OpenRouter / TypeSafe).  
  <sub>14 stars · TypeScript · updated 2026-09-30</sub>
- **[Parth1811/JevFlow](https://github.com/Parth1811/JevFlow)** - A Claude Code plugin that keeps your AI agents honest. Claude plans tasks as phases with checks, and when it tries to stop, Jevflow runs them and asks Jev if the work is really done. Many agents, one plan, with a live viewer to watch it all.  
  <sub>13 stars · Python · MIT · updated 2026-10-25</sub>
- **[chris-wozniczek/jev-voice-control](https://github.com/chris-wozniczek/jev-voice-control)** - Control your Mac by voice. Speech → Jev (TypeSafe AI System One model) typed decisions → macOS actions. Menu-bar Swift app.  
  <sub>7 stars · Swift · MIT · updated 2026-12-03</sub>
- **[glamboyosa/docket](https://github.com/glamboyosa/docket)** - A Go TUI that uses Jev to classify documents, assess sensitivity and urgency, and determine whether action is required.  
  <sub>7 stars · Go · updated 2026-10-29</sub>
- **[hgqimo/JevRanker](https://github.com/hgqimo/JevRanker)** - Jev decision models as a fast reranker for RAG: one forward pass scores k candidates, zero decoded tokens. Plugged into BlitzRank's tournament graph and Reranker-Guided Search - 22x faster per match than a generative istwise LLM at 2.9x its nDCG@10 (Qwen3-0.6B, T2Ranking).  
  <sub>7 stars · Python · MIT · updated 2026-09-29</sub>
- **[Yaxin9Luo/spending-effort-with-jev](https://github.com/Yaxin9Luo/spending-effort-with-jev)** - Jev-powered /effort advisor for Claude Code: tells you when to switch effort, per prompt  
  <sub>7 stars · Python · MIT · updated 2026-10-15</sub>
- **[ponyo877/jev-telop-live](https://github.com/ponyo877/jev-telop-live)** - No description provided.  
  <sub>5 stars · JavaScript · updated 2026-09-19</sub>
- **[RoderickQiu/qualm](https://github.com/RoderickQiu/qualm)** - The first screen-time app built on Kev and Jev. Local-first on Apple silicon for free & privacy. Blocks the mechanism (Shorts, feeds, livestreams), not the site or app.  
  <sub>4 stars · Python · GPL-3.0 · updated 2026-09-25</sub>
- **[7starsseeker/dsh-jev-guard](https://github.com/7starsseeker/dsh-jev-guard)** - DeepSeek Harness (DSH) 执行前安全阀门:bash/pwsh 真正执行前先经静态规则 + TypeSafe Jev 语义判定,破坏性操作按 允许/修正/拦截/上报人工 四态处置,含额度降级与审计日志。  
  <sub>3 stars · JavaScript · MIT · updated 2026-12-17</sub>
- **[almcc/slop-linter](https://github.com/almcc/slop-linter)** - Lints AI-generated code for slop using Jev, a System One model that makes fast structured decisions instead of generating text.  
  <sub>3 stars · Python · updated 2026-09-19</sub>
- **[danieleteti/systemone-delphi](https://github.com/danieleteti/systemone-delphi)** - Delphi client for System One models (Jev, tev1 and nimble on Ollama): ask typed questions about a text (choice, score, noul) and get the answer, probabilities and confidence in milliseconds. Route, triage and classify with no text to parse. One unit, RTL only, tested on Delphi 12 and 13. Apache-2.0.  
  <sub>3 stars · Pascal · Apache-2.0 · updated 2026-10-20</sub>
- **[midplane/clean-twitter](https://github.com/midplane/clean-twitter)** - Browser extension to clean up Twitter feed  
  <sub>3 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[Waxmell114514/jev-trade](https://github.com/Waxmell114514/jev-trade)** - No description provided.  
  <sub>3 stars · Python · updated 2026-09-22</sub>
- **[lucaminudel/jev-unpack-hook](https://github.com/lucaminudel/jev-unpack-hook)** - A Jev powered hook that detects overloaded multi-topic multi-question messages and forces the agent to present issues one at a time, adding relevant context and missing info.  
  <sub>2 stars · Python · MIT · updated 2026-10-11</sub>
- **[tanchongmin/explanable-jev](https://github.com/tanchongmin/explanable-jev)** - Jev with explanations  
  <sub>2 stars · Python · updated 2026-09-29</sub>
- **[yzyialy/crush-monitor](https://github.com/yzyialy/crush-monitor)** - 本机运行的中文聊天分析工具：Jev 逐句观察情绪与意图 + DeepSeek 解释，数字全部由程序计算，数据只存在本机  
  <sub>2 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[imendezval/JevResearch](https://github.com/imendezval/JevResearch)** - A modular AutoML framework that uses Jev as a fast decision controller for experiment selection, with optional classical optimizers and autoregressive LLM escalation for open-ended search.  
  <sub>1 stars · Python · updated 2026-09-29</sub>
- **[makefinks/jev-feed-filter](https://github.com/makefinks/jev-feed-filter)** - Smart, dynamic AI filtering for X and YouTube feeds using Jev  
  <sub>1 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[mrmt/elevator-three](https://github.com/mrmt/elevator-three)** - Jev に判断を任せる自動生成のエレクトロの楽器  
  <sub>1 stars · HTML · MIT · updated 2026-11-21</sub>
- **[patelvishwa112/jev-system-one-rlcd](https://github.com/patelvishwa112/jev-system-one-rlcd)** - Jev System One AI & RLCD Reproduction Engine: Sub-70ms Calibrated Decisions with SmolLM-135M and 0 Output Tokens  
  <sub>1 stars · HTML · updated 2026-09-21</sub>
- **[schalkneethling/semantic-lint](https://github.com/schalkneethling/semantic-lint)** - An experiment with semantic code linting using Jev from TypeSafe AI  
  <sub>1 stars · TypeScript · MIT · updated 2026-12-16</sub>
- **[TheHazeEffect/jev-world-map](https://github.com/TheHazeEffect/jev-world-map)** - Ask a yes/no question about every country and watch Jev (TypeSafe's System One model) answer it on a live D3 map. Cloudflare Workers + Workers AI.  
  <sub>1 stars · JavaScript · MIT · updated 2026-11-26</sub>
- **[willfish/pi-observational-memory-jev](https://github.com/willfish/pi-observational-memory-jev)** - Jev decides what to keep. Compaction never rewrites the transcript.  
  <sub>1 stars · TypeScript · MIT · updated 2026-12-16</sub>
- **[aktersnurra/jev.ex](https://github.com/aktersnurra/jev.ex)** - No description provided.  
  <sub>0 stars · Elixir · updated 2026-09-26</sub>
- **[andre-morise/jev-bot](https://github.com/andre-morise/jev-bot)** - JEV-powered market decision bot for stocks, crypto and memes. State in, a typed BUY/SELL/HOLD/AVOID out, paper by default.  
  <sub>0 stars · updated 2026-09-22</sub>
- **[colbyford/jev-binder-classification](https://github.com/colbyford/jev-binder-classification)** - Zero-Shot Classification of Protein Binders with Jev  
  <sub>0 stars · Jupyter Notebook · updated 2026-09-21</sub>
- **[DinithKumudika/ai-email-classifier](https://github.com/DinithKumudika/ai-email-classifier)** - M@iLi - An Intelligent email management for businesses in AI era  
  <sub>0 stars · TypeScript · updated 2026-10-01</sub>
- **[JacobLinCool/jev-ai-detector](https://github.com/JacobLinCool/jev-ai-detector)** - A small AI-text taste detector for Traditional Chinese (zh-TW) and English, built on Jev.  
  <sub>0 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[koki-develop/fizzbuzz-jev](https://github.com/koki-develop/fizzbuzz-jev)** - FizzBuzz powered by Jev, TypeSafe AI's System One model.  
  <sub>0 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[lgraubner/jev-lang](https://github.com/lgraubner/jev-lang)** - A small web app that identifies the predominant language in a text sample via Jev from TypeSafe AI  
  <sub>0 stars · Python · updated 2026-09-20</sub>
- **[longspeed/Jev](https://github.com/longspeed/Jev)** - No description provided.  
  <sub>0 stars · JavaScript · updated 2026-10-03</sub>
- **[markus-tobler/jev-custom-connector](https://github.com/markus-tobler/jev-custom-connector)** - Power Platform custom connectors Microsoft's Decision 1.1. and TypeSafe's Jev model.  
  <sub>0 stars · C# · MIT · updated 2026-12-13</sub>
- **[markus-tobler/model-one-connectors](https://github.com/markus-tobler/model-one-connectors)** - Power Platform custom connectors Microsoft's Decision 1.1. and TypeSafe's Jev model.  
  <sub>0 stars · C# · MIT · updated 2026-12-13</sub>
- **[MayankBansal12/game-theory-with-jev](https://github.com/MayankBansal12/game-theory-with-jev)** - jev plays into the prisoner’s dilemma: 40 matches against 8 opponents  
  <sub>0 stars · TypeScript · updated 2026-09-24</sub>
- **[mcembalest/sys1](https://github.com/mcembalest/sys1)** - System One compatible API for open decision models in Rust (based on alvarobartt/sys1)  
  <sub>0 stars · Rust · updated 2026-09-23</sub>
- **[nishioka-shinji/jev-edgar](https://github.com/nishioka-shinji/jev-edgar)** - Does Jev, a System One model returning calibrated probabilities, say anything useful about an earnings release before the market prices it?  
  <sub>0 stars · Python · updated 2026-09-18</sub>
- **[OuchengLiu/Jev-Game-Theory-Arena](https://github.com/OuchengLiu/Jev-Game-Theory-Arena)** - Play poker, liar's dice, prisoner's dilemma and more against Jev, TypeSafe's System One model. It reads the situation and returns a probability for each legal move: a live mixed strategy. Bilingual EN/中文, runs in the browser. Educational, no real money.  
  <sub>0 stars · JavaScript · updated 2026-10-03</sub>
- **[sfriedowitz/toy-jev](https://github.com/sfriedowitz/toy-jev)** - Toy implementation of a Jev-like model.  
  <sub>0 stars · Python · updated 2026-09-20</sub>
- **[szafar-7101/reclaim](https://github.com/szafar-7101/reclaim)** - Confidence-gated disk space recovery for macOS developers. Five-agent pipeline using TypeSafe AI's Jev model to decide what's safe to delete — calibrated probability instead of hardcoded path regex.  
  <sub>0 stars · TypeScript · MIT · updated 2026-09-24</sub>
- **[TheWebDevel/jev-fanout](https://github.com/TheWebDevel/jev-fanout)** - Does asking Jev more questions in one call change its answers? 250 calls measuring TypeSafe's speculative fan-out pattern and whether Jev is deterministic.  
  <sub>0 stars · Python · MIT · updated 2026-09-20</sub>
- **[Zayan-droid/Jev](https://github.com/Zayan-droid/Jev)** - Calibrated single-pass decision model: typed yes/no, choice and score questions answered with probability distributions. ModernBERT encoder, segment-masked packing, full MLOps stack.  
  <sub>0 stars · Python · MIT · updated 2026-10-27</sub>
- **[ztanruan/JevPlane](https://github.com/ztanruan/JevPlane)** - An audited decision control plane for Gemini agents. Use Jev to route models, preflight prompts and tool evaluate agent runs with Google ADC, structured reports, and hash-chained traces.calls, select bounded context, and  
  <sub>0 stars · Python · updated 2026-09-22</sub>

### Everything else

- **[Finderchangchang/jev-chat-JARVIS](https://github.com/Finderchangchang/jev-chat-JARVIS)** - The chat decision assistant: before you reply, Jev reads the chat, judges intent and risk, and drafts replies you fill in with one tap. You press send. Android · Windows · macOS · iOS | 聊天辅助决策工具：先看懂对方再回复，发不发由你。  
  <sub>8723 stars · Kotlin · MIT · updated 2026-11-05</sub>
- **[tamaratran/fast-jev-compaction](https://github.com/tamaratran/fast-jev-compaction)** - Claude Code plugin that replaces the compaction summary with Jev decisions: every tool call and result is scored in one fast request, stale ones are dropped or truncated, everything kept stays verbatim.  
  <sub>8079 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[realZachi/pg-jev](https://github.com/realZachi/pg-jev)** - Ask your Postgres tables questions in plain language. A PostgreSQL extension powered by TypeSafe's Jev.  
  <sub>1395 stars · Shell · updated 2026-10-06</sub>
- **[awlevin/typesafe-computer-use](https://github.com/awlevin/typesafe-computer-use)** - Computer use for about $0.0002 a step: OCR the screen, classify the next action with TypeSafe, click. macOS.  
  <sub>1338 stars · Python · MIT · updated 2026-09-29</sub>
- **[jev-chat/jev-chat-windows](https://github.com/jev-chat/jev-chat-windows)** - JevChat-Windows：聊天窗口旁挂的回复辅助。窗口截图 + 本地离线 OCR 读对方消息 → Jev 判断意图 → 3 条候选一键填入，发送永远手动  
  <sub>924 stars · Python · updated 2026-09-28</sub>
- **[rmalde/minecraft-agent](https://github.com/rmalde/minecraft-agent)** - Astra planner and JEV controller for Minecraft, with native recording, tested routes, and run verification.  
  <sub>615 stars · JavaScript · updated 2026-09-20</sub>
- **[superagents-lab/jev-search](https://github.com/superagents-lab/jev-search)** - Search the web with TypeSafe's Jev: source selection, query understanding and relevance ranking. Built with Search1API.  
  <sub>569 stars · TypeScript · MIT · updated 2026-11-26</sub>
- **[kyotofin/tax-doc-classifier](https://github.com/kyotofin/tax-doc-classifier)** - Tax document page classifier built on Jev decisions. 100% strict accuracy across 261 IRS forms, ~$0.001 per page.  
  <sub>522 stars · TypeScript · Apache-2.0 · updated 2026-09-29</sub>
- **[mohsen1/llm-debugger-vscode-extension](https://github.com/mohsen1/llm-debugger-vscode-extension)** - VSCode extension that demonstrates the use of large language models (LLMs) for active debugging of programs  
  <sub>361 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[brianbell-x/codehygiene](https://github.com/brianbell-x/codehygiene)** - A tiny system one model for code readability and hygiene.  
  <sub>315 stars · Python · MIT · updated 2026-12-03</sub>
- **[RomanSlack/jev-drone](https://github.com/RomanSlack/jev-drone)** - Camera-only autonomous drone in MuJoCo with a small judgment model (TypeSafe Jev) in the loop at 2.5Hz  
  <sub>307 stars · Python · MIT · updated 2026-09-24</sub>
- **[disler/ten-levels-of-jev](https://github.com/disler/ten-levels-of-jev)** - Ten levels of Jev, from one smart if statement to a coding agent that reaches for Jev on its own  
  <sub>280 stars · TypeScript · MIT · updated 2026-09-27</sub>
- **[Devin-AXIS/jev-dsh-decision](https://github.com/Devin-AXIS/jev-dsh-decision)** - Jev DSH 决策引擎｜面向 Agent Harness 的结构化决策插件。原生支持 DeepSeek Harness，通过 iPolloWork 支持 OpenCode、Codex Harness。  
  <sub>276 stars · JavaScript · updated 2026-09-20</sub>
- **[brainstormity/Jev-X-Sentiment-Analysis](https://github.com/brainstormity/Jev-X-Sentiment-Analysis)** - An on-demand crypto market intelligence and decision-support terminal powered by TypeSafe AI's System One model  
  <sub>243 stars · Python · MIT · updated 2026-10-21</sub>
- **[Liyucheng1997/332_lab-jev-chat](https://github.com/Liyucheng1997/332_lab-jev-chat)** - Jev Chat Assistant for Windows - 电脑版微信意图判断与 DeepSeek 建议回复  
  <sub>177 stars · Kotlin · MIT · updated 2026-09-21</sub>
- **[tamaratran/jev-pruner](https://github.com/tamaratran/jev-pruner)** - Claude Code plugin: trim long Bash output with TypeSafe Jev before the model sees it  
  <sub>172 stars · TypeScript · MIT · updated 2026-09-30</sub>
- **[VectifyAI/jev-doc-search](https://github.com/VectifyAI/jev-doc-search)** - Long-document search with Jev and PageIndex  
  <sub>172 stars · Python · Apache-2.0 · updated 2026-10-03</sub>
- **[uehaj/jev-semgrep](https://github.com/uehaj/jev-semgrep)** - grep by meaning, across languages. TypeSafe Jev scores every line against a meaning; combine meanings with AND/OR/NOT. 意味で探す grep。日本語で英語を、英語で日本語を検索できる  
  <sub>158 stars · JavaScript · updated 2026-11-11</sub>
- **[Shanghua-Gao/RSI-Jev](https://github.com/Shanghua-Gao/RSI-Jev)** - Typed-decision models (noul / choice / score) trained by a self-improving loop of AI agents — checkpoints, the code that produced them, and every version that failed.  
  <sub>153 stars · HTML · MIT · updated 2026-12-11</sub>
- **[wquguru/dasheng](https://github.com/wquguru/dasheng)** - 大声读 — R2T2 流式 ASR 听，Jev 逐词判，英文朗读评分  
  <sub>148 stars · JavaScript · updated 2026-12-12</sub>
- **[savka777/jev-use](https://github.com/savka777/jev-use)** - Say it, and your Mac does it. A computer-use harness on Jev that reads the screen through Accessibility. Fast, no vision model  
  <sub>135 stars · Swift · MIT · updated 2026-09-21</sub>
- **[trungdq88/youtube-sponsor-detection](https://github.com/trungdq88/youtube-sponsor-detection)** - Detect youtube sponsor segment with live audio and transcript powered by Jev  
  <sub>119 stars · JavaScript · updated 2026-09-18</sub>
- **[charlesdove977/claude-x-jev](https://github.com/charlesdove977/claude-x-jev)** - Fast, cheap, typed decisions for Claude Code. Jev (TypeSafe's decision model on OpenRouter) sorts, checks, scores, gates and verifies at 0.3s and a fraction of a cent per item. Claude keeps the reading, writing and judgment.  
  <sub>105 stars · Python · MIT · updated 2026-10-23</sub>
- **[kyle-pena-nlp/jevchat](https://github.com/kyle-pena-nlp/jevchat)** - Turns Jev into a chatbot  
  <sub>104 stars · Python · updated 2026-09-20</sub>
- **[YongLD/Multi-UAV-JEV](https://github.com/YongLD/Multi-UAV-JEV)** - Camera-observed UAV pursuit in MuJoCo with Jev decisions, RGB/depth HUD, replay and episode collection.  
  <sub>98 stars · Python · Apache-2.0 · updated 2026-10-13</sub>
- **[tomerglick57/Jevstiller](https://github.com/tomerglick57/Jevstiller)** - Distill a repeated Jev classification task into a local model, on the fly — same answers, your hardware.  
  <sub>96 stars · Python · Apache-2.0 · updated 2026-12-15</sub>
- **[zadescoxp/Jev-Trades](https://github.com/zadescoxp/Jev-Trades)** - Trading bot with the all new TypeSafe AI's first system one model named as Jev  
  <sub>92 stars · Python · Apache-2.0 · updated 2026-09-25</sub>
- **[AustinAWay/Working-Memory-Jev](https://github.com/AustinAWay/Working-Memory-Jev)** - No description provided.  
  <sub>86 stars · Python · updated 2026-12-04</sub>
- **[soloiaros/archies-appstore-lookup](https://github.com/soloiaros/archies-appstore-lookup)** - Natural language Jev-powered AppStore indexing tool: describe an ambiguous feature of an app, get and research matching apps from the US top-charts. Ideal for solo developers doing market research.  
  <sub>83 stars · TypeScript · MIT · updated 2026-11-30</sub>
- **[yikangy873-gif/jev-desktop](https://github.com/yikangy873-gif/jev-desktop)** - TypeSafe Jev action selection inside Codex Computer Use  
  <sub>79 stars · JavaScript · MIT · updated 2026-10-22</sub>
- **[alanhuangyoo/wev](https://github.com/alanhuangyoo/wev)** - OpenJev: open-source, local alternative to Jev. System-One decision models: typed questions in, calibrated probabilities out; general decisions and browser-agent steps.  
  <sub>77 stars · Python · Apache-2.0 · updated 2026-10-09</sub>
- **[mattt/AnyDecisionModel](https://github.com/mattt/AnyDecisionModel)** - A Swift package for typed decisions from language models (probabilities, choices, and scores), with support for local MLX models and the TypeSafe Jev API.  
  <sub>69 stars · Swift · Apache-2.0 · updated 2026-12-19</sub>
- **[keeltrace/hermes-jev](https://github.com/keeltrace/hermes-jev)** - Nerve is a supervisory nervous system for Hermes agents, adding typed System One decisions, ranking, verification, token-aware oversight, and an opt-in tool gate powered by TypeSafe Jev or Open Source Laya  
  <sub>65 stars · Python · MIT · updated 2026-10-25</sub>
- **[obie/ruby_decision_model](https://github.com/obie/ruby_decision_model)** - Ruby client for decision models such as Typesafe Jev  
  <sub>62 stars · Ruby · MIT · updated 2026-10-12</sub>
- **[Mushroom-Systems/lichen-v1](https://github.com/Mushroom-Systems/lichen-v1)** - A local, API-compatible replacement for Jev, TypeSafe's System One model  
  <sub>59 stars · Python · MIT · updated 2026-09-30</sub>
- **[Nisaka520/JevGuide](https://github.com/Nisaka520/JevGuide)** - 弦外之音 —— 微信聊天里的关系进展助手：读屏（无障碍树 / 截屏视觉）→ Jev 判读 + 攻略度 → 聊天模型出 3 条候选回复，攻略度常驻挂在屏幕上。不改微信、不发消息、不注入点击。  
  <sub>57 stars · Kotlin · MIT · updated 2026-11-04</sub>
- **[tsale/jevline](https://github.com/tsale/jevline)** - Jevline: start from one confirmed-malicious process; Jev links the rest of the incident into a timeline, execution chain and evidence table.  
  <sub>57 stars · TypeScript · MIT · updated 2026-12-18</sub>
- **[RafalWilinski/vibecheck](https://github.com/RafalWilinski/vibecheck)** - Chrome extension: vibe-check your X posts with TypeSafe's Jev before you hit Post  
  <sub>50 stars · JavaScript · updated 2026-09-20</sub>
- **[yzfly/edgejev](https://github.com/yzfly/edgejev)** - 离线可用的本地类型化决策：4 核 CPU 单题 15.6ms。Local & offline Jev / System One inference on CPU — ONNX + INT8, no torch at runtime. 支持 laya / kev / PlayJev  
  <sub>49 stars · Python · updated 2026-11-01</sub>
- **[nomanjack/smart-paste](https://github.com/nomanjack/smart-paste)** - A Clipboard chrome extension powered by Jev by TypeSafe. It simplifies pasting text into forms by reading what's in the clipboard and the page's context to find what part of the clipboard content belongs in each field and paste accordingly.  
  <sub>45 stars · JavaScript · MIT · updated 2026-09-19</sub>
- **[bytelabs-oss/clash-jev](https://github.com/bytelabs-oss/clash-jev)** - A Clash Royale bot with no trained policy: Jev (TypeSafe System One) makes every decision from the live game state  
  <sub>42 stars · Python · MIT · updated 2026-10-14</sub>
- **[anpicasso/hermes-jev-approvals](https://github.com/anpicasso/hermes-jev-approvals)** - TypeSafe Jev as the reviewer for Hermes Agent smart command approvals. 8.7x faster, 4.4x fewer prompts, measured on 153 real commands. Approvals only.  
  <sub>40 stars · Python · MIT · updated 2026-12-08</sub>
- **[dannote/jev](https://github.com/dannote/jev)** - TypeSafe Jev for OTP: reply to Jev from a GenServer and pattern match on its answer  
  <sub>40 stars · Elixir · MIT · updated 2026-09-26</sub>
- **[safzanpirani/pi-jev-skill-picker](https://github.com/safzanpirani/pi-jev-skill-picker)** - Rank Pi Agent Skills for the current task with TypeSafe Jev  
  <sub>39 stars · TypeScript · MIT · updated 2026-10-21</sub>
- **[DanRWilloughby/snifftest](https://github.com/DanRWilloughby/snifftest)** - A prose linter that sniffs out AI writing tells. Zero dependencies, countable rules plus one judgment model.  
  <sub>38 stars · TypeScript · MIT · updated 2026-12-21</sub>
- **[AlbionaHoti/refgarden](https://github.com/AlbionaHoti/refgarden)** - A spatial reference explorer for creators. Local Jev query choices, metadata highlights and source-linked collections.  
  <sub>37 stars · TypeScript · MIT · updated 2026-09-19</sub>
- **[madisonrickert/jev-permission-gate](https://github.com/madisonrickert/jev-permission-gate)** - A Claude Code mod that uses TypeSafe's Jev to decide auto mode tool calls. 2x faster than the built-in classifier on the calls it decides.  
  <sub>36 stars · TypeScript · MIT · updated 2026-10-25</sub>
- **[jev-sec/jev-ids](https://github.com/jev-sec/jev-ids)** - Blazing-Fast Token-Efficient Intrusion Detection System (IDS) based on TypeSafe's Jev.  
  <sub>35 stars · Python · MIT · updated 2026-12-08</sub>
- **[wobsoriano/is-jeven](https://github.com/wobsoriano/is-jeven)** - Is it even? Ask Jev.  
  <sub>34 stars · JavaScript · MIT · updated 2026-09-23</sub>
- **[0x7067/claude-jev](https://github.com/0x7067/claude-jev)** - Claude Code plugin: Jev for rule checks, verbatim compaction, and prompt routing  
  <sub>29 stars · TypeScript · MIT · updated 2026-10-17</sub>
- **[yinhong-zhou/jevdo](https://github.com/yinhong-zhou/jevdo)** - Just Jev it. A Jev-first agent loop with reusable actions for DeepSeek Harness.  
  <sub>29 stars · TypeScript · MIT · updated 2026-10-03</sub>
- **[brianhong-dev/omo-jev-plugin](https://github.com/brianhong-dev/omo-jev-plugin)** - Jev-powered decision support for OmO and senpi agents  
  <sub>28 stars · TypeScript · MIT · updated 2026-10-06</sub>
- **[ilyamk/jev-gmail-ai-spam-filter-and-labeling](https://github.com/ilyamk/jev-gmail-ai-spam-filter-and-labeling)** - JevMail - Self-hosted AI email classifier for Gmail powered by Jev. Create custom labels, organize your inbox, and filter spam with confidence and cost controls.  
  <sub>27 stars · JavaScript · MIT · updated 2026-11-11</sub>
- **[pengchujin/ad-radar](https://github.com/pengchujin/ad-radar)** - 开源浏览器插件：在小红书、微博、X、知乎上按关键词和博主折叠内容；用你自己的 Jev API key 识别广告、AI、军事、政治等话题。  
  <sub>26 stars · JavaScript · MIT · updated 2026-09-22</sub>
- **[wuxie888/jev-yaba-wechat](https://github.com/wuxie888/jev-yaba-wechat)** - 微信里的话不知道怎么接？macOS 悬浮聊天助手：识别消息意图与沟通风险，GPT 生成多种话术，Jev 评估候选，一键填入微信。话我帮你想，发送你来定。  
  <sub>26 stars · Python · MIT · updated 2026-09-22</sub>
- **[goodrahstar/jev-column-race](https://github.com/goodrahstar/jev-column-race)** - Jev vs Gemini 3.8 Flash: labelling 1,000 app reviews, 4.1× faster and 7× cheaper  
  <sub>25 stars · JavaScript · MIT · updated 2026-09-17</sub>
- **[parth-kp/jev-mail-classifier](https://github.com/parth-kp/jev-mail-classifier)** - Classify your inbox with Jev (TypeSafe's System One model) — tag, move, flag, and notify, all config-driven.  
  <sub>25 stars · Python · MIT · updated 2026-09-20</sub>
- **[shibing624/train-jev](https://github.com/shibing624/train-jev)** - Train JEV-style System 1 decision models on Qwen3.5 and Qwen3.8-27B: 24-slot decision head, KL distillation, calibration and serving. 在 Qwen 上训练 JEV 风格的 System 1 决策模型。  
  <sub>25 stars · Python · Apache-2.0 · updated 2026-10-23</sub>
- **[VizuaraAI/system-one-from-scratch](https://github.com/VizuaraAI/system-one-from-scratch)** - Rebuild of CLM-8B, an open System One model, for a live workshop: training pipeline, measured results and playable demos  
  <sub>25 stars · Python · Apache-2.0 · updated 2026-11-06</sub>
- **[ZeroTang05/Situation-Puzzle](https://github.com/ZeroTang05/Situation-Puzzle)** - 这是 Jev 海龟汤 — 一款基于 Jev 模型打造的开源海龟汤情境猜谜游戏。每一道「是 / 否 / 无关」的判断，都由 Jev 现场推理；每一次「还原真相」的内容，都由 Jev 给出判断。没有预设脚本，只有会思考的 Jev，和一款"活"过来的海龟汤。UGC 内容支持，题库因你而丰富。  
  <sub>25 stars · TypeScript · updated 2026-12-20</sub>
- **[ronibandini/JevWiFiAnalyzer-](https://github.com/ronibandini/JevWiFiAnalyzer-)** - WiFi Analyzer with Jev AI  
  <sub>24 stars · Python · GPL-3.0 · updated 2026-10-06</sub>
- **[sgstq0811/VerdictAD-Jev-AD](https://github.com/sgstq0811/VerdictAD-Jev-AD)** - Jev for Anomaly Detection: Training-Free Few-Shot Industrial Anomaly Detection via Decision-Guided Refinement (VerdictAD).  
  <sub>23 stars · Python · Apache-2.0 · updated 2026-11-18</sub>
- **[vinilana/live-jev](https://github.com/vinilana/live-jev)** - 2D autonomous car simulation in the browser, driven by TypeSafe's Jev decision model  
  <sub>22 stars · JavaScript · updated 2026-09-18</sub>
- **[Qew7/jev-feels](https://github.com/Qew7/jev-feels)** - Semantic decisions as ordinary Ruby #feels?, #decide, #score, Rails validations and pattern matching powered by Jev  
  <sub>21 stars · Ruby · MIT · updated 2026-10-12</sub>
- **[KranzL/Jevflake](https://github.com/KranzL/Jevflake)** - Ask TypeSafe's Jev decision model questions about your data from inside Snowflake. dbt package plus a Terraform module.  
  <sub>20 stars · Python · MIT · updated 2026-09-27</sub>
- **[ysu7120-lab/Jev-Agent-auto-ocastration](https://github.com/ysu7120-lab/Jev-Agent-auto-ocastration)** - JAO - Jev Agent Auto-Orchestration: Korean-first intent routing standard and Claude Code plugin that decides where each request runs, on which model tier and at what effort  
  <sub>20 stars · TypeScript · MIT · updated 2026-12-21</sub>
- **[ysu7120-lab/Jev-Agent-auto-Orchestration](https://github.com/ysu7120-lab/Jev-Agent-auto-Orchestration)** - JAO - Jev Agent Auto-Orchestration: Korean-first intent routing standard and Claude Code plugin that decides where each request runs, on which model tier and at what effort  
  <sub>20 stars · TypeScript · MIT · updated 2026-12-21</sub>
- **[yushen100/wechat-jev-assistant](https://github.com/yushen100/wechat-jev-assistant)** - Windows 微信对话分析助手：本地读取、脱敏、TypeSafe Jev 判断与加密历史  
  <sub>20 stars · Python · updated 2026-12-21</sub>
- **[Aimark-dai/jev-chat-windows-deepseek-jev](https://github.com/Aimark-dai/jev-chat-windows-deepseek-jev)** - DeepSeek + TypeSafe JEV 微信回复助手：Windows 正式版、Apple Silicon macOS 预览版；本地 OCR 与人工可控回复  
  <sub>19 stars · Python · updated 2026-09-23</sub>
- **[ehui1226/hookmeter-jev](https://github.com/ehui1226/hookmeter-jev)** - ⚡ Millisecond-level Viral Hook Telemetry & Co-pilot for Social Media (Chrome Extension + JEV System 1)  
  <sub>19 stars · HTML · MIT · updated 2026-09-21</sub>
- **[ZephyrDeng/ego-jev](https://github.com/ZephyrDeng/ego-jev)** - ego lite skill — each DOM step decided in ~0.4s, no LLM turn  
  <sub>19 stars · TypeScript · MIT · updated 2026-10-23</sub>
- **[markusbug/jevymarket](https://github.com/markusbug/jevymarket)** - Polymarket trading bot driven by Jev (TypeSafe AI) via OpenRouter  
  <sub>18 stars · Python · MIT · updated 2026-09-20</sub>
- **[hybridgroup/jeyzma](https://github.com/hybridgroup/jeyzma)** - Go make a decision! Run System One models, 100% local in your browser using WebAssembly written in Go.  
  <sub>17 stars · JavaScript · updated 2026-12-16</sub>
- **[mrubens/jevcraft](https://github.com/mrubens/jevcraft)** - Jev-powered Minecraft bot  
  <sub>17 stars · JavaScript · MIT · updated 2026-11-12</sub>
- **[emirbartu/opencode-system-one](https://github.com/emirbartu/opencode-system-one)** - Jev for every agentic development workflow — the System One decision model wired into whatever harness an agent codes in: OpenCode today, Claude Code and Hermes adapters next.  
  <sub>15 stars · TypeScript · MIT · updated 2026-10-08</sub>
- **[jerryfane/omp-jev-compaction](https://github.com/jerryfane/omp-jev-compaction)** - Drop stale tool output from your omp agent's context before every request: verbatim, recoverable, scored by TypeSafe's Jev.  
  <sub>15 stars · TypeScript · MIT · updated 2026-11-25</sub>
- **[jon-devlapaz/jev-me](https://github.com/jon-devlapaz/jev-me)** - Grill-me with Jev optional each turn  
  <sub>15 stars · MIT · updated 2026-09-19</sub>
- **[KiritoKing/midscene-jev-runner](https://github.com/KiritoKing/midscene-jev-runner)** - Community-maintained JEV runner integration for Midscene Test  
  <sub>15 stars · TypeScript · MIT · updated 2026-11-11</sub>
- **[overbit/fast-jev-compaction-opencode](https://github.com/overbit/fast-jev-compaction-opencode)** - JEV-guided context compaction for OpenCode. Prune stale tool history instead of rewriting conversations with an LLM.  
  <sub>15 stars · TypeScript · MIT · updated 2026-10-26</sub>
- **[chl-5g/QuantLLM](https://github.com/chl-5g/QuantLLM)** - QuantLLM — A股量化多 Agent 交易系统  
  <sub>14 stars · Python · updated 2026-09-21</sub>
- **[cyberofficial/dsh-plugin-jev](https://github.com/cyberofficial/dsh-plugin-jev)** - No description provided.  
  <sub>14 stars · JavaScript · updated 2026-10-07</sub>
- **[epergaboni/jevseo](https://github.com/epergaboni/jevseo)** - Typed SEO, AEO and GEO judgments powered by Jev, a System One decision model. Code owns the rules, the model owns the meaning.  
  <sub>14 stars · TypeScript · MIT · updated 2026-09-21</sub>
- **[judoaseeta/duckdb-jev](https://github.com/judoaseeta/duckdb-jev)** - Ask your DuckDB tables questions in plain language. A DuckDB port of pg-jev, powered by TypeSafe's Jev.  
  <sub>14 stars · C++ · MIT · updated 2026-09-21</sub>
- **[ajensenwaud/hermes-jev-plugin](https://github.com/ajensenwaud/hermes-jev-plugin)** - TypeSafe Jev (System One) decision tools for Hermes Agent: jev_check / jev_route / jev_score / jev_evaluate  
  <sub>13 stars · Python · MIT · updated 2026-09-19</sub>
- **[bohutang/sift](https://github.com/bohutang/sift)** - Chrome extension that labels every post on X (Substance · Humor · Chit-chat · Promo · Junk · AI-written) with TypeSafe Jev, and hides the ones you don't want.  
  <sub>13 stars · JavaScript · MIT · updated 2026-09-26</sub>
- **[darwintechlab/openjev](https://github.com/darwintechlab/openjev)** - OpenJev: An Opencode plugin that replaces text-generation decisions with Jev (TypeSafe System One).  
  <sub>13 stars · JavaScript · MIT · updated 2026-12-19</sub>
- **[HorusJiang/dsh-jev-tools](https://github.com/HorusJiang/dsh-jev-tools)** - Jev judgment, not generation: prune long tool output, screen fetched pages for injected instructions, and gate completion claims inside DeepSeek Harness.  
  <sub>13 stars · TypeScript · MIT · updated 2026-12-19</sub>
- **[HyunjunJeon/pi-quiet-ask](https://github.com/HyunjunJeon/pi-quiet-ask)** - TypeSafe Jev as the pi coding agent's quiet decision layer  
  <sub>13 stars · TypeScript · MIT · updated 2026-09-18</sub>
- **[joelhooks/pi-fast-jev-compaction](https://github.com/joelhooks/pi-fast-jev-compaction)** - Pi extension: verbatim context compaction with TypeSafe Jev decisions  
  <sub>13 stars · TypeScript · MIT · updated 2026-12-09</sub>
- **[virolea/lintus](https://github.com/virolea/lintus)** - A linter whose rules are written in plain language.  
  <sub>13 stars · Rust · MIT · updated 2026-11-16</sub>
- **[vivekkalyanarangan30/how-jev-works](https://github.com/vivekkalyanarangan30/how-jev-works)** - No description provided.  
  <sub>13 stars · Python · updated 2026-10-05</sub>
- **[MarissaFamularo/citation-verifier](https://github.com/MarissaFamularo/citation-verifier)** - Check whether each cited paper supports the sentence citing it. Claude proves the quote, TypeSafe's Jev scores it, a human decides.  
  <sub>12 stars · JavaScript · MIT · updated 2026-12-21</sub>
- **[pambrose/jev4k](https://github.com/pambrose/jev4k)** - A Kotlin Multiplatform DSL and client for TypeSafe's Jev model  
  <sub>12 stars · Kotlin · Apache-2.0 · updated 2026-12-20</sub>
- **[Ryu0118/jev-sim-use](https://github.com/Ryu0118/jev-sim-use)** - 📱 Reach any screen with sim-use at Jev speed  
  <sub>12 stars · Swift · MIT · updated 2026-10-25</sub>
- **[zhongpei/jev-chat-jarvis](https://github.com/zhongpei/jev-chat-jarvis)** - 装在手机上的对话副驾：在微信 / QQ / X / 飞书里读懂对方、给出候选回复、一键填入输入框，发不发由你。非侵入，只读屏幕，不 hook 不改包。  
  <sub>12 stars · MIT · updated 2026-09-22</sub>
- **[Elue-dev/jev_elixir](https://github.com/Elue-dev/jev_elixir)** - jev_elixir is a small, idiomatic interface for making typed decisions with Jev. It exposes application-level functions such as Jev.ask?/2 and Jev.analyze/3, while provider adapters handle the external API wire format.  The first release supports TypeSafe's System One API and OpenRouter's Decisions API. Both providers support all three System One qu  
  <sub>11 stars · Elixir · MIT · updated 2026-09-21</sub>
- **[gtaras7/typesafe-jev](https://github.com/gtaras7/typesafe-jev)** - Screen a folder of CVs with the TypeSafe Jev decision model: typed judgments, an editable policy, free re-scoring.  
  <sub>11 stars · TypeScript · MIT · updated 2026-10-02</sub>
- **[iefnaf/pi-jev](https://github.com/iefnaf/pi-jev)** - Pi extension suite powered by Jev: selective context compaction and model routing  
  <sub>11 stars · TypeScript · MIT · updated 2026-09-20</sub>
- **[IzumiSatoshi/vox-arcana](https://github.com/IzumiSatoshi/vox-arcana)** - Voice-cast magic arena game. Speak or type incantations, powered by Jev, with local interpretation options.  
  <sub>11 stars · JavaScript · MIT · updated 2026-09-27</sub>
- **[manifoldor/xtags](https://github.com/manifoldor/xtags)** - 在 X 的时间线上，给每条帖子标出它想让你干什么。判断来自 Jev，一个只返回概率、不生成文本的模型。  
  <sub>11 stars · HTML · MIT · updated 2026-10-16</sub>
- **[Noe1120/jev-advisor](https://github.com/Noe1120/jev-advisor)** - A private, local decision-advice Skill for Codex that ranks tool choices, estimates risks, guides recovery, and checks completion evidence.  
  <sub>11 stars · Python · MIT · updated 2026-09-24</sub>
- **[robertogallea/laravel-judgment](https://github.com/robertogallea/laravel-judgment)** - Judgment as a first-class Laravel primitive: probabilistic assessments with deterministic decisions, powered by Jev.  
  <sub>11 stars · PHP · updated 2026-09-26</sub>
- **[SoundBlaster/SwiftJev](https://github.com/SoundBlaster/SwiftJev)** - Swift framework to access Jev System One model by TypeSafe.ai  
  <sub>11 stars · Swift · Apache-2.0 · updated 2026-10-27</sub>
- **[steven-shoemaker/hunch](https://github.com/steven-shoemaker/hunch)** - Ask Jev over columns of data: closed-set questions, cached and joined back.  
  <sub>11 stars · Python · MIT · updated 2026-09-22</sub>
- **[Ayushmaniar/jev-voice-computer-use-windows](https://github.com/Ayushmaniar/jev-voice-computer-use-windows)** - Jev voice-controlled computer use: hold a key, speak, and Jev operates your apps. Windows today; macOS, Linux and Android ports welcome.  
  <sub>10 stars · Python · MIT · updated 2026-09-26</sub>
- **[dannote/jev_nx](https://github.com/dannote/jev_nx)** - Open decision models as a Jev backend, running in-process on Nx  
  <sub>10 stars · Elixir · Apache-2.0 · updated 2026-09-23</sub>
- **[f-lombardo/jev-php](https://github.com/f-lombardo/jev-php)** - A PHP library to connect to TypeSafe JEV APIs  
  <sub>10 stars · PHP · LGPL-2.1 · updated 2026-11-22</sub>
- **[GuSheng107/helpme-Jev](https://github.com/GuSheng107/helpme-Jev)** - HelpMe JEV —— JEV 决策工作台：JEV 出决策、LLM 做表达、用户拍板（聊天副驾 + 通用决策）  
  <sub>10 stars · Python · AGPL-3.0 · updated 2026-10-13</sub>
- **[NodarDavituri/fast-compact](https://github.com/NodarDavituri/fast-compact)** - /fc for Claude Code: shrink old tool output in about a second — Jev keeps what's still needed, every cut saved to a file. Your /compact stays untouched.  
  <sub>10 stars · TypeScript · MIT · updated 2026-12-06</sub>
- **[poiuyjie/jev_project_context](https://github.com/poiuyjie/jev_project_context)** - Evidence-first long-term experiment memory skill for AI coding agents, with optional Jev decision-model layers  
  <sub>10 stars · Python · MIT · updated 2026-09-22</sub>
- **[rthomas24/jev-realtime-trading](https://github.com/rthomas24/jev-realtime-trading)** - Desktop app for paper-trading stocks and crypto on live prices, with TypeSafe's Jev making the calls and your stops, targets and limits enforced in code. Windows and macOS; never touches real money.  
  <sub>10 stars · TypeScript · MIT · updated 2026-09-27</sub>
- **[scale-venture-partners/riff](https://github.com/scale-venture-partners/riff)** - A small, fast prose linter: ruff-style rule codes for writing, backed by TypeSafe's Jev model  
  <sub>10 stars · Python · MIT · updated 2026-12-16</sub>
- **[AbdelStark/heist-one](https://github.com/AbdelStark/heist-one)** - Observable browser stealth game: Jev makes typed guard judgments while deterministic code owns the world.  
  <sub>9 stars · TypeScript · MIT · updated 2026-12-01</sub>
- **[composio-community/jev-orchestrator](https://github.com/composio-community/jev-orchestrator)** - No description provided.  
  <sub>9 stars · JavaScript · updated 2026-09-23</sub>
- **[gordonbrander/jevgate](https://github.com/gordonbrander/jevgate)** - Smarter cron with Jev  
  <sub>9 stars · Rust · MIT · updated 2026-10-15</sub>
- **[jorgefspereira/opencode-auto-jev](https://github.com/jorgefspereira/opencode-auto-jev)** - OpenCode plugin that adds an Auto (Jev) virtual model which routes each prompt to a configured real model using TypeSafe AI (Jev).  
  <sub>9 stars · TypeScript · MIT · updated 2026-09-26</sub>
- **[justhalfbit/dsh-plugin-jev-effort-selector](https://github.com/justhalfbit/dsh-plugin-jev-effort-selector)** - DeepSeek Harness (DSH) 推理等级自动选择插件：由 Jev System One 模型判断每条消息值多少思考量，按模型声明的等级自动推导档位，上下文信封让「继续」这类追问继承话题深度，低置信度向上取，任何失败都静默沿用原等级。 | Jev-driven reasoning effort per message: per-model ladders derived from what each model advertises, a fixed-size context envelope so follow-ups inherit topic depth, ties break upward, silent fallback on every failure path.  
  <sub>9 stars · JavaScript · MIT · updated 2026-10-01</sub>
- **[kingdsa/AI-Relationship-Copilot](https://github.com/kingdsa/AI-Relationship-Copilot)** - No description provided.  
  <sub>9 stars · TypeScript · updated 2026-09-21</sub>
- **[qs-lll/twitter-jev-guard](https://github.com/qs-lll/twitter-jev-guard)** - 使用 TypeSafe Jev 在 X/Twitter 时间线上识别低质量、垃圾和广告帖子，并在文字区域显示醒目的半透明水印。  
  <sub>9 stars · JavaScript · updated 2026-10-13</sub>
- **[stas4000/jev-clerk](https://github.com/stas4000/jev-clerk)** - A desktop bookkeeping clerk: Jev decides every step, Fable 5.1 rewrites its playbook every ten invoices  
  <sub>9 stars · Python · updated 2026-09-19</sub>
- **[YiLight0/paperfocus](https://github.com/YiLight0/paperfocus)** - Question-guided evidence highlighting for research papers, powered by Jev.  
  <sub>9 stars · JavaScript · updated 2026-09-21</sub>
- **[Astro-Han/decision-head-rlcd](https://github.com/Astro-Han/decision-head-rlcd)** - Where does a decision model's generalisation come from? RLCD on Qwen3.5-4B, held-out sets grouped by training-data coverage, JevBench and three external suites.  
  <sub>8 stars · Python · updated 2026-09-20</sub>
- **[benjamincanac/tia](https://github.com/benjamincanac/tia)** - Triage Issue Agent for GitHub, built with Eve and Jev.  
  <sub>8 stars · TypeScript · updated 2026-12-22</sub>
- **[eran-broder/jev-skills](https://github.com/eran-broder/jev-skills)** - Skills without the context tax. Claude Code and Codex plugin: TypeSafe's Jev decides on every turn which skills the model sees. Always-on context cost: 0 tokens.  
  <sub>8 stars · TypeScript · MIT · updated 2026-09-23</sub>
- **[harshil1712/slidepilot](https://github.com/harshil1712/slidepilot)** - Voice-driven semantic auto-advance for Slidev, powered by Cloudflare Agents and TypeSafe AI Jev  
  <sub>8 stars · TypeScript · MIT · updated 2026-12-01</sub>
- **[HyunjunJeon/jev-context](https://github.com/HyunjunJeon/jev-context)** - Jev로 컨텍스트를 가볍게 유지해 압축을 늦추고, 압축 때 필요한 원문을 지킨다  
  <sub>8 stars · JavaScript · updated 2026-09-29</sub>
- **[illumi-ai/sentimento-em-tempo-real](https://github.com/illumi-ai/sentimento-em-tempo-real)** - Emoção da fala em tempo real: transcrição ao vivo com Gemini 3.5 Transcribe Live e seis emoções avaliadas pelo Jev (TypeSafe) a cada 0,5 s. Projeto aberto da illumi.  
  <sub>8 stars · TypeScript · MIT · updated 2026-09-25</sub>
- **[jammaru/jev-lab](https://github.com/jammaru/jev-lab)** - 100 AI NPCs live in a tiny town. Jev chooses the next action; the world writes the story.  
  <sub>8 stars · TypeScript · MIT · updated 2026-10-15</sub>
- **[jomatsu/zod-jev](https://github.com/jomatsu/zod-jev)** - No description provided.  
  <sub>8 stars · TypeScript · MIT · updated 2026-09-17</sub>
- **[kaucap08/jev-job-matching](https://github.com/kaucap08/jev-job-matching)** - Experiment: Jev (TypeSafe AI) scored 400 real job posts against 30 fictional candidates. 12,000 decisions in 3m17s for $0.17, with an answer key and what it got wrong.  
  <sub>8 stars · Python · updated 2026-10-19</sub>
- **[Kiln-AI/jev_jsonschema](https://github.com/Kiln-AI/jev_jsonschema)** - Run a JSON Schema through TypeSafe's Jev API, and get JSON back.  
  <sub>8 stars · Python · MIT · updated 2026-11-01</sub>
- **[kitze/pagegrade](https://github.com/kitze/pagegrade)** - Grade page sections for clarity, writing and on-page SEO. WXT + TypeSafe AI Jev.  
  <sub>8 stars · TypeScript · MIT · updated 2026-12-13</sub>
- **[kmooney/jamsesh](https://github.com/kmooney/jamsesh)** - Midi Jambox with Jev  
  <sub>8 stars · Rust · updated 2026-10-14</sub>
- **[littlewindy123/jev-weekend-shopping-chrome](https://github.com/littlewindy123/jev-weekend-shopping-chrome)** - 把对双休的支持，带进每一次购物。逛淘宝、京东时，JEV 实时猜测商品背后的工作制，疑似非双休直接盖上 PASS。原页生效，边逛边选。  
  <sub>8 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[noplan-inc/limpet](https://github.com/noplan-inc/limpet)** - A Stop hook that stops your coding agent from stopping too early. Plain-language rules, judged by jev.  
  <sub>8 stars · Python · MIT · updated 2026-09-17</sub>
- **[QCJLchina/Jev-chat-assistant](https://github.com/QCJLchina/Jev-chat-assistant)** - Jev辅助判断的对话聊天助手  
  <sub>8 stars · Python · MIT · updated 2026-10-17</sub>
- **[yangyu666/dsh-jev-prune](https://github.com/yangyu666/dsh-jev-prune)** - Jev-judged context compaction for DeepSeek Harness: semantic tool-result pruning + deterministic receipt compaction  
  <sub>8 stars · JavaScript · MIT · updated 2026-10-06</sub>
- **[arthurfiorette/jev-playwright](https://github.com/arthurfiorette/jev-playwright)** - Jev-powered Playwright test selection  
  <sub>7 stars · TypeScript · MIT · updated 2026-10-22</sub>
- **[brainstormity/JEVsnap](https://github.com/brainstormity/JEVsnap)** - JEVsnap: private screenshot redactor for macOS, Linux, and Windows, powered by Jev  
  <sub>7 stars · TypeScript · MIT · updated 2026-10-15</sub>
- **[cooper667/jev-browse](https://github.com/cooper667/jev-browse)** - My personal Agent skills/mods/plugins  
  <sub>7 stars · TypeScript · MIT · updated 2026-10-09</sub>
- **[cooper667/jev-playwright](https://github.com/cooper667/jev-playwright)** - My personal Agent skills/mods/plugins  
  <sub>7 stars · TypeScript · MIT · updated 2026-10-09</sub>
- **[dainlucas/ifnmg-news-bot](https://github.com/dainlucas/ifnmg-news-bot)** - Telegram and Discord bot that delivers IFNMG news from RSS feeds based on each subscriber's chosen topics. Built with Cloudflare Workers, D1, and JEV.  
  <sub>7 stars · TypeScript · MIT · updated 2026-09-30</sub>
- **[enoyola/jev-grand-prix](https://github.com/enoyola/jev-grand-prix)** - An F1 racing game where TypeSafe's Jev picks the racing line and the pedals, and learns each corner's limit between laps  
  <sub>7 stars · JavaScript · MIT · updated 2026-09-21</sub>
- **[funkadelic/ha-gutcheck](https://github.com/funkadelic/ha-gutcheck)** - Home Assistant integration that uses TypeSafe AI's Jev to spot problems and suggest cleanups in your install, and asks before changing anything  
  <sub>7 stars · Python · MIT · updated 2026-12-22</sub>
- **[hotdata-dev/datafusion-jev](https://github.com/hotdata-dev/datafusion-jev)** - Typed Jev decisions in DataFusion SQL  
  <sub>7 stars · Rust · updated 2026-12-02</sub>
- **[john-walks-slow/dsh-session-prefix](https://github.com/john-walks-slow/dsh-session-prefix)** - 基于 Jev 或工具的会话状态自动分类。  
  <sub>7 stars · TypeScript · MIT · updated 2026-10-26</sub>
- **[khmuhtadin/n8n-nodes-jev-classification](https://github.com/khmuhtadin/n8n-nodes-jev-classification)** - n8n community node for Jev by TypeSafe AI: classify, score and check text with calibrated probabilities. Parallel requests and multi-item batching.  
  <sub>7 stars · TypeScript · MIT · updated 2026-09-26</sub>
- **[LamplighterPaul/jev-piano](https://github.com/LamplighterPaul/jev-piano)** - Jev cannot generate a single note. Given a piano and the right questions, it improvises anyway.  
  <sub>7 stars · TypeScript · MIT · updated 2026-09-29</sub>
- **[lhemerly/mcts-agent](https://github.com/lhemerly/mcts-agent)** - Discriminative Monte Carlo Tree Search using System One and Harnesses  
  <sub>7 stars · Python · MIT · updated 2026-12-07</sub>
- **[opaielsheikh/ai-elo-ranker](https://github.com/opaielsheikh/ai-elo-ranker)** - High-speed recursive AI Elo tournament engine powered by Jev and Swiss matchmaking  
  <sub>7 stars · Python · updated 2026-09-30</sub>

<sub>625 more in this category are tracked in [`data/registry.json`](data/registry.json).</sub>

### Other lists and directories

- **[awesome-huohaha/jev-mail-feishu](https://github.com/awesome-huohaha/jev-mail-feishu)** - 基于 Jev 的智能邮件提醒工具：自动读取 QQ 邮件、判断重要程度、提取重点原文，写入飞书多维表格并私信提醒，附完整配置教程。  
  <sub>0 stars · Python · updated 2026-09-23</sub>

---

<sub>5017 entries · 0 of them in none of the 14 other Jev directories checked on 2026-12-22 · last updated 2026-12-22 · 862 candidates in the [review queue](data/review-queue.md) · generated by [`tools/fetch.js`](tools/fetch.js)</sub>

<!-- AUTO:END -->

## What belongs here

In scope:

- SDKs, clients and language bindings for the Jev API
- Framework integrations: agent harnesses, routers, eval runners
- Guardrail, moderation and classification pipelines built on typed decisions
- Benchmarks and reproducible cost/latency comparisons against LLM classifiers
- Examples, templates and teardowns that someone can actually run
- Substantial written explainers

Out of scope:

- Empty repositories, unmaintained forks, and "awaiting content" placeholders
- Anything about Japanese encephalitis virus, which unfortunately shares the acronym
- Link farms and paywalled content without a usable free version

## How this list is built

Entries arrive two ways, and both end in a human merge.

**Pull requests** are the primary path. Open one, or file a
[suggestion issue](../../issues/new?template=suggest.yml) and a maintainer adds it.

**A daily crawler** sweeps GitHub search, the npm registry and the other public Jev
directories, scores each candidate
against weighted relevance signals, and opens a pull request with whatever changed.
Candidates that score above the noise floor but below the auto-include threshold land in
[`data/review-queue.md`](data/review-queue.md) for a human to settle. Nothing publishes
itself.

Every listed entry has its star count, push date, licence and archive state refreshed on
the same daily run, so the numbers under an entry are never more than a day old. An entry
whose repository is deleted, renamed or made private is dropped on the next run.

Curation is done by Jev itself - the model this list catalogues - on every entry rather than
only the borderline ones. Each repository is sent as state with one typed question - does this repository's own code call, wrap, benchmark or reimplement Jev, or
does it merely mention it - and the returned probability decides: at or above 0.75 it
joins the list, at or below 0.45 it is rejected, and anything between stays in the queue
for a human. The verdicts are kept in `data/triage.json`, and the site prints each one as a "Jev match"
figure on the entry.

That figure is a **membership check, not a quality rating**. A widely used SDK and a weekend
experiment both score around 0.95, because both plainly call the API; a lower number means
the evidence was thinner, not that the project is worse.

Triage reads its key from `AI_GATEWAY_API_KEY`, for Vercel's AI Gateway, or `TYPESAFE_API_KEY`
for the API directly, taken from the environment or from `.env.local`. The gateway serves
Jev at `https://ai-gateway.vercel.sh/typesafe/v1/systemone` using TypeSafe's own request
shapes, and refuses every request until the Vercel team has a card on file, so a run with a
gateway key falls back to the direct API rather than stopping.

Run it locally:

```bash
GITHUB_TOKEN=$(gh auth token) node tools/fetch.js     # discover and score
node tools/triage.js                                  # let Jev judge the new candidates
GITHUB_TOKEN=$(gh auth token) node tools/refresh.js   # refresh stars and push dates
node tools/render.js                                  # regenerate the list in README.md
```

| Path | What it is |
| --- | --- |
| `topics/jev.json` | Search queries, scoring signals, exclusions, categories |
| `data/registry.json` | Every candidate ever seen, with star history and scores |
| `data/manual.json` | Hand-curated pins, plus permanent approve/reject overrides |
| `data/review-queue.md` | Candidates waiting on a human decision |
| `data/triage.json` | Jev's own verdict on each candidate, with the probability it returned |
| `data/coverage.json` | Which rival directories were checked, what each returned, and when |
| `site/` | The directory site, rebuilt from the registry on every run |
| `brand/` | Logo renders: PNG sizes for uploads that reject SVG |
| `site/og.png` | The link preview card, referenced by the Open Graph tags |
| `tools/` | Discovery, scoring, refresh and rendering, zero runtime dependencies |

Other directories are used as a candidate source only. Their outbound repository links
are harvested, then every repository is re-fetched from the GitHub API and scored here
from scratch, so no description or ranking is carried over. Credit where it is due:
[awesomejev.com](https://awesomejev.com/) and [jevmade.com](https://jevmade.com/).

The scoring config is deliberately blunt about the name collision: `jev` also means
Japanese encephalitis virus, so anything matching that vocabulary is rejected outright
before it can reach the list.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: one entry per pull request, link to
something that runs, and say in a sentence what it does.

## License

[CC0 1.0](LICENSE) - the list itself is public domain. Linked projects keep their own licenses.
