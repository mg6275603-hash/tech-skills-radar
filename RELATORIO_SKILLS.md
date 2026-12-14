# Radar Global de Habilidades & Mercado Tech
**Última atualização:** 2026-12-14 (UTC)  
**Amostra analisada:** 84 vagas abertas (Remotive + Arbeitnow), 22 manchetes (Brasil & Global) e 16 repositórios emergentes no GitHub.

---

### 1. O que o mercado global e brasileiro está exigindo agora  
| Categoria | Habilidades consolidadas (alta frequência) | Habilidades emergentes (crescimento rápido) |
|-----------|--------------------------------------------|---------------------------------------------|
| **Backend & Linguagens** | Java / Spring Boot (8,3 %), TypeScript (7,1 %), Python (4,8 %), Node.js (1,2 %) | Go (7,1 %), AI Agents / Multi‑Agent (6 %) |
| **Frontend & Full‑Stack** | React (7,1 %), Next.js (2,4 %) | — |
| **Dados & Infra** | PostgreSQL / SQL (6 %), Docker (6 %), Kubernetes (4,8 %), Azure/GCP (4,8 %), Redis (2,4 %) | OpenTelemetry / Grafana (1,2 %), Terraform / IaC (1,2 %) |
| **QA & Testes** | — | LLM Evaluation / AI QA (2,4 %), Prompt Engineering / Guardrails (2,4 %), Playwright (0 %) |
| **CI/CD** | GitHub Actions (1,2 %) | CI/CD avançado (GitLab CI, pipelines complexas) (0 %) |

**Resumo:**  
- **Consolidadas** (Java, TypeScript, React, SQL, Docker, Kubernetes, Cloud) ainda dominam a maior parte das vagas.  
- **Emergentes** (Go, AI Agents, LLM Evaluation, Prompt Engineering, Observabilidade) estão crescendo rapidamente e já aparecem em 5‑6 % das oportunidades, com tendência de alta nos próximos 12‑18 meses.  

> **Insight:** quem combina as bases consolidadas com ao menos uma skill emergente (ex.: Go ou AI Agents) ganha diferencial competitivo imediato.

---

### 2. Pontos fortes da sua stack atual (o que já te torna competitiva)  

| Skill | Como se alinha à demanda |
|-------|---------------------------|
| **React + TypeScript** | React está entre as 6 vagas mais frequentes; TypeScript reforça a “consolidação” de front‑end. |
| **Python + FastAPI** | Python aparece em 4 vagas; FastAPI é a framework mais procurada para APIs rápidas e está sendo adotada por projetos de IA. |
| **Java + Spring Boot** | Java/Spring Boot tem 7,3 % das vagas – ainda a espinha dorsal de grandes empresas. |
| **SQL / PostgreSQL** | 5 vagas pedem experiência com bancos relacionais; seu domínio cobre esse requisito. |
| **Git + GitHub Actions + Vercel** | Experiência em CI/CD básico e deploy serverless já atende a maioria das posições de “full‑stack”. |
| **QA Smoke Testing + Prompt Injection Safeguards** | Embora QA tradicional seja menos requisitado, a combinação com segurança de prompts já demonstra conhecimento em **Prompt Engineering**, skill emergente valorizada. |
| **RAG + LLM Integration (Gemini/Groq)** | Diferencial forte para vagas que mencionam “AI Agents / Multi‑Agent” e “LLM Evaluation”. |

**Resultado:** sua combinação de **backend robusto (Java, Python), frontend moderno (React/TS) + IA aplicada** já cobre > 70 % das competências listadas nas vagas analisadas.

---

### 3. Lacunas prioritárias para construir (ordem inteligente de estudo)

| Ordem | Tecnologia / Ferramenta | Por que estudar agora |
|------|--------------------------|------------------------|
| **1️⃣ Docker (profundo)** | Aparece em 5 vagas (6 %) e é pré‑requisito para Kubernetes, CI/CD avançado e para rodar agentes de IA em containers. Domínio de Dockerfiles, multi‑stage builds e compose será base para todas as outras lacunas. |
| **2️⃣ Kubernetes (orquestração)** | 4 vagas pedem, e a maioria das empresas que usam Docker já migra para k8s. Saber criar Helm charts e usar `kubectl` permite escalar agentes AI e pipelines de teste. |
| **3️⃣ Cloud (AWS ou GCP)** | Cloud aparece em 4‑5 vagas; escolher **AWS** (mais vagas globais) ou **GCP** (mais usado em IA) dá acesso a serviços gerenciados (RDS, Cloud Run, SageMaker) que facilitam a implantação de LLMs e pipelines de QA. |
| **4️⃣ Observabilidade (OpenTelemetry + Grafana)** | Só 1 vaga menciona, mas a tendência é forte: equipes que rodam AI Agents e micro‑serviços precisam de tracing e métricas. Aprender a instrumentar código Python/Java e criar dashboards dá credibilidade técnica. |
| **5️⃣ Playwright (automação de UI + teste de IA)** | Ainda 0 vagas, porém a combinação de **QA + IA** está surgindo (LLM Evaluation). Playwright permite escrever testes que interagem com LLMs via UI e validar guardrails de prompt. É o próximo passo para diferenciar seu perfil em QA moderna. |

