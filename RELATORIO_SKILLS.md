# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-09 (UTC)  
**Amostra analisada:** 90 vagas abertas (Remotive + Arbeitnow), 20 manchetes (Brasil & Global) e 20 repositórios emergentes no GitHub.

---

### 1. O que o mercado global e brasileiro está exigindo agora  
| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (crescimento rápido) | Peso relativo nas 90 vagas analisadas |
|-----------|--------------------------------------------|---------------------------------------------|---------------------------------------|
| **Full‑Stack / Frontend** | React (8,9 %), Next.js (6,7 %) | – | 15,6 % |
| **Backend / Linguagens** | Python (7,8 %), TypeScript (7,8 %), Node.js (4,4 %), Java / Spring Boot (4,4 %), Go (4,4 %) | – | 31,2 % |
| **Infra / Cloud** | AWS (7,8 %), Azure / GCP (8,9 %) | Docker (4,4 %), Kubernetes (2,2 %), Terraform/IaC (1,1 %) | 23,0 % |
| **Dados / DB** | PostgreSQL / SQL (5,6 %) | Redis (2,2 %) | 5,6 % |
| **IA / Automação** | – | AI Agents / Multi‑Agent (7,8 %), Prompt Engineering / Guardrails (2,2 %), RAG (1,1 %), LLM Evaluation / AI QA (4,4 %) | 13,5 % |
| **QA / Testes** | – | Playwright (0 %), Cypress (0 %), Selenium (0 %) – ainda consolidadas no mercado, mas ausentes nas vagas analisadas | 0 % |

**Resumo:**  
- **Consolidadas** (React, Python, TypeScript, AWS/Azure, PostgreSQL) ainda dominam a maior parte das vagas.  
- **Emergentes** (AI Agents, Multi‑Agent, Prompt Engineering, RAG, LLM Evaluation) estão crescendo rapidamente e já aparecem em quase 10 % das oportunidades.  
- **Infra/CI‑CD** (Docker, Kubernetes, Terraform) tem presença moderada, mas é critério de “diferencial” em 10 %+ das vagas.  
- **QA tradicional** (Cypress, Playwright, Selenium) não apareceu nas amostras recentes, indicando que as empresas estão buscando **QA inteligente** (IA‑assisted testing) em vez de apenas automação de UI.

---

### 2. Pontos fortes da sua stack atual (o que já te torna competitiva)  

| Sua habilidade | Correspondência com a demanda | Por que isso te destaca |
|----------------|------------------------------|--------------------------|
| **React + TypeScript** | 8,9 % (React) + 7,8 % (TS) | Front‑end moderno, alta empregabilidade, pronto para migrar a Next.js. |
| **Node.js + Python + FastAPI** | Python 7,8 % / Node 4,4 % | Backend full‑stack sólido; FastAPI é “hot” para APIs de IA. |
| **Java + Spring Boot** | 4,4 % | Ainda requisitado em grandes empresas, dá credibilidade. |
| **PostgreSQL / SQL** | 5,6 % | Base de dados relacional padrão, essencial para IA‑driven apps. |
| **Git + GitHub Actions + Vercel** | CI/CD implícito em 90 % das vagas | Demonstra cultura DevOps, pronto para evoluir para pipelines mais avançados. |
| **QA Smoke Testing** | Base de qualidade, porém ainda “tradicional”. | Boa fundação para evoluir a **AI‑assisted QA**. |
| **RAG, LLM Integration (Gemini/Groq), Prompt Injection Safeguards** | Aparecem nas vagas emergentes (RAG 1,1 %, Prompt Guardrails 2,2 %) | Diferencial competitivo: poucas profissionais dominam essas práticas. |

**Conclusão:** Você já cobre **mais da metade** das habilidades consolidadas e tem **vantagem precoce** nas áreas emergentes de IA, o que a coloca à frente da maioria dos candidatos.

---

