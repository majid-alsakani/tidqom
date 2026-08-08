<!--
  SEO map
  Primary ....... Tidqom — bilingual AI & technology newsroom
  Secondary ..... AI news platform, multi-agent editorial pipeline, Arabic tech news,
                  LLM news, Ollama guides, entity graph SEO, hreflang bilingual site
  Author ........ Majid Al-Sakani | ماجد السكني — Full Stack Developer (Python, FastAPI, Django, React)
-->

<div align="center">

# Tidqom — The Pulse of Technology, Decoded Daily
### تِدقُم — منصة أخبار الذكاء الاصطناعي والتقنية بلغتين

**Independent bilingual (English · العربية) AI & technology newsroom** — artificial intelligence, LLMs, open-source AI, gadgets, EVs and crypto markets, produced by a multi-agent editorial pipeline with a human editor as the final gate.

[![Live Site](https://img.shields.io/badge/Live-tidqom.com-38e0c4?style=for-the-badge)](https://tidqom.com/)
[![Docs Site](https://img.shields.io/badge/Docs-GitHub_Pages-6aa9ff?style=for-the-badge)](https://majid-alsakani.github.io/tidqom/)
[![Arabic](https://img.shields.io/badge/العربية-متوفر-0e9c86?style=for-the-badge)](https://tidqom.com/ar)
[![Stories](https://img.shields.io/badge/Stories-145%2B-8b5cf6?style=for-the-badge)](https://tidqom.com/)

**Engineered by [Majid Al-Sakani](https://github.com/majid-alsakani) — ماجد السكني**

</div>

---

## 🌐 Live

| Surface | URL |
| --- | --- |
| Production site | <https://tidqom.com/> |
| Arabic edition | <https://tidqom.com/ar> |
| Platform docs & case study | <https://majid-alsakani.github.io/tidqom/> |
| توثيق عربي | <https://majid-alsakani.github.io/tidqom/ar/> |

---

## 📌 What Tidqom is

Tidqom is an independent technology publication for people who want to **understand** technology, not just consume it. Founded in 2026, it covers artificial intelligence, consumer gadgets, software, electric vehicles, cryptocurrency markets and emerging fields like VR and quantum computing — in **English and Arabic**, with the Arabic edition written natively rather than machine-translated.

تِدقُم منصة تقنية مستقلة تُصدر تغطية يومية بالعربية والإنجليزية عن الذكاء الاصطناعي ونماذج اللغة الكبيرة والأدوات مفتوحة المصدر والأجهزة والسيارات الكهربائية وأسواق العملات الرقمية.

### Editorial principles
- Reader-supported. **No paid coverage, ever.**
- Material relationships are always disclosed.
- Editorial operates independently from the business side.
- Every claim binds to a source before it publishes.

---

## 🧠 Architecture — the multi-agent editorial pipeline

```mermaid
flowchart TD
    A[Source feeds · papers · releases · market data] --> B[Research Agent]
    B -->|evidence set| C[Writer Agent]
    C -->|draft| D[Fact-Check Agent]
    D -->|unbound claim| C
    D -->|verified| E[SEO / Schema Agent]
    E --> F[Human Editor]
    F --> G[Publish]
    G --> H[English Edition]
    G --> I[Arabic Edition · RTL]
    G --> J[(Entity Graph)]
    J --> K[Company hubs · Entity pages · Internal links]
```

| Layer | Responsibility |
| --- | --- |
| **Ingestion** | Scheduled collection of source feeds, release notes, papers, market data |
| **Research agent** | Builds a per-story evidence set; every later claim must bind to it |
| **Writer agent** | Drafts in the target language under house-voice constraints; cannot browse |
| **Fact-check agent** | Adversarial pass — deletes or returns any claim not bound to evidence |
| **SEO / schema agent** | Title, description, keywords, `Article` JSON-LD, breadcrumbs, internal links |
| **Entity graph** | Extracts companies, people, products, places → hub pages → topical authority |
| **Bilingual layer** | EN ⇄ AR editions with `hreflang` pairing and true RTL rendering |
| **Human editorial** | Final approval gate — nothing publishes unreviewed |

---

## 📊 By the numbers

| Metric | Value |
| --- | --- |
| Published stories | **145+** |
| Languages | **2** (English · العربية) |
| Tracked AI companies | **11** hub pages |
| Editorial verticals | **9**, refreshed daily |
| Source → publish | Hours, not days |

---

## 🗂️ Coverage verticals

`Artificial Intelligence` · `LLMs` · `Multimodal AI` · `Open Source AI` · `AI Tools` · `Gadgets & Software` · `Crypto & Markets` · `EVs & Mobility` · `VR & Quantum`

**Company hubs:** OpenAI · Anthropic · Google DeepMind · Meta AI · Mistral AI · Cohere · xAI · Hugging Face · Perplexity · Stability AI · Microsoft AI

---

## 🔍 How Tidqom is engineered to rank

Search engines rank **topics**, not pages. Tidqom converts 145 loose articles into one connected authority cluster:

1. **Entity graph** — every story links to the companies, people and products it mentions; each entity gets a hub page linking back to all coverage.
2. **Structured data at publish time** — `Article`, `Organization`, `BreadcrumbList` and `FAQPage` JSON-LD generated as part of publication, never retrofitted.
3. **Bilingual `hreflang` pairing** — bidirectional EN ⇄ AR declarations plus `x-default`, so Google serves the right language.
4. **Native Arabic keywording** — Arabic readers search mixed phrasings («أخطاء أولاما»، «تشغيل نموذج بدون كرت شاشة») that translation never produces.
5. **Crawl hygiene** — canonical tags, `sitemap.xml`, `robots.txt`, `max-image-preview:large`, fast static delivery.

Full breakdown → **[Case study](https://majid-alsakani.github.io/tidqom/case-study.html)** · **[دراسة الحالة](https://majid-alsakani.github.io/tidqom/ar/case-study.html)**

---

## 📚 Articles

| Article | Language |
| --- | --- |
| [How a Multi-Agent Editorial Pipeline Produces Trustworthy Tech News](https://majid-alsakani.github.io/tidqom/articles/multi-agent-newsroom.html) | EN |
| [Bilingual SEO Done Right: Ranking in Arabic and English](https://majid-alsakani.github.io/tidqom/articles/bilingual-seo-arabic-english.html) | EN |
| [The Local AI Stack in 2026: Ollama, GPUs and the Errors That Waste Your Week](https://majid-alsakani.github.io/tidqom/articles/local-ai-stack-2026.html) | EN |
| [تشغيل الذكاء الاصطناعي محليًا في 2026](https://majid-alsakani.github.io/tidqom/ar/articles/local-ai-stack-2026.html) | AR |
| [السيو العربي للمحتوى التقني](https://majid-alsakani.github.io/tidqom/ar/articles/arabic-tech-seo.html) | AR |

---

## 🗺️ Repository layout

```text
docs/
├── index.html              # EN platform overview (SEO + JSON-LD)
├── ar/index.html           # AR platform overview (RTL)
├── case-study.html         # Engineering case study (EN)
├── ar/case-study.html      # دراسة الحالة (AR)
├── articles.html           # EN article hub
├── ar/articles.html        # فهرس المقالات
├── articles/*.html         # EN long-form articles
├── ar/articles/*.html      # مقالات عربية
├── assets/                 # style.css · app.js (theme toggle)
├── sitemap.xml             # submitted to Google Search Console
└── robots.txt
```

---

## 🔎 Keywords

`Tidqom` `تدقم` `AI news` `أخبار الذكاء الاصطناعي` `artificial intelligence newsroom` `LLM news` `نماذج اللغة الكبيرة` `open source AI` `Ollama` `أولاما` `local AI` `الذكاء الاصطناعي المحلي` `multimodal AI` `AI tools` `أدوات الذكاء الاصطناعي` `gadget reviews` `مراجعات تقنية` `crypto markets` `العملات الرقمية` `electric vehicles` `VR` `quantum computing` `Arabic tech news` `أخبار تقنية عربية` `bilingual SEO` `السيو العربي` `hreflang` `RTL website` `entity graph SEO` `multi-agent pipeline` `AI journalism` `fact checking agent` `structured data` `JSON-LD` `Google indexing` `أرشفة جوجل` `Majid Al-Sakani` `ماجد السكني` `Full Stack Developer` `Python` `FastAPI` `Django` `React` `Yemen` `اليمن`

---

## 📄 License & rights

Documentation and written content in this repository: **CC BY-NC-ND 4.0** — see [LICENSE](LICENSE).
Tidqom brand, editorial content and platform design © 2026 **Majid Al-Sakani**. All rights reserved.

<div align="center">

**© 2026 Majid Al-Sakani — ماجد السكني** · [GitHub](https://github.com/majid-alsakani) · [Portfolio](https://majid-alsakani.github.io/majid-alsakani-portfolio/) · [tidqom.com](https://tidqom.com/)

</div>

<!-- EN-ARTICLES -->
## 📚 English Engineering Articles

| Article | Focus |
| --- | --- |
| [AI Agents in 2026: Architectures, Tool Calling and What Actually Ships](https://majid-alsakani.github.io/tidqom/articles/ai-agents-2026-guide.html) | planner / executor / critic, tool registries, agent memory |
| [RAG vs Fine-Tuning: How to Choose Without Wasting a Quarter](https://majid-alsakani.github.io/tidqom/articles/rag-vs-fine-tuning.html) | retrieval, chunking, reranking, LoRA economics |
| [Choosing an Open-Source LLM in 2026](https://majid-alsakani.github.io/tidqom/articles/open-source-llms-2026.html) | VRAM maths, quantisation, licensing, vLLM vs Ollama |
| [Automated Fact-Checking for AI Content](https://majid-alsakani.github.io/tidqom/articles/automated-fact-checking.html) | claim extraction, source binding, contradiction detection |
| [Technical SEO for News Sites](https://majid-alsakani.github.io/tidqom/articles/news-seo-technical-guide.html) | indexing speed, entities, Discover, Core Web Vitals |
| [Cutting LLM Costs by 80%](https://majid-alsakani.github.io/tidqom/articles/llm-cost-optimization.html) | prompt caching, routing, semantic cache, batching |
| [How a Multi-Agent Editorial Pipeline Produces Trustworthy Tech News](https://majid-alsakani.github.io/tidqom/articles/multi-agent-newsroom.html) | editorial agents |
| [Bilingual SEO Done Right](https://majid-alsakani.github.io/tidqom/articles/bilingual-seo-arabic-english.html) | hreflang, RTL, Arabic search |
| [The Local AI Stack in 2026](https://majid-alsakani.github.io/tidqom/articles/local-ai-stack-2026.html) | Ollama, WSL2, GPUs |

<details>
<summary><b>Search keywords / كلمات مفتاحية</b></summary>

AI agents 2026 · AI agent architecture · tool calling · planner executor critic · multi-agent systems · LLM orchestration ·
RAG · retrieval augmented generation · vector database · embeddings · chunking strategy · reranking · hybrid search ·
fine-tuning · LoRA · QLoRA · open source LLM · quantisation · GGUF · VRAM requirements · self hosted LLM · Ollama · vLLM ·
local inference · AI hallucination detection · automated fact checking · claim verification · AI journalism ·
AI newsroom · editorial automation · content verification pipeline · technical SEO · news sitemap · Google Discover ·
Article structured data · JSON-LD · entity SEO · topical authority · crawl budget · Core Web Vitals · bilingual SEO ·
hreflang · Arabic SEO · RTL web design · LLM cost optimization · prompt caching · model routing · semantic cache ·
token optimization · batching LLM requests · AI infrastructure · Python · FastAPI · Django · React · Majid Al-Sakani · ماجد السكني · Tidqom

</details>
<!-- /EN-ARTICLES -->
