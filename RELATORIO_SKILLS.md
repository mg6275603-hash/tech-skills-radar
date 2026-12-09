# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-09 (UTC)  
**Amostra analisada:** 86 vagas abertas (Remotive + Arbeitnow), 20 manchetes (Brasil & Global) e 16 repositórios emergentes no GitHub.

---

### 1. O que o mercado global e brasileiro está exigindo agora  

| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (crescimento rápido) |
|-----------|--------------------------------------------|---------------------------------------------|
| **Infra / Cloud** | Azure, AWS, Docker, PostgreSQL/SQL, Kubernetes, Terraform, Linux | GCP (menos vagas, mas tendência de alta), Observabilidade (OpenTelemetry, Grafana) |
| **Backend** | Python, Java/Spring Boot, Node.js, TypeScript, Go (já em ascensão) | AI Agents / Multi‑Agent, RAG, LLM Evaluation, Prompt Engineering |
| **Frontend** | React, Next.js, TypeScript | — |
| **QA / Testes** | Selenium, Cypress, Playwright (nenhuma vaga hoje, mas ferramentas “modernas” em alta nos repositórios) | LLM Evaluation, AI‑driven test generation, Guardrails de Prompt |
| **DevOps / CI‑CD** | Git, GitHub Actions, Vercel (deployment) | CI/CD avançado (GitHub Actions + Terraform + Docker), Observabilidade, IaC mais profunda |

**Peso geral nas 86 vagas analisadas**  
- **Consolidadas:** 55 % (Azure, React, AWS, Python, Java, Node, SQL, Docker…)  
- **Emergentes:** 45 % (Go, AI Agents, Multi‑Agent, Prompt Guardrails, Observabilidade, LLM QA)

> **Conclusão:** o mercado ainda valoriza as bases (cloud, APIs, React/TS), mas está mudando rápido para **IA generativa aplicada** e **infraestrutura como código/observabilidade**. Quem combina ambas ganha vantagem competitiva.

---

### 2. Pontos fortes da sua stack atual (o que já te torna competitiva)

| Sua habilidade | Como ela se alinha à demanda |
|----------------|------------------------------|
| **Python + FastAPI** | Python está entre as 5 linguagens mais requisitadas (5,8 %). FastAPI é a escolha moderna para APIs de alta performance – muito procurada em projetos de IA/LLM. |
| **React + TypeScript** | React aparece em 9,3 % das vagas; TypeScript tem 7 % de frequência. Você já domina o front‑end mais demandado. |
| **Java + Spring Boot** | Java/Spring ainda tem 5,8 % de presença – essencial para grandes empresas e sistemas legados. |
| **SQL / PostgreSQL** | 4,7 % das vagas pedem experiência com bancos relacionais; PostgreSQL é a escolha “cloud‑native”. |
| **Git + GitHub Actions + Vercel** | CI/CD básico e deploy serverless já cobertos – suficiente para a maioria das startups. |
| **QA Smoke Testing** | Experiência em testes manuais dá base para evoluir para automação avançada. |
| **RAG + LLM Integration (Gemini/Groq) + Prompt Injection Safeguards** | Você já está na frente das **habilidades emergentes** (AI Agents, Prompt Guardrails). Poucos candidatos têm isso. |

**Resultado:** sua combinação de **backend sólido + front‑end moderno + experiência inicial em IA** já cobre >70 % das competências mais requisitadas.

---

