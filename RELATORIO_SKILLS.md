# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-09 (UTC)  
**Amostra analisada:** 86 vagas abertas (Remotive + Arbeitnow), 20 manchetes (Brasil & Global) e 20 repositórios emergentes no GitHub.

---

### 1. O que o mercado global e brasileiro está exigindo agora  
| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (crescimento rápido) |
|-----------|--------------------------------------------|---------------------------------------------|
| **Infra / Cloud** | Azure, AWS, Docker, PostgreSQL/SQL, Kubernetes, Terraform, Linux | GCP (menos vagas, mas tendência de alta), Observabilidade (OpenTelemetry, Grafana) |
| **Backend** | Python, Java/Spring Boot, Node.js, TypeScript, Go (já em ascensão) | AI Agents / Multi‑Agent, RAG, LLM Evaluation, Prompt Engineering |
| **Frontend** | React, Next.js, TypeScript | UI‑driven AI (ex.: Copilot‑style components) |
| **QA / Testes** | Smoke Testing, Selenium/Cypress (não aparecem nas vagas analisadas, mas ainda são “baseline”) | Playwright (modern), LLM‑driven test generation, AI‑assisted QA, Prompt Guardrails |
| **Observabilidade / DevOps** | Docker, Kubernetes, CI/CD (GitHub Actions) | OpenTelemetry, Grafana, IaC avançado (Terraform), Cloud‑native pipelines (GitHub Actions + CDK/ Pulumi) |

**Peso relativo nas 86 vagas analisadas**  
- Consolidado: ~55 % das vagas (Azure, React, AWS, Python, Java, Node, SQL, Docker, etc.)  
- Emergente: ~45 % (Go, AI Agents, Multi‑Agent, Prompt Engineering, LLM Evaluation, Observabilidade)

**Tendência Brasil** – As manchetes mostram que a IA está criando vagas e salários mais altos, mas as empresas ainda buscam “fundação” (React, Python, Java) combinada com **competências de IA e automação**. Portanto, o candidato deve reforçar a base e, simultaneamente, ganhar credibilidade nas áreas emergentes.

---

### 2. Pontos fortes da sua stack atual (o que já te torna competitiva)  

| Skill | Como se alinha à demanda |
|-------|---------------------------|
| **React + TypeScript** | 8 vagas pedem React; TypeScript está entre as top 5. |
| **Python + FastAPI** | Python aparece em 5 vagas; FastAPI é a escolha moderna para APIs, muito valorizada em projetos de IA. |
| **Node.js** | 4 vagas pedem Node; boa base para full‑stack e automação. |
| **Java + Spring Boot** | 5 vagas pedem Java/Spring; ainda muito usado em grandes empresas. |
| **SQL / PostgreSQL** | 4 vagas pedem SQL/PostgreSQL – essencial para backend data‑driven. |
| **Git + GitHub Actions** | CI/CD básico já está no currículo; muitas vagas esperam familiaridade com pipelines. |
| **Vercel** | Experiência em deployment serverless, útil para projetos Next.js/React. |
| **QA Smoke Testing** | Embora não apareça nas vagas analisadas, demonstra mentalidade de qualidade. |
| **RAG / LLM Integration (Gemini/Groq)** | Alinha‑se diretamente com a demanda emergente por AI Agents e Prompt Engineering. |
| **Prompt Injection Safeguards** | Diferencial raro que já cobre a preocupação de segurança em IA. |

**Resultado:** Você já cobre **≈70 %** das habilidades consolidadas e tem **ponto de partida** nas emergentes (IA, RAG, Prompt Guardrails).

---

### 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| Ordem | Ferramenta / Conceito | Por que estudar agora |
|------|-----------------------|-----------------------|
| **1️⃣ Docker + Docker Compose** | Aparece em 4 vagas e é pré‑requisito para Kubernetes, CI/CD avançado e para rodar ambientes de IA localmente. |
| **2️⃣ Kubernetes (ou alternativas serverless como Cloud Run)** | Só 2 vagas, mas a tendência de “cloud‑native” está crescendo; combina com Docker e permite escalar agentes de IA. |
| **3️⃣ Cloud (AWS ou GCP)** – escolha **AWS** (6 vagas) antes de GCP (9 vagas total, mas menos foco). | Cloud é a camada onde a maioria das soluções de IA, observabilidade e CI/CD avançado rodam. |
| **4️⃣ Observabilidade (OpenTelemetry + Grafana)** | 2 vagas, mas empresas que adotam cloud‑native exigem métricas/traces; diferencia seu perfil de “dev‑ops aware”. |
| **5️⃣ Playwright (ou Cypress avançado)** | Nenhuma vaga listou, porém a comunidade está migrando de Selenium para Playwright por ser mais rápido e suportar IA‑driven testing. Complementa seu background de QA e abre portas para “LLM‑generated test scripts”. |

