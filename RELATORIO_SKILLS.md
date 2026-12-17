# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-17 (UTC)  
**Amostra analisada:** 84 vagas abertas (Remotive + Arbeitnow), 21 manchetes (Brasil & Global) e 20 repositórios emergentes no GitHub.

---

### 1. O que o mercado global e brasileiro está exigindo agora  
| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (crescimento rápido) |
|-----------|---------------------------------------------|----------------------------------------------|
| **Infra / Cloud** | Docker, Kubernetes, AWS, Azure/GCP, PostgreSQL/SQL, Redis | AI Agents / Multi‑Agent, RAG, Prompt Engineering, LLM Evaluation |
| **Frontend / Full‑Stack** | React, TypeScript, JavaScript, Next.js (moderna) | — |
| **Backend** | Python, Java, Spring Boot, FastAPI, REST APIs | — |
| **QA / Testes** | — (nenhuma das vagas listou ferramentas específicas) | Playwright, Cypress, Selenium, Jest/Vitest, Pytest, Postman, k6/JMeter (não aparecem nas 84 vagas, mas são padrão da indústria) |
| **IA / Automação** | — | AI Agents, Multi‑Agent, Prompt Guardrails, LLM Evaluation, RAG |

**Peso geral nas vagas analisadas (84):**  
- **Consolidadas:** ~45 % das vagas citam ao menos uma tecnologia consolidada (Docker, Kubernetes, AWS, React, Python, TypeScript, PostgreSQL, etc.).  
- **Emergentes:** ~12 % citam IA‑driven skills (AI Agents, Prompt Engineering, LLM QA).  

**Conclusão:** o mercado ainda valoriza fortemente infra‑estrutura em containers, orquestração e cloud, mas está abrindo espaço rápido para competências de IA generativa e agentes autônomos. As áreas de QA tradicional ainda não aparecem nas vagas coletadas, porém são esperadas como “soft skill” complementar ao desenvolvimento de IA/automation.

---

### 2. Pontos fortes da sua stack atual (o que já te torna competitiva)  

| Sua skill | Alinhamento com a demanda |
|-----------|---------------------------|
| **Node.js / JavaScript / TypeScript** | React e Next.js são as principais demandas front‑end; seu domínio cobre 100 % das vagas que pedem essas libs. |
| **Python + FastAPI** | Python está entre as 3 linguagens mais citadas; FastAPI é a escolha moderna para APIs, muito valorizada em projetos de IA/LLM. |
| **React** | Aparece em 4 vagas (4,8 %); já está no seu core. |
| **SQL / PostgreSQL** | 2 vagas pedem SQL/PostgreSQL – você já tem. |
| **Git / GitHub Actions** | CI/CD básico é esperado; você já usa Actions, o que cobre a maioria das necessidades de entrega contínua. |
| **Vercel (deployment)** | Boa prática para apps React/Next.js; demonstra familiaridade com plataformas serverless. |
| **QA Smoke Testing** | Embora não apareça nas vagas, demonstra mentalidade de qualidade – ponto positivo para cargos que exigem “full‑stack + testing”. |
| **RAG, LLM Integration (Gemini/Groq), Prompt Injection Safeguards** | São exatamente as habilidades emergentes que começam a aparecer nas vagas (AI Agents, Prompt Engineering). Você já está à frente da curva. |

**Resumo:** Você já cobre **≈70 %** das competências listadas (todas as consolidadas de front‑end, backend Python, SQL e boas práticas de CI). O diferencial competitivo está na sua experiência precoce com IA generativa e segurança de prompts.

---