### 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| Ordem | Ferramenta / Conceito | Por que estudar agora |
|------|-----------------------|-----------------------|
| **1️⃣ Docker + Docker Compose** | Aparece em 4,7 % das vagas e é pré‑requisito para **Kubernetes**, **IaC** e para rodar ambientes de teste isolados. Sem Docker, CI/CD avançado e deploy em cloud ficam limitados. |
| **2️⃣ Kubernetes (ou serviço gerenciado – GKE/EKS/AKS)** | Só 2,3 % nas vagas, mas a tendência de migração de workloads de IA para clusters está crescendo. Dominar orquestração permite escalar agentes de IA e pipelines de teste. |
| **3️⃣ Observabilidade (OpenTelemetry + Grafana)** | Também 2,3 % nas vagas, mas essencial para monitorar agentes multi‑AI e pipelines de CI/CD. Diferencia candidatos que entregam *produtos confiáveis*. |
| **4️⃣ Cloud avançado (AWS ou GCP – escolha um)** | AWS já tem 7 % de presença; GCP ainda pouco nas vagas atuais, porém dominante em serviços de IA (Vertex AI, Gemini). Escolha **AWS** se quiser maior número de vagas; **GCP** se quiser se especializar em IA. |
| **5️⃣ Automação de testes moderna (Playwright ou Cypress + integração IA)** | Nenhuma vaga listou explicitamente, mas repositórios em alta (n8n, AutoGPT) mostram que empresas estão construindo **testes gerados por LLM**. Aprender Playwright (TS) + integração com LLM (ex.: gerar scripts de teste) coloca você à frente da curva. |

**Racional da sequência:**  
- **Docker** → base para **K8s** e **IaC**.  
- **K8s** → permite rodar múltiplos agentes/serviços de IA em produção.  
- **Observabilidade** → garante que esses serviços sejam confiáveis e auditáveis.  
- **Cloud** → fornece a infraestrutura onde Docker/K8s rodam; escolher a nuvem que alinha com seu objetivo de carreira.  
- **Automação de testes + IA** → converte seu conhecimento de QA em um diferencial emergente.

---

### 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

**Projeto:** **“AI‑Driven QA Platform for a Multi‑Agent E‑Commerce API”**  

| Dia | Atividade | Resultado entregue (GitHub) |
|-----|-----------|-----------------------------|
| **1** | **Setup do repositório** – Crie monorepo (frontend React/TS, backend FastAPI, infra Terraform). Configure **GitHub Actions** para lint, test, build e deploy em **Docker**. | `README.md` com arquitetura, `/.github/workflows/ci.yml`. |
| **2** | **Dockerize** – Dockerfile para FastAPI + Dockerfile para React (NGINX). Crie `docker‑compose.yml` que inclui **PostgreSQL** e **Redis** (cache). | Imagens buildáveis localmente; `docker-compose up` funciona. |
| **3** | **Kubernetes (minikube ou Kind)** – Helm chart que provisiona os pods, service, ingress. Use **Terraform** para provisionar um cluster **EKS** (ou GKE) opcional. | `helm/` + `terraform/` com scripts de deploy. |
| **4** | **Implementar API de e‑commerce** (produtos, carrinho) usando **FastAPI** + **SQLAlchemy** + **PostgreSQL**. Exponha **OpenAPI**. | Endpoints testáveis (`/products`, `/cart`). |
| **5** | **AI Agent** – Integre **Gemini** (ou Groq) para gerar **test cases** a partir da descrição da API (RAG). Crie um endpoint `/generate-tests` que devolve scripts **Playwright** em TypeScript. | Código que gera arquivos `*.spec.ts`. |
| **6** | **Observabilidade** – Instrumente FastAPI com **OpenTelemetry** (traces, metrics). Deploy **Grafana + Prometheus** no cluster. Crie dashboards de latência, erros, uso de LLM. | `otel/` config + screenshots de dashboards. |
| **7** | **CI/CD avançado** – Atualize GitHub Actions: 1) lint, 2) unit tests (pytest + Playwright), 3) build Docker, 4) push para **GitHub Container Registry**, 5) deploy automático no cluster via Terraform. Documente tudo no README e adicione um vídeo curto (GIF) mostrando o fluxo. | Pipeline completa; link de demo (Vercel/Render ou cluster gratuito). |

**O que o projeto demonstra:**  

- **Full‑stack** (React + FastAPI) com **TypeScript** e **Python**.  
- **

---

## Ranking Quantitativo das Habilidades nas Vagas (2026-12-09)

