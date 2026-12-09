import fs from 'node:fs/promises';
import path from 'node:path';

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Sua stack atual para o radar cruzar e apontar lacunas reais de estudo
const MY_CURRENT_STACK = [
  'Node.js', 'Python', 'FastAPI', 'React', 'TypeScript', 'JavaScript',
  'Java', 'Spring Boot', 'SQL', 'SQLite', 'PostgreSQL', 'REST APIs',
  'Git', 'GitHub Actions', 'Vercel', 'QA Smoke Testing', 'RAG',
  'LLM Integration (Gemini/Groq)', 'Prompt Injection Safeguards'
];

// Dicionário de rastreamento objetivo (antigas/fundacionais + novas/emergentes)
const TRACKED_SKILLS = [
  // QA & Testes
  { name: 'Playwright', category: 'QA & Testes', type: 'Moderna' },
  { name: 'Cypress', category: 'QA & Testes', type: 'Consolidada' },
  { name: 'Selenium', category: 'QA & Testes', type: 'Consolidada' },
  { name: 'Jest / Vitest', category: 'QA & Testes', type: 'Consolidada' },
  { name: 'Pytest', category: 'QA & Testes', type: 'Consolidada' },
  { name: 'Postman / API Testing', category: 'QA & Testes', type: 'Consolidada' },
  { name: 'k6 / JMeter (Performance)', category: 'QA & Testes', type: 'Consolidada' },
  { name: 'LLM Evaluation / AI QA', category: 'QA & Testes', type: 'Emergente' },

  // IA, Agentes & Automação
  { name: 'RAG (Retrieval-Augmented Generation)', category: 'IA & Automação', type: 'Moderna' },
  { name: 'AI Agents / Multi-Agent', category: 'IA & Automação', type: 'Emergente' },
  { name: 'MCP (Model Context Protocol)', category: 'IA & Automação', type: 'Emergente' },
  { name: 'LangChain / LangGraph', category: 'IA & Automação', type: 'Moderna' },
  { name: 'n8n / Workflow Automation', category: 'IA & Automação', type: 'Moderna' },
  { name: 'Vector DB (pgvector / Qdrant / Pinecone)', category: 'IA & Automação', type: 'Moderna' },
  { name: 'Prompt Engineering / Guardrails', category: 'IA & Automação', type: 'Moderna' },

  // Backend & Linguagens
  { name: 'Python', category: 'Backend & Linguagens', type: 'Consolidada' },
  { name: 'TypeScript', category: 'Backend & Linguagens', type: 'Consolidada' },
  { name: 'Node.js', category: 'Backend & Linguagens', type: 'Consolidada' },
  { name: 'Java / Spring Boot', category: 'Backend & Linguagens', type: 'Consolidada' },
  { name: 'Go (Golang)', category: 'Backend & Linguagens', type: 'Moderna' },
  { name: 'C# / .NET', category: 'Backend & Linguagens', type: 'Consolidada' },
  { name: 'FastAPI', category: 'Backend & Linguagens', type: 'Moderna' },
  { name: 'GraphQL', category: 'Backend & Linguagens', type: 'Consolidada' },

  // Frontend & Full-Stack
  { name: 'React', category: 'Full-Stack & Frontend', type: 'Consolidada' },
  { name: 'Next.js', category: 'Full-Stack & Frontend', type: 'Moderna' },
  { name: 'Tailwind CSS', category: 'Full-Stack & Frontend', type: 'Moderna' },

  // Dados, Cloud, DevOps & Observabilidade
  { name: 'PostgreSQL / SQL', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'Redis', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'Docker', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'Kubernetes', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'AWS', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'Azure / GCP', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'CI/CD (GitHub Actions / GitLab CI)', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'Terraform / IaC', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'Linux', category: 'Dados & Infra', type: 'Consolidada' },
  { name: 'OpenTelemetry / Grafana', category: 'Dados & Infra', type: 'Moderna' },
  { name: 'Kafka / RabbitMQ', category: 'Dados & Infra', type: 'Consolidada' }
];

function stripHtml(html) {
  return String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&amp;|&quot;|&#39;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'TechSkillsRadar/1.0', ...headers },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} em ${url}`);
  return res.json();
}

