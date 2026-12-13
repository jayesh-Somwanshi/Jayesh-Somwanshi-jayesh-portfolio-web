import { portfolioData } from '../data/portfolioData';

export interface ResumeChunk {
  id: string;
  title: string;
  section: 'Summary' | 'Skills' | 'Experience' | 'Projects' | 'Education' | 'Contact';
  keywords: string[];
  content: string;
}

export interface RetrievedChunk {
  chunk: ResumeChunk;
  score: number;
}

export interface RagResult {
  headline: string;
  paragraphs: string[];
  bullets: string[];
  sources: RetrievedChunk[];
  grounded: boolean;
  showContactActions?: boolean;
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'can', 'may', 'might', 'to', 'of', 'in', 'for', 'on', 'with',
  'at', 'by', 'from', 'as', 'into', 'about', 'like', 'through', 'after',
  'over', 'between', 'out', 'against', 'during', 'without', 'before',
  'under', 'around', 'among', 'and', 'but', 'or', 'if', 'what', 'which',
  'who', 'whom', 'this', 'that', 'these', 'those', 'i', 'me', 'my',
  'you', 'your', 'he', 'him', 'his', 'she', 'her', 'it', 'its', 'they',
  'them', 'their', 'tell', 'give', 'show', 'know', 'please', 'explain',
  'describe', 'details', 'info', 'information', 'jayesh', 'somwanshi',
  'kya', 'hai', 'ka', 'ki', 'ke', 'ko', 'se', 'me', 'mai', 'batao',
  'kitna', 'kitni', 'kaun', 'kahan', 'kaise', 'aur', 'unke', 'uska',
]);

