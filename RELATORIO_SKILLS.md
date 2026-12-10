# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-10 (UTC)  
**Amostra analisada:** 88 vagas abertas (Remotive + Arbeitnow), 20 manchetes (Brasil & Global) e 20 repositórios emergentes no GitHub.

---

## 1. O que o mercado global e brasileiro está exigindo agora  
| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (crescimento rápido) |
|-----------|--------------------------------------------|---------------------------------------------|
| **Backend & Linguagens** | Java / Spring Boot (10,2 %), TypeScript (6,8 %), Python (4,5 %), Node.js (4,5 %) | Go (5,7 %), FastAPI (1,1 %) |
| **Frontend & Full‑Stack** | React (10,2 %), Next.js (6,8 %) | — |
| **Infra / Cloud** | Docker (4,5 %), PostgreSQL/SQL (4,5 %) | AWS (9,1 %), Azure/GCP (9,1 %), Kubernetes (3,4 %), Terraform/IaC (2,3 %) |
| **IA & Automação** | — | n8n / Workflow Automation (8 %), AI Agents / Multi‑Agent (6,8 %), Prompt Engineering / Guardrails (2,3 %), LLM Evaluation / AI QA (2,3 %), RAG, LangChain (≈1 % cada) |
| **CI/CD** | Git, GitHub Actions (1,1 %) | CI/CD mais profundo (pipeline completo, testes de carga, canary) |

**Resumo:**  
- **Consolidadas** (Java, React, TypeScript, Docker, SQL) ainda são a base que 60 % + das vagas pedem.  
- **Emergentes** (cloud‑native, automação de fluxos com n8n, agentes de IA, Go, Prompt Engineering) estão crescendo rapidamente e já aparecem em quase 30 % das vagas analisadas.  

> **O que isso significa:** para ser “competitiva” hoje basta dominar as consolidadas, mas para se destacar e garantir vagas de nível sênior ou “AI‑Enabled”, é preciso acrescentar ao menos duas das áreas emergentes, preferencialmente cloud + IA‑automation.

---

## 2. Pontos fortes da sua stack atual (o que já te torna competitiva)  

| Sua habilidade | Correspondência com a demanda | Por que vale |
|----------------|------------------------------|--------------|
| **Java + Spring Boot** | 9 vagas (10,2 %) | Backend corporativo ainda dominante; boa base para micro‑serviços e integração com cloud. |
| **React + TypeScript** | 9 + 6 vagas (≈16,5 %) | Front‑end moderno, alta taxa de adoção em produtos SaaS. |
| **Python + FastAPI** | 4 + 1 vagas (≈5 %) | API rápida, cada vez mais usada em projetos de IA/ML. |
| **SQL (PostgreSQL, SQLite)** | 4 vagas (4,5 %) | Dados relacionais são “coração” de 70 % das aplicações. |
| **Git + GitHub Actions** | 1 vaga (1,1 %) + experiência prática | Base essencial de CI/CD; já tem familiaridade com pipelines. |
| **Vercel (deployment)** | Não aparece nas vagas, mas demonstra conhecimento de plataformas serverless. |
| **QA Smoke Testing** | Não listado, mas indica mindset de qualidade. |
| **RAG, LLM Integration, Prompt Injection Safeguards** | Aparecem nas vagas emergentes (RAG, Prompt Engineering) | Diferencial competitivo em projetos de IA. |

**Conclusão:** Você já cobre **quase todas** as habilidades consolidadas mais requisitadas e ainda tem um pé nas áreas emergentes de IA. Isso a coloca como candidata forte para vagas full‑stack sênior e para times que estão começando a integrar LLMs.

---