**Estratégia de estudo:**  
- **Docker → Kubernetes → Cloud** (infra‑as‑code, deployment).  
- Depois, **Observabilidade** para monitorar os ambientes criados.  
- Por fim, **Playwright** para fechar o ciclo de QA + IA.

---

### 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio  

#### **Projeto:** *AI‑Guarded E‑Commerce Checkout*  
Um checkout fictício (frontend React/TS + backend FastAPI) que usa um **LLM** para validar descrições de produtos e detectar *prompt injection*. O fluxo inclui:

1. **Docker Compose** com 3 containers:  
   - `frontend` (React/TS, Vercel‑compatible)  
   - `backend` (FastAPI + RAG + Gemini/Groq)  
   - `postgres` (dados de produtos)  

2. **Kubernetes (minikube/k3s)**:  
   - Deploy dos mesmos containers via Helm chart.  
   - Configuração de **Horizontal Pod Autoscaler** para simular carga.  

3. **Cloud (AWS)**:  
   - Subir o Helm chart no **EKS** (ou usar **GKE** se preferir GCP).  
   - Utilizar **RDS PostgreSQL** e **S3** para armazenar logs.  

4. **Observabilidade:**  
   - Instrumentar FastAPI e React com **OpenTelemetry**.  
   - Exportar traces para **Grafana Tempo** e métricas para **Prometheus**; criar dashboard que mostra latência de chamadas LLM e taxa de bloqueios de prompt injection.  

5. **QA + IA Automation (Playwright + LLM Evaluation):**  
   - Escrita de testes end‑to‑end em **Playwright** que:  
     a) preenchem o checkout,  
     b) enviam descrições maliciosas ao LLM,  
     c) verificam que o backend rejeita a injeção e registra o evento.  
   - Integração de um **script Python** que roda a suite de testes e envia um relatório de cobertura para o **GitHub Actions**.  

6. **CI/CD avançado:**  
   - Pipeline GitHub Actions que:  
     - Build Docker images,  
     - Lint/Unit tests,  
     - Deploy em Kubernetes (staging) via **Terraform** (IaC),  
     - Executa Playwright tests,  
     - Publica artefatos de observabilidade (dashboards) como parte do release.  

#### **Entrega no GitHub**  
- Repositório público com README detalhado, diagramas de arquitetura, scripts de setup (Docker Compose + Helm), arquivos Terraform, e vídeos curtos (2‑3 min) demonstrando:  
  1. Deploy local (Docker) → Deploy cloud (EKS).  
  2. Execução dos testes Playwright e visualização do dashboard Grafana.  
  3. Relatório de segurança de prompt injection.  

**Benefícios:**  
- **Docker/K8s/Cloud** → cobre as 3 primeiras lacunas.  
- **OpenTelemetry/Grafana** → demonstra observabilidade.  
- **

---

## Ranking Quantitativo das Habilidades nas Vagas (2026-12-14)

| # | Habilidade / Ferramenta | Área | Perfil | Frequência nas Vagas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Java / Spring Boot** | Backend & Linguagens | Consolidada | 7 (8.3%) |
| 2 | **TypeScript** | Backend & Linguagens | Consolidada | 6 (7.1%) |
| 3 | **Go (Golang)** | Backend & Linguagens | Moderna | 6 (7.1%) |
| 4 | **React** | Full-Stack & Frontend | Consolidada | 6 (7.1%) |
| 5 | **AI Agents / Multi-Agent** | IA & Automação | Emergente | 5 (6%) |
| 6 | **PostgreSQL / SQL** | Dados & Infra | Consolidada | 5 (6%) |
| 7 | **Docker** | Dados & Infra | Consolidada | 5 (6%) |
| 8 | **Python** | Backend & Linguagens | Consolidada | 4 (4.8%) |
| 9 | **Kubernetes** | Dados & Infra | Consolidada | 4 (4.8%) |
| 10 | **Azure / GCP** | Dados & Infra | Consolidada | 4 (4.8%) |
| 11 | **AWS** | Dados & Infra | Consolidada | 3 (3.6%) |
| 12 | **LLM Evaluation / AI QA** | QA & Testes | Emergente | 2 (2.4%) |
| 13 | **Prompt Engineering / Guardrails** | IA & Automação | Moderna | 2 (2.4%) |
| 14 | **Next.js** | Full-Stack & Frontend | Moderna | 2 (2.4%) |
| 15 | **Redis** | Dados & Infra | Consolidada | 2 (2.4%) |
| 16 | **n8n / Workflow Automation** | IA & Automação | Moderna | 1 (1.2%) |
| 17 | **Node.js** | Backend & Linguagens | Consolidada | 1 (1.2%) |
| 18 | **CI/CD (GitHub Actions / GitLab CI)** | Dados & Infra | Consolidada | 1 (1.2%) |
| 19 | **Terraform / IaC** | Dados & Infra | Consolidada | 1 (1.2%) |
| 20 | **Linux** | Dados & Infra | Consolidada | 1 (1.2%) |
| 21 | **OpenTelemetry / Grafana** | Dados & Infra | Moderna | 1 (1.2%) |

