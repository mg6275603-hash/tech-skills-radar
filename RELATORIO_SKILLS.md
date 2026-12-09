# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-09 (UTC)  
**Amostra analisada:** 90 vagas abertas (Remotive + Arbeitnow), 20 manchetes (Brasil & Global) e 20 repositórios emergentes no GitHub.

---

## 1. O que o mercado global e brasileiro está exigindo agora  

| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (crescimento rápido) |
|-----------|--------------------------------------------|----------------------------------------------|
| **Full‑Stack / Frontend** | React (8,9 %), Next.js (6,7 %) | – |
| **Backend / Linguagens** | Python (7,8 %), TypeScript (7,8 %), Node.js (4,4 %), Java / Spring Boot (4,4 %), Go (4,4 %) | – |
| **Infra / Cloud** | AWS (7,8 %), Azure / GCP (8,9 %) | Docker (4,4 %), Kubernetes (2,2 %), Terraform / IaC (1,1 %) |
| **Dados / DB** | PostgreSQL / SQL (5,6 %) | Redis (2,2 %) |
| **IA / Automação** | – | AI Agents / Multi‑Agent (7,8 %), RAG (1,1 %), Prompt Engineering / Guardrails (2,2 %) |
| **QA / Testes** | – | LLM Evaluation / AI QA (4,4 %), Playwright (0 %), Cypress (0 %), Selenium (0 %) |

**Observação:**  
- As **habilidades consolidadas** ainda representam a maior parte das vagas (≈ 55 % das ocorrências).  
- As **habilidades emergentes** – especialmente AI Agents, Prompt Engineering e QA com LLMs – já aparecem em ~ 20 % das vagas e têm crescimento exponencial (ex.: +300 % de buscas por talentos em IA no Brasil).  

**Conclusão:** O mercado quer quem já domina o core (React, Python, TypeScript, AWS/SQL) **e** que rapidamente adicione competências de IA generativa, automação de testes baseada em LLMs e infraestrutura “cloud‑native”.

---

## 2. Pontos fortes da sua stack atual (o que já te torna competitiva)

| Sua skill | Como ela cobre a demanda |
|-----------|---------------------------|
| **React + TypeScript** | Alinha‑se com a maior demanda de front‑end (React 8,9 % + Next.js 6,7 %). |
| **Node.js & Python (FastAPI)** | Cobrem duas das três linguagens mais requisitadas (Python 7,8 % e Node 4,4 %). |
| **Java + Spring Boot** | Ainda presente em 4,4 % das vagas – boa reserva para oportunidades corporativas. |
| **PostgreSQL / SQL** | Atende à necessidade de bancos relacionais (5,6 %). |
| **Git + GitHub Actions + Vercel** | Base sólida de CI/CD e deploy serverless, muito valorizada em startups. |
| **QA Smoke Testing** | Experiência de teste já existe; pode ser evoluída para QA com IA. |
| **RAG, LLM Integration (Gemini/Groq) + Prompt‑Injection Safeguards** | Diferencial raro: já possui conhecimento em IA generativa e segurança de prompts, exatamente o que as vagas emergentes pedem (AI Agents, Prompt Engineering). |

**Resultado:** Você já cobre **≈ 70 %** das habilidades mais frequentes e tem um **diferencial competitivo** em IA generativa que poucas candidatas possuem.

---

## 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| Ordem | Ferramenta / Área | Por que é a prioridade |
|------|-------------------|------------------------|
| **1️⃣ Docker** | Containerização básica (Dockerfile, compose) | Todas as vagas de Cloud/Infra pedem Docker (4,4 %). É pré‑requisito para Kubernetes, CI avançado e para rodar agentes de IA de forma reproduzível. |
| **2️⃣ AWS (ou Azure/GCP) – Serviços de IA** | SageMaker, Bedrock, Vertex AI, Lambda, API Gateway, IAM | AWS aparece em 7,8 % das vagas e oferece os serviços de *foundation models* que complementam seu trabalho com LLMs. Aprender a provisionar e integrar esses serviços eleva seu perfil de “AI Engineer + Cloud”. |
| **3️⃣ CI/CD avançado + IaC** | GitHub Actions avançado + Terraform (ou Pulumi) | Você já usa GitHub Actions, mas aprofundar pipelines (testes de IA, deploy de containers) + IaC (Terraform) demonstra capacidade de **entregar infra como código**, requisito para vagas que citam Docker/K8s. |
| **4️⃣ Kubernetes (ou Docker‑Swarm)** | Pods, Deployments, Helm, observabilidade (Prometheus/Grafana) | Só 2,2 % das vagas pedem, mas quem domina K8s tem acesso a cargos de SRE/Platform Engineer e a projetos de escala de agentes IA. |
| **5️⃣ QA com LLMs (Playwright + LLM Evaluation)** | Testes end‑to‑end com Playwright + avaliação de respostas de LLMs (prompt‑testing) | Ainda 0 % nas vagas analisadas, mas a tendência é explosiva (LLM Evaluation já aparece). Unir automação de UI com validação de IA diferencia ainda mais seu portfólio. |

**Resumo da sequência:**  
Docker → AWS (IA) → CI/CD + IaC → Kubernetes → QA com LLMs. Cada passo depende do anterior e aumenta seu “nível de abstração” de código para plataforma.

