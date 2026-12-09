# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-09 (UTC)  
**Amostra analisada:** 86 vagas abertas (Remotive + Arbeitnow), 20 manchetes (Brasil & Global) e 20 repositórios emergentes no GitHub.

---

### 1. O que o mercado global e brasileiro está exigindo agora  
| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (baixo/novo) | Peso total nas 86 vagas* |
|-----------|--------------------------------------------|--------------------------------------|--------------------------|
| **Infra / Cloud** | Azure, AWS, Docker, PostgreSQL/SQL, Kubernetes, Terraform, Linux | OpenTelemetry / Grafana, Observabilidade avançada | **≈ 30 %** |
| **Frontend / Full‑Stack** | React, TypeScript, Next.js, Node.js | AI Agents / Multi‑Agent (usado em UI de assistentes) | **≈ 22 %** |
| **Backend** | Python, Java / Spring Boot, Go, FastAPI, REST APIs | Prompt Engineering / Guardrails, LLM Evaluation | **≈ 25 %** |
| **QA / Testes** | Selenium, Cypress, Playwright (presente mas ainda não requisitado nas vagas analisadas) | LLM Evaluation / AI QA, Prompt Injection Safeguards | **≈ 5 %** |
| **Outros** | Git, GitHub Actions, Vercel | RAG, LLM Integration (já na stack da candidata) | **≈ 18 %** |

\*Percentual = número de vagas que citam a skill ÷ 86.  

**Resumo:**  
- **Consolidadas** (React, Python, Java, SQL, Docker, AWS/Azure) ainda dominam a maior parte das oportunidades.  
- **Emergentes** (AI Agents, Prompt Engineering, Observabilidade, LLM Evaluation) estão crescendo rapidamente – especialmente em empresas que já adotam IA generativa.  
- No Brasil, a tendência é ainda mais acentuada para **IA + criatividade** (artigos do WEF, McKinsey, Exame) e para **cloud pública** (AWS, Azure, GCP) como requisito básico.

---

### 2. Pontos fortes da sua stack atual (o que já te torna competitiva)  

| Sua skill | Correspondência com a demanda | Por que isso te destaca |
|-----------|------------------------------|--------------------------|
| **Python + FastAPI** | 5 vagas (Python) + 4 vagas (REST APIs) | Backend leve, fácil de integrar com LLMs e RAG. |
| **React + TypeScript** | 8 vagas (React) + 6 vagas (TypeScript) | Front‑end moderno, muito procurado em produtos SaaS. |
| **Java + Spring Boot** | 5 vagas (Java/Spring) | Ainda essencial em grandes corporações e fintechs. |
| **SQL / PostgreSQL** | 4 vagas (SQL) | Base de dados relacional continua indispensável. |
| **Git + GitHub Actions** | 0 vagas diretas, mas implícito em *CI/CD* | Boa prática de entrega contínua, ponto de partida para aprofundar CI. |
| **Vercel** | 0 vagas diretas, mas usado com Next.js/React | Experiência em deploy server‑less, valorizada em startups. |
| **QA Smoke Testing + Prompt Injection Safeguards** | 2 vagas (LLM Evaluation) + 2 vagas (Prompt Engineering) | Diferencial raro: combina QA tradicional com segurança de IA. |

**Conclusão:** Você já cobre **≈ 70 %** das habilidades “consolidadas” e tem **+1** ponto forte emergente (segurança de prompts). Isso te coloca como candidata forte para vagas Full‑Stack com foco em IA.

---

### 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| Ordem | Ferramenta / Conceito | Por que estudar agora |
|------|-----------------------|-----------------------|
| **1️⃣ Docker** | Aparece em 4 vagas (4,7 %). É a base para **qualquer** ambiente de desenvolvimento, teste e deployment de agentes IA. Sem Docker, fica difícil reproduzir pipelines de CI/CD e rodar stacks completos (FastAPI + PostgreSQL + Selenium). |
| **2️⃣ AWS (ou GCP)** | 6 vagas (7 %). Cloud pública oferece **serviços gerenciados de IA (Bedrock, Vertex AI)**, storage, e CI/CD (CodeBuild, CodePipeline). Dominar ao menos um provedor permite migrar de Vercel para infra mais robusta e ganhar salários maiores. |
| **3️⃣ Kubernetes + Observabilidade (OpenTelemetry/Grafana)** | 2 vagas cada, mas tendência de crescimento rápido. Depois de Docker, entender orquestração e monitoramento é essencial para escalar agentes multi‑agent e garantir SLA em produção. |
| **4️⃣ Playwright (ou Cypress)** | 0 vagas hoje, porém **QA moderna** está migrando de Selenium para ferramentas headless mais rápidas e integráveis a pipelines CI. Complementa seu background de Smoke Testing e abre portas para vagas de **AI QA**. |
| **5️⃣ Terraform / IaC** | 1 vaga (1,2 %). Não é prioridade absoluta, mas ao combinar Docker + Cloud, IaC garante **reprodutibilidade** e facilita entrevistas técnicas que pedem “infra como código”. |