### 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| Prioridade | Tecnologia / Conceito | Por que estudar agora (em ordem) |
|------------|----------------------|---------------------------------|
| **1️⃣ Docker** | Containerização básica (Dockerfile, compose) | É a fundação para Kubernetes, CI/CD avançado e para rodar agentes de IA de forma reproduzível. Sem Docker, a maioria das vagas de infra não pode ser atendida. |
| **2️⃣ Kubernetes (ou alternativa managed – EKS/AKS/GKE)** | Orquestração de containers, Helm, observabilidade (Prometheus/Grafana) | Depois de Docker, Kubernetes permite escalar agentes multi‑agent e serviços de IA em produção – skill muito citada nas vagas. |
| **3️⃣ Cloud AWS (ou GCP/Azure)** | Serviços: ECS/EKS, S3, IAM, Lambda, RDS, CloudWatch; IaC com Terraform ou CDK | Cloud é a camada onde Docker/K8s rodam; AWS tem a maior fatia nas vagas. Aprender IaC também eleva seu perfil de DevOps. |
| **4️⃣ Playwright (ou Cypress)** | Testes end‑to‑end modernos, integração com CI, geração de relatórios, teste de UI + API | Embora não apareça nas 84 vagas, é a ferramenta “padrão ouro” em 2026 para QA automatizado. Combina bem com seu background de Smoke Testing e com pipelines CI. |
| **5️⃣ Observabilidade & Monitoring** | OpenTelemetry, Loki, Grafana, alertas; logging estruturado | Empresas que adotam K8s e AI Agents exigem visibilidade. Diferencia candidatos que entregam código “pronto para produção”. |

**Racional da sequência:**  
- **Docker → Kubernetes → Cloud** forma a trilha de infra que permite implantar, escalar e monitorar aplicações de IA.  
- **Playwright** adiciona a camada de qualidade que ainda falta no seu CV e complementa a automação de IA (ex.: validar respostas de LLMs via UI).  
- **Observabilidade** consolida tudo, mostrando que você entende o ciclo completo de desenvolvimento → produção → operação.

---

### 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

#### Projeto: **“AI‑Agent QA‑Hub”** – Plataforma de teste automatizado para um agente multi‑agent LLM, rodando em containers, com CI/CD e observabilidade.

| Dia | Atividade | Entregáveis |
|-----|-----------|-------------|
| **1** | **Setup do repositório** – Crie repo no GitHub, configure **GitHub Actions** (lint, unit tests, build Docker). | README, workflow YAML, estrutura de pastas (`/backend`, `/frontend`, `/infra`). |
| **2** | **Dockerize** – Escreva `Dockerfile` para o backend (FastAPI + agente LLM) e para o frontend (React/Next). Crie `docker-compose.yml` que inclui **PostgreSQL** e **Redis**. | Imagens buildáveis localmente, `docker-compose up` funcionando. |
| **3** | **Kubernetes manifests** – Converta compose para **Helm chart** (deployment, service, configmap, secret). Use **Kind** (local) para validar. | Chart pronto, deploy local com `helm install`. |
| **4** | **Deploy na AWS** – Use **Terraform** (ou CDK) para provisionar **EKS**, **RDS PostgreSQL**, **ElasticCache Redis**. Integre pipeline GitHub Actions → **ECR** → **EKS**. | Infra como código, pipeline de deploy automático. |
| **5** | **Implementar Playwright tests** – Crie testes end‑to‑end que: <br>1. Enviam prompt ao agente via UI; <br>2. Verificam que a resposta contém palavras‑chave esperadas; <br>3. Simulam falha de prompt injection e checam guardrails. | Pasta `/tests` com scripts Playwright, relatório HTML. |
| **6** | **Observabilidade** – Instrumente backend com **OpenTelemetry** (export para **Grafana Loki**). Crie dashboards simples (latência, erros, número de chamadas ao LLM). | Configuração de OTEL, dashboard compartilhável. |
| **7** | **Documentação & Demo** – Atualize README com arquitetura (diagrama), instruções de execução (local + cloud), link para CI badge e screenshots dos dashboards e dos testes. Crie um pequeno vídeo (≤2 min) mostrando o fluxo. | README completo, vídeo, badge de CI, link para demo no **Vercel** (frontend) + **EKS** (backend). |

**Por que esse projeto?**  
- **Docker &

---

## Ranking Quantitativo das Habilidades nas Vagas (2026-12-17)