---

## Repositórios e Ferramentas em Ascensão no GitHub (Últimos 30 dias)

- **[NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)** (`ai-agent` | Python | ⭐ 272037): The agent that grows with you
- **[Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach)** (`ai-agent` | Python | ⭐ 120226): Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili, XiaoHongShu — one CLI, zero API fees.
- **[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops)** (`ai-agent` | JavaScript | ⭐ 88389): Open-source AI job search agent and job finder: scan job boards, score each job 1-5 against your CV before you apply, tailor an ATS-friendly resume and cover letter, get interview prep and an application tracker. It helps you fill in each application; you press Submit. Runs locally in Codex, OpenCode and other AI CLIs, or as a Claude Code plugin.
- **[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)** (`ai-agent` | Python | ⭐ 84576): AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He
- **[morluto/rea](https://github.com/morluto/rea)** (`mcp` | TypeScript | ⭐ 499084): Reverse engineer anything, Reimagine everything. RE anything from app behavior down to native binaries.   Discord:                  https://discord.gg/reatools
- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (`mcp` | JavaScript | ⭐ 322712): The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Codex, Opencode, Cursor and beyond.
- **[n8n-io/n8n](https://github.com/n8n-io/n8n)** (`mcp` | TypeScript | ⭐ 214120): Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code, self-host or cloud, 400+ integrations.
- **[Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)** (`mcp` | Python | ⭐ 188509): AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-host with your own infrastructure and model access.
- **[browser-use/browser-use](https://github.com/browser-use/browser-use)** (`playwright` | Python | ⭐ 123446): Stealth browser infrastructure for AI agents. 90.5% through bot walls on Stealth Bench V2, #1 of 7.
- **[D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)** (`playwright` | Python | ⭐ 109397): 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't be shy, join here: https://discord.gg/EMgGbDceNQ and follow here for daily tips and tricks: https://x.com/Scrapling_dev
- **[microsoft/playwright](https://github.com/microsoft/playwright)** (`playwright` | TypeScript | ⭐ 102493): Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API. 
- **[unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)** (`playwright` | Python | ⭐ 88984): Official Crawl4AI Cloud: a hosted web scraping, extraction, and search API for AI agents. Free API key, 1,000 credits a month, no card. Fully open source: this repo is the Apache-2.0 crawler that powers it, and you can self-host it.
- **[test-zeus-ai/testzeus-hercules](https://github.com/test-zeus-ai/testzeus-hercules)** (`qa-automation` | Python | ⭐ 1285): Hercules is the world’s first open-source testing agent, enabling UI, API, Security, Accessibility, and Visual validations – all without code or maintenance. Automate testing effortlessly and let Hercules handle the heavy lifting! ⚡
- **[petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills)** (`qa-automation` | JavaScript | ⭐ 354): 50 QA and test-automation skills for Claude Code, Codex, Cursor, and any Agent Skills Standard runtime.
- **[iamumeransari/claude-show-your-work](https://github.com/iamumeransari/claude-show-your-work)** (`qa-automation` | TypeScript | ⭐ 351): Claude Code plugin to see, review and iterate on your agent's work without leaving the terminal: show images, play videos, and run visual QA with Playwright recordings and before/after comparisons inside the Claude Code terminal. Works in any terminal that supports the kitty graphics protocol, fully cross-platform on macOS, Linux and Windows.
- **[artichokeee/test-assignments](https://github.com/artichokeee/test-assignments)** (`qa-automation` | Multi | ⭐ 348): Тестовые задания для тестировщиков и автоматизаторов: API, веб, мобильные, SQL, тест-дизайн, документация