## 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| # | Ferramenta / Conceito | Por que estudar agora (prioridade) |
|---|-----------------------|------------------------------------|
| **1** | **AWS (ou Azure/GCP) – serviços de compute, storage e IA (SageMaker, Vertex AI)** | Cloud é a segunda maior categoria nas vagas (≈18 % combinadas). Dominar ao menos um provedor permite migrar APIs Spring/FastAPI para ambientes serverless, usar RDS/Aurora, e integrar LLMs via serviços gerenciados. |
| **2** | **Docker + Docker Compose** | Só 4,5 % das vagas citam explicitamente, mas **Docker é pré‑requisito** para trabalhar com Kubernetes, Terraform e CI/CD avançado. Sem containerização, a entrega de agentes IA e pipelines de QA fica limitada. |
| **3** | **Kubernetes (ou alternativa managed – EKS, GKE, AKS)** | Complementa Docker e cloud; permite orquestrar workloads de IA (LLM inference) e testes de carga distribuídos. Aparece em 3,4 % das vagas, mas é requisito em empresas que adotam “cloud‑native”. |
| **4** | **n8n (ou outra plataforma de workflow automation) + Prompt Engineering** | Aparece em 8 % das vagas e está ligada ao seu conhecimento de RAG/LLM. Aprender a criar fluxos que acionam LLMs, APIs e testes automatizados diferencia você como “AI‑Automation Engineer”. |
| **5** | **Observabilidade (Prometheus + Grafana ou OpenTelemetry)** | Não está na lista, mas equipes que usam Kubernetes e cloud exigem métricas e tracing. Complementa QA e demonstra capacidade de monitorar pipelines de IA em produção. |

**Ordem recomendada:**  
1️⃣ Cloud (AWS) → 2️⃣ Docker → 3️⃣ Kubernetes → 4️⃣ n8n + Prompt Engineering → 5️⃣ Observabilidade.  
Essa sequência garante que cada nova camada se baseie na anterior, evitando “pular etapas” e facilitando a construção de um projeto completo.

---

## 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

### Projeto: **“AI‑Driven QA Bot for a Micro‑service e‑Commerce”**  
Um pipeline que, a cada *pull request*, executa testes de integração, gera relatórios de qualidade e, usando um agente LLM, sugere correções ou melhorias. Tudo rodando em containers no AWS (ECS/Fargate) e orquestrado por Kubernetes, com workflows n8n para disparar o agente.

| Dia | Atividade | Resultado esperado (commit) |
|-----|-----------|-----------------------------|
| **1** | **Setup infra**: criar conta AWS (Free Tier), provisionar VPC, RDS PostgreSQL, EKS (ou usar **k3s** local + Terraform). Commit `infra/terraform/*`. | Infra como código pronta. |
| **2** | **Dockerizar** a API de exemplo (FastAPI) e o front (React). Criar `docker-compose.yml` + `Dockerfile`s. Commit `services/*`. | Imagens locais testáveis. |
| **3** | **CI/CD**: GitHub Actions que (a) build Docker, (b) push para ECR, (c) deploy no EKS via `kubectl`. Incluir stage de *unit* + *smoke* tests. Commit `.github/workflows/ci.yml`. | Pipeline automático funcionando. |
| **4** | **QA Automation**: escrever testes end‑to‑end com **Playwright** (TypeScript) que cobrem fluxo de compra. Commit `tests/e2e/*`. | Cobertura de UI + API. |
| **5** | **n8n workflow**: criar fluxo que, ao receber webhook do GitHub (PR opened), dispara o agente LLM (via Gemini/Groq) que analisa o diff, consulta os resultados dos testes e gera um comentário no PR com *suggested fixes*. Commit `n8n/workflow.json`. | Integração AI‑QA completa. |
| **6** | **Prompt Engineering & Guardrails**: definir prompts que pedem ao LLM “explique o motivo do teste falhar” e “sugira código de correção”. Implementar verificação de *prompt injection* usando sua experiência atual. Commit `ai/prompt_templates/*`. | Segurança e qualidade dos prompts. |
| **

---

## Ranking Quantitativo das Habilidades nas Vagas (2026-12-10)