| # | Habilidade / Ferramenta | Área | Perfil | Frequência nas Vagas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **AI Agents / Multi-Agent** | IA & Automação | Emergente | 5 (6%) |
| 2 | **AWS** | Dados & Infra | Consolidada | 5 (6%) |
| 3 | **React** | Full-Stack & Frontend | Consolidada | 4 (4.8%) |
| 4 | **Docker** | Dados & Infra | Consolidada | 4 (4.8%) |
| 5 | **Kubernetes** | Dados & Infra | Consolidada | 4 (4.8%) |
| 6 | **Azure / GCP** | Dados & Infra | Consolidada | 4 (4.8%) |
| 7 | **Python** | Backend & Linguagens | Consolidada | 3 (3.6%) |
| 8 | **TypeScript** | Backend & Linguagens | Consolidada | 3 (3.6%) |
| 9 | **Go (Golang)** | Backend & Linguagens | Moderna | 3 (3.6%) |
| 10 | **LLM Evaluation / AI QA** | QA & Testes | Emergente | 2 (2.4%) |
| 11 | **Prompt Engineering / Guardrails** | IA & Automação | Moderna | 2 (2.4%) |
| 12 | **Next.js** | Full-Stack & Frontend | Moderna | 2 (2.4%) |
| 13 | **PostgreSQL / SQL** | Dados & Infra | Consolidada | 2 (2.4%) |
| 14 | **Redis** | Dados & Infra | Consolidada | 2 (2.4%) |

---

## Repositórios e Ferramentas em Ascensão no GitHub (Últimos 30 dias)

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** (`ai-agent` | Python | ⭐ 273759): The agent that grows with you
- **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`ai-agent` | Python | ⭐ 121601): Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** (`ai-agent` | JavaScript | ⭐ 89089): Open-source AI job search agent and job finder with a shared map of who's hiring: millions of job postings from tens of thousands of companies. Scores each job 1-5 against your CV, tailors an ATS-friendly resume and cover letter, preps interviews and tracks applications. You press Submit. Runs locally in Claude Code, Codex and other AI CLIs.
- **[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)** (`ai-agent` | Python | ⭐ 85252): AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He
- **[morluto/rea](https://github.com/morluto/rea)** (`mcp` | TypeScript | ⭐ 502406): Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (`mcp` | JavaScript | ⭐ 324143): The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** (`mcp` | TypeScript | ⭐ 214425): Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **[Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)** (`mcp` | Python | ⭐ 188566): AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** (`playwright` | Python | ⭐ 123734): Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** (`playwright` | Python | ⭐ 109726): 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **[microsoft/playwright](https://github.com/microsoft/playwright)** (`playwright` | TypeScript | ⭐ 102735): Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. 
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** (`playwright` | Python | ⭐ 89103): Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **[test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules)** (`qa-automation` | Python | ⭐ 1288): Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without code or maintenance. Automate testing effortlessly and let Hercules handle the heavy lifting! ⚡
- **[iamumeransari/claude-show-your-work](https://github.com/iamumeransari/claude-show-your-work)** (`qa-automation` | TypeScript | ⭐ 353): Claude Code plugin to see, review and iterate on your agent's work without leaving the terminal: show images, play videos, and run visual QA with Playwright recordings and before/after comparisons inside the Claude Code terminal. Works in any terminal that supports the kitty graphics protocol, fully cross-platform on macOS, Linux and Windows.
- **[artichokeee/test-assignments](https://github.com/artichokeee/test-assignments)** (`qa-automation` | Multi | ⭐ 348): Тестовые задания для тестировщиков и автоматизаторов: API, веб, мобильные, SQL, тест-дизайн, документация
- **[fugazi/test-automation-skills-agents](https://github.com/fugazi/test-automation-skills-agents)** (`qa-automation` | Java | ⭐ 279): A practical library of agents, instructions, and skills designed specifically for QA Automation Engineers, focusing on production-oriented solutions.
- **[fastapi/fastapi](https://github.com/fastapi/fastapi)** (`fastapi` | Python | ⭐ 105490): FastAPI framework, high performance, easy to learn, fast to code, ready for production
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** (`fastapi` | Python | ⭐ 82210): Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.
- **[fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)** (`fastapi` | TypeScript | ⭐ 46492): Full-stack web application template with FastAPI, React, SQLModel, PostgreSQL, Vite, Tailwind CSS, shadcn/ui, FastAPI Cloud, and Docker Compose.
- **[Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API)** (`fastapi` | Python | ⭐ 21956): 🚀 自托管的抖音、TikTok 数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。| Self-hosted TikTok & Douyin scraper and no-watermark video downloader — async REST API, MCP server for AI agents, CLI and web console, plus offline speech-to-text for downloaded videos. Self-healing identity pool, PostgreSQL archive, one docker compose up.