// 1. Vagas remotas globais (Remotive: Software Dev & QA)
async function collectRemotiveJobs() {
  const categories = ['software-dev', 'qa'];
  const jobs = [];
  for (const cat of categories) {
    try {
      const data = await fetchJson(`https://remotive.com/api/remote-jobs?category=${cat}&limit=60`);
      for (const j of data.jobs || []) {
        jobs.push({
          source: 'Remotive (Global)',
          title: j.title,
          company: j.company_name,
          tags: Array.isArray(j.tags) ? j.tags.join(', ') : '',
          text: `${j.title} ${j.tags?.join(' ')} ${stripHtml(j.description).slice(0, 1200)}`,
        });
      }
    } catch (e) {
      console.warn('[Remotive]', e.message);
    }
  }
  return jobs;
}

// 2. Vagas técnicas internacionais (Arbeitnow)
async function collectArbeitnowJobs() {
  try {
    const data = await fetchJson('https://www.arbeitnow.com/api/job-board-api');
    const techKeywords = /(software|developer|engineer|qa|quality|test|ai|backend|full.?stack|python|node|java|react)/i;
    return (data.data || [])
      .filter((j) => techKeywords.test(`${j.title} ${(j.tags || []).join(' ')}`))
      .slice(0, 60)
      .map((j) => ({
        source: 'Arbeitnow (Global/EU)',
        title: j.title,
        company: j.company_name,
        tags: (j.tags || []).join(', '),
        text: `${j.title} ${(j.tags || []).join(' ')} ${stripHtml(j.description).slice(0, 1200)}`,
      }));
  } catch (e) {
    console.warn('[Arbeitnow]', e.message);
    return [];
  }
}

// 3. Mercado Brasileiro e Tendências Globais via Google News RSS
async function collectBrazilAndTrendsRSS() {
  const queries = [
    { q: 'vagas tecnologia QA automação IA habilidades 2026', hl: 'pt-BR', gl: 'BR', ceid: 'BR:pt-419' },
    { q: 'vagas desenvolvedor backend fullstack python typescript', hl: 'pt-BR', gl: 'BR', ceid: 'BR:pt-419' },
    { q: 'most in demand software engineering QA AI skills', hl: 'en-US', gl: 'US', ceid: 'US:en' },
  ];

  const items = [];
  for (const { q, hl, gl, ceid } of queries) {
    try {
      const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=${hl}&gl=${gl}&ceid=${ceid}`;
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const xml = await res.text();
      const matches = [...xml.matchAll(/<item>[\s\S]*?<title><!\[CDATA\[(.*?)\]\]><\/title>|<item>[\s\S]*?<title>(.*?)<\/title>/g)];
      for (const m of matches.slice(0, 8)) {
        const title = stripHtml(m[1] || m[2]);
        if (title) items.push({ source: `RSS (${gl})`, title });
      }
    } catch (e) {
      console.warn('[RSS]', e.message);
    }
  }
  return items;
}

// 4. Ferramentas e ecossistemas emergentes no GitHub (últimos 30 dias)
async function collectGitHubEmerging() {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const topics = ['ai-agent', 'mcp', 'playwright', 'qa-automation', 'fastapi'];
  const repos = [];

  for (const topic of topics) {
    try {
      const url = `https://api.github.com/search/repositories?q=topic:${topic}+pushed:>=${since}&sort=stars&order=desc&per_page=4`;
      const data = await fetchJson(url);
      for (const r of data.items || []) {
        repos.push({
          topic,
          name: r.full_name,
          stars: r.stargazers_count,
          language: r.language,
          description: r.description || '',
        });
      }
    } catch (e) {
      console.warn(`[GitHub ${topic}]`, e.message);
    }
  }
  return repos;
}