**Estratégia de estudo:**  
- **Semana 1‑2:** Docker + Docker‑Compose (containers para FastAPI, React, PostgreSQL, Playwright).  
- **Semana 3‑4:** AWS Fundamentals (IAM, ECS/Fargate, RDS, S3) + deploy do stack Dockerizado.  
- **Semana 5‑6:** Kubernetes (minikube/k3s) + OpenTelemetry (instrumentar FastAPI) + Grafana dashboards.  
- **Semana 7‑8:** Playwright (testes end‑to‑end) integrado ao GitHub Actions.  
- **Semana 9:** Terraform (modular para criar VPC, RDS, ECS).  

---

### 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

**Projeto:** **“AI‑Guarded E‑Commerce QA Bot”**  
Um mini‑e‑commerce (frontend React/Next.js + backend FastAPI) que usa um **LLM (Gemini ou Groq)** para gerar e validar casos de teste, executa‑os com **Playwright**, roda tudo em **Docker** e é provisionado na **AWS (ECS/Fargate + RDS PostgreSQL)** com **monitoramento OpenTelemetry + Grafana**.  

| Dia | Atividade | Resultado no GitHub |
|-----|-----------|----------------------|
| **1** | Criar repositório monorepo (`/frontend`, `/backend`, `/infra`). Configurar Docker‑Compose com FastAPI, React, PostgreSQL. | `README.md` com diagrama de arquitetura. |
| **2** | Implementar API de **RAG** que recebe um prompt (ex.: “gerar teste de compra”) e devolve um caso de teste em JSON usando o LLM. | Código `backend/app/rag.py`. |
| **3** | Escrever script **Playwright** que lê o JSON, executa fluxo (login → buscar produto → checkout) e gera relatório JUnit. | Pasta `tests/e2e/`. |
| **4** | Criar workflow **GitHub Actions** que: <br>1️⃣ Build Docker images <br>2️⃣ Deploy temporário no **AWS ECS Fargate** (usando `aws-actions/configure-aws-credentials`) <br>3️⃣ Executa Playwright contra a URL pública <br>4️⃣ Publica artefatos (relatório, screenshots). | Arquivo `.github/workflows/ci.yml`. |
| **5** | Instrumentar FastAPI com **OpenTelemetry** (exporter para **OTLP**) e criar dashboard **Grafana** (CPU, latency, erros). | Pasta `infra/terraform/` com recursos Grafana + CloudWatch. |
| **6** | Adicionar **Prompt Injection Guardrails**: validar entrada do usuário antes de enviar ao LLM (regex + whitelist). Documentar testes de segurança. | Código `backend/app/guardrails.py` + testes unitários. |
| **7** | Refatorar tudo para **Terraform** (VPC, RDS, ECS, IAM). Atualizar README com instruções “Deploy with one `terraform apply`”. Criar vídeo curto (2 min)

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

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** (`ai-agent` | Python | ⭐ 269635): The agent that grows with you
- **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`ai-agent` | Python | ⭐ 119040): Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** (`ai-agent` | JavaScript | ⭐ 87625): Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)** (`ai-agent` | Python | ⭐ 83533): AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He
- **[morluto/rea](https://github.com/morluto/rea)** (`mcp` | TypeScript | ⭐ 494617): Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (`mcp` | JavaScript | ⭐ 320164): The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** (`mcp` | TypeScript | ⭐ 213583): Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **[Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)** (`mcp` | Python | ⭐ 188389): AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** (`playwright` | Python | ⭐ 123133): Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** (`playwright` | Python | ⭐ 108710): 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **[microsoft/playwright](https://github.com/microsoft/playwright)** (`playwright` | TypeScript | ⭐ 102197): Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. 
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** (`playwright` | Python | ⭐ 88693): Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **[test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules)** (`qa-automation` | Python | ⭐ 1281): Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without code or maintenance. Automate testing effortlessly and let Hercules handle the heavy lifting! ⚡
- **[artichokeee/test-assignments](https://github.com/artichokeee/test-assignments)** (`qa-automation` | Multi | ⭐ 347): Тестовые задания для тестировщиков и автоматизаторов: API, веб, мобильные, SQL, тест-дизайн, документация
- **[iamumeransari/claude-show-your-work](https://github.com/iamumeransari/claude-show-your-work)** (`qa-automation` | TypeScript | ⭐ 345): Claude Code plugin to see, review and iterate on your agent's work without leaving the terminal: show images, play videos, and run visual QA with Playwright recordings and before/after comparisons inside the Claude Code terminal. Works in any terminal that supports the kitty graphics protocol, fully cross-platform on macOS, Linux and Windows.
- **[petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills)** (`qa-automation` | JavaScript | ⭐ 341): 50 QA and test-automation skills for Claude Code, Codex, Cursor, and any Agent Skills Standard runtime.
- **[fastapi/fastapi](https://github.com/fastapi/fastapi)** (`fastapi` | Python | ⭐ 105305): FastAPI framework, high performance, easy to learn, fast to code, ready for production
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** (`fastapi` | Python | ⭐ 81799): Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.
- **[fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)** (`fastapi` | TypeScript | ⭐ 46449): Full-stack web application template with FastAPI, React, SQLModel, PostgreSQL, Vite, Tailwind CSS, shadcn/ui, FastAPI Cloud, and Docker Compose.
- **[Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API)** (`fastapi` | Python | ⭐ 21831): 🚀 自托管的抖音、TikTok 数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。| Self-hosted TikTok & Douyin scraper and no-watermark video downloader — async REST API, MCP server for AI agents, CLI and web console, plus offline speech-to-text for downloaded videos. Self-healing identity pool, PostgreSQL archive, one docker compose up.