const SYNONYMS: Record<string, string[]> = {
  ai: ['llm', 'llms', 'ocr', 'rag', 'ragassist', 'vector', 'embeddings', 'google', 'generative'],
  llm: ['ai', 'rag', 'ragassist', 'vector', 'embeddings'],
  rag: ['ragassist', 'vector', 'embeddings', 'chunking', 'ocr', 'semantic'],
  cloud: ['aws', 'ec2', 'ecr', 'ecs', 'lambda', 'rds', 'dynamodb', 'elb', 'scaling'],
  aws: ['cloud', 'ec2', 'ecr', 'ecs', 'lambda', 'rds', 'dynamodb', 'elastic', 'scaling'],
  db: ['database', 'databases', 'mysql', 'postgresql', 'elasticsearch', 'vector', 'rds', 'dynamodb'],
  database: ['mysql', 'postgresql', 'elasticsearch', 'vector', 'rds', 'dynamodb', 'sql'],
  sql: ['mysql', 'postgresql', 'database', 'queries', 'hibernate', 'jpa'],
  java: ['core', 'j2ee', 'spring', 'boot', 'microservices', 'hibernate', 'jpa', 'oops'],
  spring: ['boot', 'framework', 'microservices', 'jpa', 'hibernate', 'sts'],
  backend: ['java', 'spring', 'boot', 'microservices', 'restful', 'api', 'apis'],
  api: ['apis', 'restful', 'gateway', 'graph', 'postman', 'endpoints'],
  experience: ['years', 'work', 'company', 'companies', 'infusion', 'softwarescope', 'role', 'career'],
  kaam: ['experience', 'company', 'infusion', 'softwarescope', 'projects'],
  work: ['experience', 'job', 'company', 'infusion', 'softwarescope', 'project', 'projects'],
  education: ['degree', 'college', 'university', 'msc', 'bsc', 'cgpa', 'graduated', 'study'],
  padhai: ['education', 'degree', 'msc', 'bsc', 'cgpa', 'university'],
  degree: ['education', 'msc', 'bsc', 'university', 'cgpa'],
  contact: ['email', 'phone', 'mobile', 'call', 'whatsapp', 'linkedin', 'hire', 'reach', 'location'],
  number: ['phone', 'mobile', 'contact', 'whatsapp', '7387533172'],
  hire: ['contact', 'email', 'phone', 'linkedin', 'resume', 'available'],
  bank: ['banking', 'fintech', 'ledger', 'transactions', 'withdrawals', 'deposits', 'softwarescope'],
  edtech: ['learning', 'lms', 'console', 'launchpad', 'student', 'rbac', 'gateway', 'infusion'],
  ad: ['ads', 'generator', 'facebook', 'instagram', 'youtube', 'snapchat', 'marketing', 'google'],
  devops: ['ci', 'cd', 'pipeline', 'git', 'github', 'maven'],
  tools: ['intellij', 'eclipse', 'sts', 'vscode', 'tomcat', 'postman'],
};

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+/\s-]/g, ' ')
    .split(/[\s/,-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set<string>(tokens);
  for (const token of tokens) {
    const syns = SYNONYMS[token];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

/**
 * Builds structured knowledge chunks directly from portfolioData.
 */
export function buildResumeChunks(): ResumeChunk[] {
  const { personal, skillCategories, experience, projects, education } = portfolioData;
  const chunks: ResumeChunk[] = [];

  chunks.push({
    id: 'summary',
    title: 'Professional Summary (3.3+ Years)',
    section: 'Summary',
    keywords: ['summary', 'profile', 'experience', '3.3', 'years', 'java', 'spring', 'boot', 'microservices', 'ai', 'agile'],
    content: `${personal.name} is a ${personal.headline} with ${personal.experienceYears} years of hands-on experience. ${personal.summary}`,
  });

  chunks.push({
    id: 'contact',
    title: 'Direct Contact & Location',
    section: 'Contact',
    keywords: ['contact', 'phone', 'mobile', 'email', 'linkedin', 'whatsapp', 'location', 'ahmedabad', 'pune', 'resume', 'pdf', '7387533172'],
    content: `Phone / WhatsApp: ${personal.phoneFormatted} | Email: ${personal.email} | LinkedIn: ${personal.linkedinDisplay} | Locations: ${personal.location}.`,
  });

  for (const cat of skillCategories) {
    chunks.push({
      id: `skills-${cat.id}`,
      title: `${cat.title} Skills`,
      section: 'Skills',
      keywords: [cat.title.toLowerCase(), ...cat.skills.map((s) => s.toLowerCase())],
      content: `${cat.skills.join(', ')}.`,
    });
  }

  for (const exp of experience) {
    for (const proj of exp.projects) {
      chunks.push({
        id: `exp-${exp.id}-${proj.name.slice(0, 16).toLowerCase().replace(/\W+/g, '-')}`,
        title: `${exp.company} (${exp.role}, ${exp.period}) — ${proj.name}`,
        section: 'Experience',
        keywords: [
          exp.company.toLowerCase(),
          exp.role.toLowerCase(),
          exp.location.toLowerCase(),
          ...proj.tags.map((t) => t.toLowerCase()),
        ],
        content: `${exp.location} | ${proj.bullets.join(' ')}`,
      });
    }
  }

  for (const proj of projects) {
    chunks.push({
      id: `proj-${proj.id}`,
      title: `${proj.title} (${proj.category})`,
      section: 'Projects',
      keywords: [
        proj.title.toLowerCase(),
        proj.category.toLowerCase(),
        proj.company.toLowerCase(),
        ...proj.techStack.map((t) => t.toLowerCase()),
      ],
      content: `${proj.summary} Highlights: ${proj.highlights.join(' ')} Tech stack: ${proj.techStack.join(', ')}.`,
    });
  }

  for (const edu of education) {
    chunks.push({
      id: `edu-${edu.id}`,
      title: edu.degree,
      section: 'Education',
      keywords: ['education', 'degree', 'cgpa', edu.institution.toLowerCase(), edu.degree.toLowerCase(), edu.graduated.toLowerCase()],
      content: `${edu.institution} — Graduated ${edu.graduated} with ${edu.cgpa}.`,
    });
  }

  return chunks;
}

const RESUME_CHUNKS = buildResumeChunks();

function retrieveTopChunks(query: string, topK = 3): RetrievedChunk[] {
  const rawTokens = tokenize(query);
  if (rawTokens.length === 0) return [];

  const queryTerms = expandTokens(rawTokens);
  const N = RESUME_CHUNKS.length;

  const df = new Map<string, number>();
  const chunkTokensList = RESUME_CHUNKS.map((chunk) => {
    const tokens = tokenize(`${chunk.title} ${chunk.keywords.join(' ')} ${chunk.content}`);
    const unique = new Set(tokens);
    for (const t of unique) {
      df.set(t, (df.get(t) ?? 0) + 1);
    }
    return tokens;
  });

  const scored: RetrievedChunk[] = RESUME_CHUNKS.map((chunk, idx) => {
    const docTokens = chunkTokensList[idx];
    const tf = new Map<string, number>();
    for (const t of docTokens) {
      tf.set(t, (tf.get(t) ?? 0) + 1);
    }

    let score = 0;
    const rawSet = new Set(rawTokens);

    for (const term of queryTerms) {
      const freq = tf.get(term) ?? 0;
      if (freq > 0) {
        const idf = Math.log((N + 1) / ((df.get(term) ?? 0) + 1)) + 1;
        const exactBoost = rawSet.has(term) ? 1.85 : 0.8;
        score += (1 + Math.log(freq)) * idf * exactBoost;
      }
      if (chunk.keywords.some((kw) => kw.includes(term) || term.includes(kw))) {
        score += rawSet.has(term) ? 1.4 : 0.5;
      }
    }

    const normalized = score > 0 ? Math.min(0.98, 1 - Math.exp(-score / 5.2)) : 0;
    return { chunk, score: normalized };
  })
    .filter((item) => item.score >= 0.22)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, topK);
}

function isGreeting(q: string): boolean {
  const normalized = q.trim().toLowerCase();
  return /^(hi|hello|hey|hii|namaste|good morning|good afternoon|good evening)[!.?\s]*$/.test(
    normalized
  );
}

function isBroadSummaryQuery(q: string): boolean {
  const normalized = q.toLowerCase();
  return (
    normalized.includes('about jayesh') ||
    normalized.includes('summarize') ||
    normalized.includes('summary') ||
    normalized.includes('who is jayesh') ||
    normalized.includes('introduce') ||
    normalized.includes('overview') ||
    normalized.includes('why hire') ||
    normalized.includes('total experience')
  );
}

function isCompensationOrNoticeQuery(q: string): boolean {
  return /\b(salary|ctc|package|compensation|notice period|joining|expected)\b/i.test(q);
}

function checkUnknownTechMention(query: string): string | null {
  const knownText = RESUME_CHUNKS.map((c) => `${c.content} ${c.keywords.join(' ')}`)
    .join(' ')
    .toLowerCase();

  const askedTechs = [
    'python', 'kubernetes', 'k8s', 'docker', 'react', 'angular', 'vue',
    'node', 'golang', 'go', 'rust', 'c++', 'c#', '.net', 'php', 'ruby',
    'kafka', 'redis', 'mongodb', 'azure', 'gcp', 'terraform', 'jenkins',
  ];

  const qLower = query.toLowerCase();
  const missing: string[] = [];
  for (const tech of askedTechs) {
    const regex = new RegExp(`\\b${tech.replace(/[+.]/g, '\\$&')}\\b`, 'i');
    if (regex.test(qLower) && !knownText.includes(tech)) {
      missing.push(tech);
    }
  }

  return missing.length > 0 ? missing.join(', ') : null;
}

/**
 * Runs client-side RAG over Jayesh's resume and returns structured, grounded answer blocks.
 */
export function askResumeRag(rawQuery: string): RagResult {
  const query = rawQuery.trim();
  if (!query) {
    return {
      headline: 'Ask a Question',
      paragraphs: [
        'Ask anything about Jayesh’s experience, Java & Spring Boot skills, AI/RAG projects, AWS Cloud, education, or contact details.',
      ],
      bullets: [],
      sources: [],
      grounded: false,
    };
  }

  if (isGreeting(query)) {
    return {
      headline: 'Welcome to Jayesh’s Resume Assistant',
      paragraphs: [
        'I can answer questions grounded directly in Jayesh Somwanshi’s resume (3.3+ years of backend & AI engineering). Pick a prompt below or type your own question!',
      ],
      bullets: [
        'Current Role: Jr. Java Developer @ Infusion Analysts (Jan 2025 – Present)',
        'Core Stack: Java, Spring Boot, Microservices, PostgreSQL, AWS & AI/RAG',
      ],
      sources: [{ chunk: RESUME_CHUNKS[0], score: 0.95 }],
      grounded: true,
    };
  }

  if (isCompensationOrNoticeQuery(query)) {
    return {
      headline: 'Discussion Details (CTC / Notice Period)',
      paragraphs: [
        `Expected CTC, notice period, and joining availability are not listed in Jayesh's public resume. Please reach out directly to discuss role expectations:`,
      ],
      bullets: [
        `Email: ${portfolioData.personal.email}`,
        `Phone / WhatsApp: ${portfolioData.personal.phoneFormatted}`,
        `LinkedIn: ${portfolioData.personal.linkedinDisplay}`,
      ],
      sources: [{ chunk: RESUME_CHUNKS.find((c) => c.section === 'Contact')!, score: 0.9 }],
      grounded: true,
      showContactActions: true,
    };
  }

  if (isBroadSummaryQuery(query)) {
    const summaryChunk = RESUME_CHUNKS.find((c) => c.id === 'summary')!;
    const expChunk = RESUME_CHUNKS.find((c) => c.id.startsWith('exp-infusion'))!;
    const eduChunk = RESUME_CHUNKS.find((c) => c.section === 'Education')!;
    const sources = [summaryChunk, expChunk, eduChunk]
      .filter(Boolean)
      .map((chunk, i) => ({ chunk, score: 0.97 - i * 0.04 }));

    return {
      headline: 'Executive Profile Summary (3.3+ Years)',
      paragraphs: [
        'Jayesh Somwanshi is a Software Developer specializing in Java, Spring Boot, Microservices, AWS Cloud, and AI/RAG backend integrations.',
      ],
      bullets: [
        'Infusion Analysts (Jan 2025 – Present, Ahmedabad): Jr. Java Developer — architected EdTech Microservices (API Gateway, RBAC, PostgreSQL), built RAGAssist (OCR, chunking & vector embeddings streaming Q&A), and Cross-Platform AI Ad Generator (Google AI Studio + Graph APIs).',
        'SoftwareScope Technologies (Aug 2023 – Dec 2024, Pune): Software Engineer — engineered zero-data-loss ledger APIs & database optimization for a Bank Management System.',
        'Education: M.Sc. Computer Science (7.53 CGPA, 2026) & B.Sc. IT (7.92 CGPA, 2024).',
      ],
      sources,
      grounded: true,
    };
  }

  const missingTech = checkUnknownTechMention(query);
  const retrieved = retrieveTopChunks(query, 3);

  if (missingTech && retrieved.length === 0) {
    return {
      headline: 'Not Listed in Resume',
      paragraphs: [
        `"${missingTech}" is not explicitly listed in Jayesh's resume. His verified core stack covers Java, J2EE, Spring Boot, Microservices, MySQL, PostgreSQL, Elasticsearch, Vector Databases, AWS (EC2, ECR, ECS, Lambda, RDS, DynamoDB, ELB, Auto Scaling), and AI/RAG (LLMs, OCR, Google AI Studio).`,
      ],
      bullets: [],
      sources: [{ chunk: RESUME_CHUNKS.find((c) => c.section === 'Skills')!, score: 0.55 }],
      grounded: false,
      showContactActions: true,
    };
  }

  if (retrieved.length === 0) {
    return {
      headline: 'Outside Resume Scope',
      paragraphs: [
        `I couldn't find that specific detail in Jayesh's resume. Try asking about his Java/Spring Boot stack, AWS skills, RAGAssist, EdTech platform, Bank Management System, education, or contact info — or message him directly.`,
      ],
      bullets: [],
      sources: [],
      grounded: false,
      showContactActions: true,
    };
  }

  const hasContactSource = retrieved.some((r) => r.chunk.section === 'Contact');
  const headline = missingTech
    ? `Closest Match ("${missingTech}" not listed)`
    : retrieved[0].chunk.title;

  return {
    headline,
    paragraphs: missingTech
      ? [
          `Note: "${missingTech}" is not explicitly listed in Jayesh's resume. Here is the closest relevant experience from his profile:`,
        ]
      : ['Retrieved from Jayesh’s resume:'],
    bullets: retrieved.map((item) => `${item.chunk.title}: ${item.chunk.content}`),
    sources: retrieved,
    grounded: true,
    showContactActions: hasContactSource,
  };
}