function countSkillFrequencies(jobs) {
  const patterns = {
    'Playwright': /\bplaywright\b/i,
    'Cypress': /\bcypress\b/i,
    'Selenium': /\bselenium\b/i,
    'Jest / Vitest': /\b(jest|vitest)\b/i,
    'Pytest': /\bpytest\b/i,
    'Postman / API Testing': /\b(postman|api testing|contract testing|rest assured)\b/i,
    'k6 / JMeter (Performance)': /\b(k6|jmeter|load testing|performance testing)\b/i,
    'LLM Evaluation / AI QA': /\b(llm eval|ai evaluation|model evaluation|evals|hallucination|guardrails)\b/i,
    'RAG (Retrieval-Augmented Generation)': /\b(rag|retrieval[- ]augmented)\b/i,
    'AI Agents / Multi-Agent': /\b(ai agents?|agentic|multi[- ]agent)\b/i,
    'MCP (Model Context Protocol)': /\b(mcp|model context protocol)\b/i,
    'LangChain / LangGraph': /\b(langchain|langgraph)\b/i,
    'n8n / Workflow Automation': /\b(n8n|zapier|make\.com|workflow automation)\b/i,
    'Vector DB (pgvector / Qdrant / Pinecone)': /\b(pgvector|qdrant|pinecone|weaviate|chromadb|vector database)\b/i,
    'Prompt Engineering / Guardrails': /\b(prompt engineering|prompt injection|guardrails)\b/i,
    'Python': /\bpython\b/i,
    'TypeScript': /\btypescript\b/i,
    'Node.js': /\b(node\.?js|nodejs)\b/i,
    'Java / Spring Boot': /\b(java|spring boot)\b/i,
    'Go (Golang)': /\b(golang|\bgo\b)\b/i,
    'C# / .NET': /\b(c#|\.net|dotnet)\b/i,
    'FastAPI': /\bfastapi\b/i,
    'GraphQL': /\bgraphql\b/i,
    'React': /\breact(\.js)?\b/i,
    'Next.js': /\bnext\.?js\b/i,
    'Tailwind CSS': /\btailwind\b/i,
    'PostgreSQL / SQL': /\b(postgres|postgresql|\bsql\b)\b/i,
    'Redis': /\bredis\b/i,
    'Docker': /\bdocker\b/i,
    'Kubernetes': /\b(kubernetes|k8s)\b/i,
    'AWS': /\b(aws|amazon web services)\b/i,
    'Azure / GCP': /\b(azure|gcp|google cloud)\b/i,
    'CI/CD (GitHub Actions / GitLab CI)': /\b(ci\/cd|github actions|gitlab ci|jenkins)\b/i,
    'Terraform / IaC': /\b(terraform|infrastructure as code|iac)\b/i,
    'Linux': /\blinux\b/i,
    'OpenTelemetry / Grafana': /\b(opentelemetry|grafana|prometheus|observability)\b/i,
    'Kafka / RabbitMQ': /\b(kafka|rabbitmq|message broker)\b/i,
  };

  return TRACKED_SKILLS.map((skill) => {
    const regex = patterns[skill.name];
    const count = jobs.filter((j) => regex && regex.test(j.text)).length;
    const pct = jobs.length ? Number(((count / jobs.length) * 100).toFixed(1)) : 0;
    return { ...skill, count, pct };
  }).sort((a, b) => b.count - a.count);
}

async function generateMentorSynthesis(stats, rssHeadlines, githubRepos) {
  const apiKey = (process.env.GROQ_API_KEY || '').trim();
  if (!apiKey) {
    return '_GROQ_API_KEY não configurada — exibindo apenas dados quantitativos coletados._';
  }

  const prompt = `
Você é um mentor sênior de Engenharia de Software, QA e Automação com IA.
Analise os dados reais coletados hoje (${new Date().toISOString().slice(0, 10)}) de ${stats.totalJobs} vagas globais, notícias do mercado brasileiro/global e repositórios em alta no GitHub.

STACK ATUAL DA CANDIDATA:
${MY_CURRENT_STACK.join(', ')}

TOP HABILIDADES NAS VAGAS ANALISADAS (frequência real):
${stats.ranking.slice(0, 22).map((s) => `- ${s.name} [${s.category} | ${s.type}]: ${s.count} vagas (${s.pct}%)`).join('\n')}

MANCHETES RECENTES (BRASIL & GLOBAL):
${rssHeadlines.slice(0, 12).map((h) => `- [${h.source}] ${h.title}`).join('\n')}

REPOSITÓRIOS EM ALTA NO GITHUB (30 DIAS):
${githubRepos.slice(0, 10).map((r) => `- ${r.name} (${r.language || 'N/A'}, ⭐ ${r.stars}): ${r.description}`).join('\n')}

Escreva em PORTUGUÊS claro, direto e prático (sem enrolação), usando Markdown com exatamente estas 4 seções:
### 1. O que o mercado global e brasileiro está exigindo agora
(Compare o peso das habilidades consolidadas vs. emergentes nas vagas coletadas.)

### 2. Pontos fortes da sua stack atual (o que já te torna competitiva)
(Mostre como o que ela já domina bate com a demanda real.)

### 3. Lacunas prioritárias para construir (ordem inteligente de estudo)
(Aponte 4 a 5 ferramentas/ambientes que aparecem muito nas vagas e ainda faltam no currículo dela — ex.: Docker, Playwright, CI/CD mais profundo, AWS/Cloud ou Observabilidade — explicando POR QUE estudar nessa ordem.)

### 4. Projeto prático de 7 dias para provar essas novas habilidades no portfólio
(Sugira 1 projeto concreto que una QA + Automação com IA + Infraestrutura moderna para ela publicar no GitHub.)
`.trim();

  const res = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: (process.env.GROQ_MODEL || 'openai/gpt-oss-120b').trim(),
      temperature: 0.3,
      max_tokens: 1800,
      reasoning_effort: 'low',
      messages: [
        { role: 'system', content: 'Você é um arquiteto de carreira e engenharia de software objetivo, baseado em evidências de mercado.' },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text().catch(() => '');
    throw new Error(`Groq HTTP ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  return String(data.choices?.[0]?.message?.content || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim();
}

async function run() {
  console.log('=== [Tech Skills Radar] Coletando dados globais e do Brasil ===');

  const [remotive, arbeitnow, rssHeadlines, githubRepos] = await Promise.all([
    collectRemotiveJobs(),
    collectArbeitnowJobs(),
    collectBrazilAndTrendsRSS(),
    collectGitHubEmerging(),
  ]);

  const allJobs = [...remotive, ...arbeitnow];
  const ranking = countSkillFrequencies(allJobs);

  console.log(`Vagas analisadas: ${allJobs.length} | Manchetes RSS: ${rssHeadlines.length} | Repos GitHub: ${githubRepos.length}`);

  const synthesis = await generateMentorSynthesis(
    { totalJobs: allJobs.length, ranking },
    rssHeadlines,
    githubRepos
  );

  const today = new Date().toISOString().slice(0, 10);
  const tableRows = ranking
    .filter((r) => r.count > 0)
    .map((r, i) => `| ${i + 1} | **${r.name}** | ${r.category} | ${r.type} | ${r.count} (${r.pct}%) |`)
    .join('\n');

  const markdown = `# Radar Global de Habilidades & Mercado Tech
**Última atualização:** ${today} (UTC)  
**Amostra analisada:** ${allJobs.length} vagas abertas (Remotive + Arbeitnow), ${rssHeadlines.length} manchetes (Brasil & Global) e ${githubRepos.length} repositórios emergentes no GitHub.

---

${synthesis}

---

## Ranking Quantitativo das Habilidades nas Vagas (${today})

| # | Habilidade / Ferramenta | Área | Perfil | Frequência nas Vagas |
| :--- | :--- | :--- | :--- | :--- |
${tableRows}

---

## Repositórios e Ferramentas em Ascensão no GitHub (Últimos 30 dias)

${githubRepos.map((r) => `- **[${r.name}](https://github.com/${r.name})** (\`${r.topic}\` | ${r.language || 'Multi'} | ⭐ ${r.stars}): ${r.description}`).join('\n')}
`;

  await fs.writeFile(path.resolve('RELATORIO_SKILLS.md'), markdown, 'utf8');

  // Salva também os dados estruturados para a vitrine web (GitHub Pages)
  await fs.mkdir(path.resolve('docs'), { recursive: true });
  const dashboardPayload = {
    updatedAt: today,
    stats: {
      totalJobs: allJobs.length,
      totalHeadlines: rssHeadlines.length,
      totalRepos: githubRepos.length,
    },
    myStack: MY_CURRENT_STACK,
    ranking,
    headlines: rssHeadlines.slice(0, 12),
    githubRepos,
    synthesisMarkdown: synthesis,
  };

  await fs.writeFile(
    path.resolve('docs/data.json'),
    JSON.stringify(dashboardPayload, null, 2),
    'utf8'
  );

  console.log('Relatório salvo em RELATORIO_SKILLS.md e docs/data.json');
}

run().catch((err) => {
  console.error('[Tech Skills Radar] Erro:', err);
  process.exit(1);
});