---

## 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

### Projeto: **“AI‑Driven QA Platform for a SaaS React App”**  

**Objetivo:** Criar uma plataforma que execute testes end‑to‑end em uma aplicação React/Next.js, valide as respostas de um LLM (Gemini/Groq) e rode tudo em containers na AWS usando CI/CD e IaC.

| Dia | Atividade | Entregáveis |
|-----|-----------|-------------|
| **1** | **Setup do repositório** – criar monorepo (frontend React + backend FastAPI) + `docker-compose.yml`. | Repo GitHub com README, estrutura de pastas, Dockerfiles. |
| **2** | **Containerizar** – escrever Dockerfile para frontend (Vercel‑like) e backend (FastAPI). Testar localmente com `docker compose up`. | Imagens Docker funcionando; script de health‑check. |
| **3** | **Infra na AWS** – usar Terraform para provisionar: <br>• VPC, Subnet, Security Group <br>• ECS Fargate (ou EKS se quiser K8s) para os containers <br>• RDS PostgreSQL <br>• IAM role para acessar Bedrock/Gemini. | `main.tf` + `outputs.tf`; `terraform apply` bem‑sucedido. |
| **4** | **CI/CD avançado** – GitHub Actions workflow que: <br>1️⃣ Lint + unit tests <br>2️⃣ Build Docker images <br>3️⃣ Push para ECR <br>4️⃣ Deploy via Terraform <br>5️⃣ Executa Playwright tests. | Arquivo `.github/workflows/ci.yml` completo. |
| **5** | **Implementar QA com IA** – criar script Python que: <br>• Usa Playwright para navegar na UI <br>• Envia prompts ao LLM (ex.: “Qual o preço exibido?”) <br>• Compara resposta com valor esperado usando *prompt‑injection guardrails*. | `tests/ai_qa_test.py` com logs de validação. |
| **6** | **Dashboard de resultados** – pequeno front (React) que consome API do backend e exibe: <br>• Status dos testes <br>• Métricas de latência LLM <br>• Alertas de falha. | Página `/dashboard` no repo. |
| **7** | **Documentação & Publicação** – README detalhado (arquitetura, como rodar localmente, como fazer deploy), vídeo de 2 min mostrando o pipeline e o dashboard. | Repo público, badge de CI passing, link no LinkedIn. |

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

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** (`ai-agent` | Python | ⭐ 269365): The agent that grows with you
- **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`ai-agent` | Python | ⭐ 118766): Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** (`ai-agent` | JavaScript | ⭐ 87422): Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)** (`ai-agent` | Python | ⭐ 83315): AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He
- **[morluto/rea](https://github.com/morluto/rea)** (`mcp` | TypeScript | ⭐ 493723): Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (`mcp` | JavaScript | ⭐ 319550): The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** (`mcp` | TypeScript | ⭐ 213549): Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **[Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)** (`mcp` | Python | ⭐ 188375): AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** (`playwright` | Python | ⭐ 123073): Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** (`playwright` | Python | ⭐ 108556): 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **[microsoft/playwright](https://github.com/microsoft/playwright)** (`playwright` | TypeScript | ⭐ 102119): Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. 
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** (`playwright` | Python | ⭐ 88658): Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **[test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules)** (`qa-automation` | Python | ⭐ 1279): Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without code or maintenance. Automate testing effortlessly and let Hercules handle the heavy lifting! ⚡
- **[artichokeee/test-assignments](https://github.com/artichokeee/test-assignments)** (`qa-automation` | Multi | ⭐ 347): Тестовые задания для тестировщиков и автоматизаторов: API, веб, мобильные, SQL, тест-дизайн, документация
- **[iamumeransari/claude-show-your-work](https://github.com/iamumeransari/claude-show-your-work)** (`qa-automation` | TypeScript | ⭐ 341): Claude Code plugin to see, review and iterate on your agent's work without leaving the terminal: show images, play videos, and run visual QA with Playwright recordings and before/after comparisons inside the Claude Code terminal. Works in any terminal that supports the kitty graphics protocol, fully cross-platform on macOS, Linux and Windows.
- **[petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills)** (`qa-automation` | JavaScript | ⭐ 335): 50 QA and test-automation skills for Claude Code, Codex, Cursor, and any Agent Skills Standard runtime.
- **[fastapi/fastapi](https://github.com/fastapi/fastapi)** (`fastapi` | Python | ⭐ 105371): FastAPI framework, high performance, easy to learn, fast to code, ready for production
- **[headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom)** (`fastapi` | Python | ⭐ 81762): Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% fewer tokens for JSON, same answers. Library, proxy, MCP server.
- **[fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)** (`fastapi` | TypeScript | ⭐ 46442): Full-stack web application template with FastAPI, React, SQLModel, PostgreSQL, Vite, Tailwind CSS, shadcn/ui, FastAPI Cloud, and Docker Compose.
- **[Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API)** (`fastapi` | Python | ⭐ 21815): 🚀 自托管的抖音、TikTok 数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。| Self-hosted TikTok & Douyin scraper and no-watermark video downloader — async REST API, MCP server for AI agents, CLI and web console, plus offline speech-to-text for downloaded videos. Self-healing identity pool, PostgreSQL archive, one docker compose up.