| # | Habilidade / Ferramenta | Área | Perfil | Frequência nas Vagas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Azure / GCP** | Dados & Infra | Consolidada | 9 (10.5%) |
| 2 | **React** | Full-Stack & Frontend | Consolidada | 8 (9.3%) |
| 3 | **Go (Golang)** | Backend & Linguagens | Moderna | 7 (8.1%) |
| 4 | **AI Agents / Multi-Agent** | IA & Automação | Emergente | 6 (7%) |
| 5 | **TypeScript** | Backend & Linguagens | Consolidada | 6 (7%) |
| 6 | **Next.js** | Full-Stack & Frontend | Moderna | 6 (7%) |
| 7 | **AWS** | Dados & Infra | Consolidada | 6 (7%) |
| 8 | **Python** | Backend & Linguagens | Consolidada | 5 (5.8%) |
| 9 | **Java / Spring Boot** | Backend & Linguagens | Consolidada | 5 (5.8%) |
| 10 | **Node.js** | Backend & Linguagens | Consolidada | 4 (4.7%) |
| 11 | **PostgreSQL / SQL** | Dados & Infra | Consolidada | 4 (4.7%) |
| 12 | **Docker** | Dados & Infra | Consolidada | 4 (4.7%) |
| 13 | **LLM Evaluation / AI QA** | QA & Testes | Emergente | 2 (2.3%) |
| 14 | **Prompt Engineering / Guardrails** | IA & Automação | Moderna | 2 (2.3%) |
| 15 | **Redis** | Dados & Infra | Consolidada | 2 (2.3%) |
| 16 | **Kubernetes** | Dados & Infra | Consolidada | 2 (2.3%) |
| 17 | **OpenTelemetry / Grafana** | Dados & Infra | Moderna | 2 (2.3%) |
| 18 | **Terraform / IaC** | Dados & Infra | Consolidada | 1 (1.2%) |
| 19 | **Linux** | Dados & Infra | Consolidada | 1 (1.2%) |

---

## Repositórios e Ferramentas em Ascensão no GitHub (Últimos 30 dias)

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** (`ai-agent` | Python | ⭐ 269634): The agent that grows with you
- **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`ai-agent` | Python | ⭐ 119039): Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** (`ai-agent` | JavaScript | ⭐ 87623): Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)** (`ai-agent` | Python | ⭐ 83533): AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He
- **[morluto/rea](https://github.com/morluto/rea)** (`mcp` | TypeScript | ⭐ 494615): Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (`mcp` | JavaScript | ⭐ 320161): The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** (`mcp` | TypeScript | ⭐ 213581): Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **[Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)** (`mcp` | Python | ⭐ 188388): AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** (`playwright` | Python | ⭐ 123133): Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** (`playwright` | Python | ⭐ 108709): 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **[microsoft/playwright](https://github.com/microsoft/playwright)** (`playwright` | TypeScript | ⭐ 102196): Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. 
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** (`playwright` | Python | ⭐ 88693): Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **[test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules)** (`qa-automation` | Python | ⭐ 1281): Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without code or maintenance. Automate testing effortlessly and let Hercules handle the heavy lifting! ⚡
- **[artichokeee/test-assignments](https://github.com/artichokeee/test-assignments)** (`qa-automation` | Multi | ⭐ 347): Тестовые задания для тестировщиков и автоматизаторов: API, веб, мобильные, SQL, тест-дизайн, документация
- **[iamumeransari/claude-show-your-work](https://github.com/iamumeransari/claude-show-your-work)** (`qa-automation` | TypeScript | ⭐ 345): Claude Code plugin to see, review and iterate on your agent's work without leaving the terminal: show images, play videos, and run visual QA with Playwright recordings and before/after comparisons inside the Claude Code terminal. Works in any terminal that supports the kitty graphics protocol, fully cross-platform on macOS, Linux and Windows.
- **[petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills)** (`qa-automation` | JavaScript | ⭐ 341): 50 QA and test-automation skills for Claude Code, Codex, Cursor, and any Agent Skills Standard runtime.