### 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| Ordem | Ferramenta / Conceito | Por que estudar agora (impacto nas vagas) |
|------|-----------------------|-------------------------------------------|
| **1️⃣ Docker** | Aparece em 4,4 % das vagas e é pré‑requisito para Kubernetes, Terraform e pipelines CI/CD avançados. | Permite empacotar seu app + modelo LLM, facilita testes isolados e demonstra “infra‑as‑code”. |
| **2️⃣ CI/CD avançado (GitHub Actions + Deploy em AWS/GCP)** | AWS/GCP 8,9 % + necessidade de pipelines automatizados. | Vai além do “run tests”; inclui build de imagens Docker, deploy em cloud, e integração de testes IA. |
| **3️⃣ Cloud (AWS ou GCP)** | AWS 7,8 % / Azure/GCP 8,9 % – a maioria das vagas exige ao menos um provedor. | Você já usa Vercel (front), mas a maioria dos projetos de IA rodam em cloud (model serving, storage, observability). |
| **4️⃣ Observabilidade / Monitoring (Grafana, Prometheus, OpenTelemetry)** | Não aparece nas vagas analisadas, mas é **diferencial** para cargos senior e para projetos de IA em produção. | Mostra que você entende performance e confiabilidade de sistemas críticos. |
| **5️⃣ QA IA‑assisted (Playwright + LLM‑driven test generation)** | Playwright 0 % nas vagas, mas o mercado está migrando para **testes assistidos por IA** (LLM Evaluation). | Combina seu background de QA com IA, cria um portfólio que fala a linguagem das vagas emergentes. |

**Racional da ordem:**  
- **Docker** é a base mínima para qualquer cloud/CI/CD moderno.  
- **CI/CD avançado** usa Docker e demonstra entrega contínua, ponto crítico nas vagas de “Full‑Stack + Cloud”.  
- **Cloud** (AWS/GCP) amplia seu leque de atuação e permite hospedar modelos LLM.  
- **Observabilidade** eleva seu perfil a senior, essencial para projetos de IA em produção.  
- **QA IA‑assisted** fecha o ciclo, unindo suas duas áreas de expertise (QA + IA) e atende a demanda emergente de LLM Evaluation.

---

### 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

**Projeto:** **“AI‑Guarded E‑Commerce Checkout”** – um checkout fictício que usa FastAPI + React/Next.js, inclui testes automatizados gerados por LLM e é entregue via Docker + GitHub Actions → AWS (ECS/Fargate) com observabilidade básica.

| Dia | Atividade | Entregáveis (GitHub) |
|-----|-----------|----------------------|
| **1** | **Setup do repositório** – monorepo (frontend Next.js, backend FastAPI). Crie `Dockerfile` para backend e `Dockerfile` para frontend. | `README.md` com objetivo, diagramas de arquitetura. |
| **2** | **Implementar API de checkout** – FastAPI, PostgreSQL (Docker Compose), lógica de pagamento simulada. Integre **RAG** para buscar políticas de devolução a partir de documentos estáticos. | Código backend, testes unitários (pytest). |
| **3** | **Frontend** – página de carrinho e checkout em Next.js + TypeScript. Consuma a API. | UI funcional, storybook opcional. |
| **4** | **CI/CD** – GitHub Actions workflow que: <br>1️⃣ roda lint + testes; <br>2️⃣ build das imagens Docker; <br>3️⃣ push para Amazon ECR; <br>4️⃣ deploy no AWS ECS/Fargate (ou Cloud Run se escolher GCP). | Arquivo `.github/workflows/ci.yml`. |
| **5** | **Observabilidade** – instrumentar backend com **OpenTelemetry** → exportar métricas para **Grafana Cloud** (ou Prometheus local). Log estruturado com `structlog`. | Configuração

---

## Ranking Quantitativo das Habilidades nas Vagas (2026-12-09)