| # | Habilidade / Ferramenta | Área | Perfil | Frequência nas Vagas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Java / Spring Boot** | Backend & Linguagens | Consolidada | 9 (10.2%) |
| 2 | **React** | Full-Stack & Frontend | Consolidada | 9 (10.2%) |
| 3 | **AWS** | Dados & Infra | Consolidada | 8 (9.1%) |
| 4 | **Azure / GCP** | Dados & Infra | Consolidada | 8 (9.1%) |
| 5 | **n8n / Workflow Automation** | IA & Automação | Moderna | 7 (8%) |
| 6 | **AI Agents / Multi-Agent** | IA & Automação | Emergente | 6 (6.8%) |
| 7 | **TypeScript** | Backend & Linguagens | Consolidada | 6 (6.8%) |
| 8 | **Next.js** | Full-Stack & Frontend | Moderna | 6 (6.8%) |
| 9 | **Go (Golang)** | Backend & Linguagens | Moderna | 5 (5.7%) |
| 10 | **Python** | Backend & Linguagens | Consolidada | 4 (4.5%) |
| 11 | **Node.js** | Backend & Linguagens | Consolidada | 4 (4.5%) |
| 12 | **PostgreSQL / SQL** | Dados & Infra | Consolidada | 4 (4.5%) |
| 13 | **Docker** | Dados & Infra | Consolidada | 4 (4.5%) |
| 14 | **Kubernetes** | Dados & Infra | Consolidada | 3 (3.4%) |
| 15 | **LLM Evaluation / AI QA** | QA & Testes | Emergente | 2 (2.3%) |
| 16 | **Prompt Engineering / Guardrails** | IA & Automação | Moderna | 2 (2.3%) |
| 17 | **Redis** | Dados & Infra | Consolidada | 2 (2.3%) |
| 18 | **Terraform / IaC** | Dados & Infra | Consolidada | 2 (2.3%) |
| 19 | **RAG (Retrieval-Augmented Generation)** | IA & Automação | Moderna | 1 (1.1%) |
| 20 | **LangChain / LangGraph** | IA & Automação | Moderna | 1 (1.1%) |
| 21 | **FastAPI** | Backend & Linguagens | Moderna | 1 (1.1%) |
| 22 | **CI/CD (GitHub Actions / GitLab CI)** | Dados & Infra | Consolidada | 1 (1.1%) |
| 23 | **Linux** | Dados & Infra | Consolidada | 1 (1.1%) |
| 24 | **OpenTelemetry / Grafana** | Dados & Infra | Moderna | 1 (1.1%) |

---

## Repositórios e Ferramentas em Ascensão no GitHub (Últimos 30 dias)

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** (`ai-agent` | Python | ⭐ 269919): The agent that grows with you
- **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`ai-agent` | Python | ⭐ 119225): Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** (`ai-agent` | JavaScript | ⭐ 87762): Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)** (`ai-agent` | Python | ⭐ 83711): AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He
- **[morluto/rea](https://github.com/morluto/rea)** (`mcp` | TypeScript | ⭐ 495358): Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (`mcp` | JavaScript | ⭐ 320616): The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** (`mcp` | TypeScript | ⭐ 213665): Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **[Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)** (`mcp` | Python | ⭐ 188421): AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** (`playwright` | Python | ⭐ 123175): Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** (`playwright` | Python | ⭐ 108858): 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **[microsoft/playwright](https://github.com/microsoft/playwright)** (`playwright` | TypeScript | ⭐ 102250): Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. 
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** (`playwright` | Python | ⭐ 88762): Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **[test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules)** (`qa-automation` | Python | ⭐ 1281): Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without code or maintenance. Automate testing effortlessly and let Hercules handle the heavy lifting! ⚡
- **[artichokeee/test-assignments](https://github.com/artichokeee/test-assignments)** (`qa-automation` | Multi | ⭐ 348): Тестовые задания для тестировщиков и автоматизаторов: API, веб, мобильные, SQL, тест-дизайн, документация
- **[iamumeransari/claude-show-your-work](https://github.com/iamumeransari/claude-show-your-work)** (`qa-automation` | TypeScript | ⭐ 346): Claude Code plugin to see, review and iterate on your agent's work without leaving the terminal: show images, play videos, and run visual QA with Playwright recordings and before/after comparisons inside the Claude Code terminal. Works in any terminal that supports the kitty graphics protocol, fully cross-platform on macOS, Linux and Windows.
- **[petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills)** (`qa-automation` | JavaScript | ⭐ 342): 50 QA and test-automation skills for Claude Code, Codex, Cursor, and any Agent Skills Standard runtime.
- **[fastapi/fastapi](https://github.com/fastapi/fastapi)** (`fastapi` | Python | ⭐ 105323): FastAPI framework, high performance, easy to learn, fast to code, ready for production
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** (`fastapi` | Python | ⭐ 81824): Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.
- **[fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)** (`fastapi` | TypeScript | ⭐ 46456): Full-stack web application template with FastAPI, React, SQLModel, PostgreSQL, Vite, Tailwind CSS, shadcn/ui, FastAPI Cloud, and Docker Compose.
- **[Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API)** (`fastapi` | Python | ⭐ 21851): 🚀 自托管的抖音、TikTok 数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。| Self-hosted TikTok & Douyin scraper and no-watermark video downloader — async REST API, MCP server for AI agents, CLI and web console, plus offline speech-to-text for downloaded videos. Self-healing identity pool, PostgreSQL archive, one docker compose up.