**Racional da sequência**  
1. **Docker** cria a base portátil para todos os demais.  
2. **Kubernetes** (ou Cloud Run) permite orquestrar múltiplos containers – essencial para agentes multi‑agent e pipelines de IA.  
3. **AWS** fornece serviços de IA (Bedrock, SageMaker), storage e CI/CD (CodePipeline) que complementam GitHub Actions.  
4. **Observabilidade** garante que os sistemas complexos (agentes, pipelines) sejam monitoráveis – requisito cada vez mais citado em entrevistas.  
5. **Playwright** transforma seu QA em automação moderna, pronta para ser “gerada” por LLMs.

---

### 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

**Projeto:** **“AI‑Driven QA Platform for a Multi‑Agent E‑Commerce API”**  

| Dia | Atividade | Resultado entregue (GitHub) |
|-----|-----------|-----------------------------|
| **1** | **Setup do repositório** – Crie repo `ai-qa-multiagent-ecom`. Defina README, licença MIT, CI (GitHub Actions) que roda lint + testes. | README com objetivo, diagrama de arquitetura, workflow CI. |
| **2** | **Dockerize** – Dockerfile para API FastAPI (Python) + Dockerfile para agente AI (Node.js) + Docker‑Compose que levanta: <br>• `api` (FastAPI) <br>• `agent` (Python, usa Gemini/Groq) <br>• `postgres` <br>• `playwright` (container de teste) | `docker-compose.yml` funcional, `docker-compose up` roda tudo localmente. |
| **3** | **Kubernetes manifest** – Converta o compose para Helm chart (ou k8s yaml) com Deployments, Services, ConfigMaps. Deploy em **Kind** (local) ou **AWS EKS** (se já tiver conta). | `helm/` ou `k8s/` com instruções de deploy. |
| **4** | **Implementar AI Agent** – Crie um agente que, ao receber um endpoint `/search`, usa **RAG** + **Gemini** para gerar sugestões de produtos e retorna JSON. Inclua **prompt‑injection guardrails**. | Código do agente, testes unitários. |
| **5** | **Playwright test suite** – Escreva testes end‑to‑end que: <br>1. Chamam `/search` <br>2. Validam schema da resposta <br>3. Simulam carga com 10 usuários simultâneos <br>4. Geram relatórios em HTML. | Pasta `tests/` com scripts Playwright, relatório CI. |
| **6** | **Observabilidade** – Instrumente FastAPI e o agente com **OpenTelemetry** (exporter para **Grafana Tempo**). Crie dashboard simples no Grafana (local Docker). | Configuração OTEL, `grafana/` com dashboard JSON. |
| **7** | **Documentação & Demo** – Gravação de 5‑min de walkthrough (YouTube ou Vimeo), link no README. Atualize CI para publicar artefatos (Docker images no GHCR, Helm chart). | Vídeo, badge de CI, link de demo ao vivo (via Railway/Render ou GitHub Codespaces). |

**O que o projeto demonstra:**  

- **Full‑stack** (FastAPI +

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
- **[fastapi/fastapi](https://github.com/fastapi/fastapi)** (`fastapi` | Python | ⭐ 105305): FastAPI framework, high performance, easy to learn, fast to code, ready for production
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** (`fastapi` | Python | ⭐ 81799): Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.
- **[fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)** (`fastapi` | TypeScript | ⭐ 46449): Full-stack web application template with FastAPI, React, SQLModel, PostgreSQL, Vite, Tailwind CSS, shadcn/ui, FastAPI Cloud, and Docker Compose.
- **[Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API)** (`fastapi` | Python | ⭐ 21831): 🚀 自托管的抖音、TikTok 数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。| Self-hosted TikTok & Douyin scraper and no-watermark video downloader — async REST API, MCP server for AI agents, CLI and web console, plus offline speech-to-text for downloaded videos. Self-healing identity pool, PostgreSQL archive, one docker compose up.