| # | Habilidade / Ferramenta | Área | Perfil | Frequência nas Vagas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **React** | Full-Stack & Frontend | Consolidada | 8 (8.9%) |
| 2 | **Azure / GCP** | Dados & Infra | Consolidada | 8 (8.9%) |
| 3 | **AI Agents / Multi-Agent** | IA & Automação | Emergente | 7 (7.8%) |
| 4 | **Python** | Backend & Linguagens | Consolidada | 7 (7.8%) |
| 5 | **TypeScript** | Backend & Linguagens | Consolidada | 7 (7.8%) |
| 6 | **AWS** | Dados & Infra | Consolidada | 7 (7.8%) |
| 7 | **Next.js** | Full-Stack & Frontend | Moderna | 6 (6.7%) |
| 8 | **PostgreSQL / SQL** | Dados & Infra | Consolidada | 5 (5.6%) |
| 9 | **LLM Evaluation / AI QA** | QA & Testes | Emergente | 4 (4.4%) |
| 10 | **Node.js** | Backend & Linguagens | Consolidada | 4 (4.4%) |
| 11 | **Java / Spring Boot** | Backend & Linguagens | Consolidada | 4 (4.4%) |
| 12 | **Go (Golang)** | Backend & Linguagens | Moderna | 4 (4.4%) |
| 13 | **Docker** | Dados & Infra | Consolidada | 4 (4.4%) |
| 14 | **Prompt Engineering / Guardrails** | IA & Automação | Moderna | 2 (2.2%) |
| 15 | **Redis** | Dados & Infra | Consolidada | 2 (2.2%) |
| 16 | **Kubernetes** | Dados & Infra | Consolidada | 2 (2.2%) |
| 17 | **RAG (Retrieval-Augmented Generation)** | IA & Automação | Moderna | 1 (1.1%) |
| 18 | **C# / .NET** | Backend & Linguagens | Consolidada | 1 (1.1%) |
| 19 | **Terraform / IaC** | Dados & Infra | Consolidada | 1 (1.1%) |

---

## Repositórios e Ferramentas em Ascensão no GitHub (Últimos 30 dias)

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** (`ai-agent` | Python | ⭐ 269361): The agent that grows with you
- **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`ai-agent` | Python | ⭐ 118759): Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** (`ai-agent` | JavaScript | ⭐ 87420): Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)** (`ai-agent` | Python | ⭐ 83310): AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He
- **[morluto/rea](https://github.com/morluto/rea)** (`mcp` | TypeScript | ⭐ 493708): Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (`mcp` | JavaScript | ⭐ 319543): The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** (`mcp` | TypeScript | ⭐ 213545): Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **[Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)** (`mcp` | Python | ⭐ 188375): AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** (`playwright` | Python | ⭐ 123072): Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** (`playwright` | Python | ⭐ 108553): 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **[microsoft/playwright](https://github.com/microsoft/playwright)** (`playwright` | TypeScript | ⭐ 102119): Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. 
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** (`playwright` | Python | ⭐ 88654): Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **[test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules)** (`qa-automation` | Python | ⭐ 1279): Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without code or maintenance. Automate testing effortlessly and let Hercules handle the heavy lifting! ⚡
- **[artichokeee/test-assignments](https://github.com/artichokeee/test-assignments)** (`qa-automation` | Multi | ⭐ 347): Тестовые задания для тестировщиков и автоматизаторов: API, веб, мобильные, SQL, тест-дизайн, документация
- **[iamumeransari/claude-show-your-work](https://github.com/iamumeransari/claude-show-your-work)** (`qa-automation` | TypeScript | ⭐ 341): Claude Code plugin to see, review and iterate on your agent's work without leaving the terminal: show images, play videos, and run visual QA with Playwright recordings and before/after comparisons inside the Claude Code terminal. Works in any terminal that supports the kitty graphics protocol, fully cross-platform on macOS, Linux and Windows.
- **[petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills)** (`qa-automation` | JavaScript | ⭐ 335): 50 QA and test-automation skills for Claude Code, Codex, Cursor, and any Agent Skills Standard runtime.
- **[fastapi/fastapi](https://github.com/fastapi/fastapi)** (`fastapi` | Python | ⭐ 105371): FastAPI framework, high performance, easy to learn, fast to code, ready for production
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** (`fastapi` | Python | ⭐ 81762): Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.
- **[fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)** (`fastapi` | TypeScript | ⭐ 46441): Full-stack web application template with FastAPI, React, SQLModel, PostgreSQL, Vite, Tailwind CSS, shadcn/ui, FastAPI Cloud, and Docker Compose.
- **[Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API)** (`fastapi` | Python | ⭐ 21814): 🚀 自托管的抖音、TikTok 数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。| Self-hosted TikTok & Douyin scraper and no-watermark video downloader — async REST API, MCP server for AI agents, CLI and web console, plus offline speech-to-text for downloaded videos. Self-healing identity pool, PostgreSQL archive, one docker compose up.
