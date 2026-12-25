export interface KeywordBucket {
  hardSkills: string[];
  toolsCloud: string[];
  softSkills: string[];
  actionVerbs: string[];
}

export interface SubScoreDetail {
  id: 'keywords' | 'sections' | 'impact' | 'formatting';
  label: string;
  weight: number;
  score: number;
  summary: string;
}

export interface SectionStatus {
  id: string;
  label: string;
  found: boolean;
}

export interface WeakPhraseMatch {
  phrase: string;
  count: number;
  suggestion: string;
}

export interface ExtractedBullet {
  id: string;
  lineIndex: number;
  original: string;
  hasMetric: boolean;
  weakVerbs: string[];
  strongVerbs: string[];
  status: 'strong' | 'needs-work';
  issues: string[];
  suggestedVerbs: string[];
}

export interface AtsAnalysisResult {
  compositeScore: number;
  verdict: 'Strong Fit' | 'Competitive' | 'Needs Tailoring' | 'Low Alignment';
  subScores: SubScoreDetail[];
  matchedKeywords: KeywordBucket;
  missingKeywords: KeywordBucket;
  weightedMatchCount: number;
  weightedTotalCount: number;
  sections: SectionStatus[];
  contactChecks: {
    email: boolean;
    phone: boolean;
    linkedin: boolean;
    github: boolean;
  };
  metrics: {
    wordCount: number;
    estimatedPages: number;
    bulletCount: number;
    quantifiedBulletCount: number;
    metricTokenCount: number;
    strongVerbCount: number;
    weakVerbCount: number;
    metricDensityPct: number;
  };
  weakPhrases: WeakPhraseMatch[];
  bullets: ExtractedBullet[];
  suggestions: string[];
  topMissingTerms: { term: string; category: string; weight: number }[];
}

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'being', 'by', 'can', 'could',
  'did', 'do', 'does', 'during', 'each', 'etc', 'for', 'from', 'had', 'has', 'have',
  'having', 'if', 'in', 'into', 'is', 'it', 'its', 'may', 'more', 'must', 'not', 'of',
  'on', 'or', 'other', 'our', 'over', 'per', 'plus', 'should', 'so', 'such', 'than',
  'that', 'the', 'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those',
  'through', 'to', 'toward', 'under', 'up', 'use', 'using', 'used', 'via', 'was', 'we',
  'were', 'what', 'when', 'where', 'which', 'while', 'who', 'will', 'with', 'within',
  'without', 'would', 'you', 'your', 'about', 'across', 'after', 'all', 'also', 'both',
  'strong', 'experience', 'years', 'year', 'work', 'working', 'role', 'team', 'ability',
  'preferred', 'required', 'qualifications', 'responsibilities', 'looking', 'join', 'build',
  'including', 'well', 'high', 'new', 'good', 'great', 'best', 'ideal', 'candidate',
]);

export const HARD_SKILLS = new Set([
  'python', 'typescript', 'javascript', 'java', 'go', 'golang', 'rust', 'c++', 'c#', 'sql',
  'scala', 'r', 'ruby', 'php', 'swift', 'kotlin', 'html', 'css', 'sass', 'tailwind',
  'tailwind css', 'react', 'react native', 'next.js', 'nextjs', 'vue', 'angular', 'svelte',
  'node.js', 'nodejs', 'express', 'fastapi', 'django', 'flask', 'spring boot', 'graphql',
  'rest api', 'rest apis', 'grpc', 'microservices', 'distributed systems', 'system design',
  'event driven', 'event-driven', 'data structures', 'algorithms', 'object oriented',
  'machine learning', 'deep learning', 'nlp', 'natural language processing', 'computer vision',
  'generative ai', 'llm', 'llms', 'rag', 'prompt engineering', 'fine tuning', 'fine-tuning',
  'reinforcement learning', 'feature engineering', 'statistical modeling', 'a/b testing',
  'hypothesis testing', 'time series', 'forecasting', 'recommendation systems', 'mlops',
  'model deployment', 'model evaluation', 'pytorch', 'tensorflow', 'keras', 'scikit-learn',
  'xgboost', 'lightgbm', 'huggingface', 'transformers', 'langchain', 'pandas', 'numpy',
  'scipy', 'pyspark', 'spark', 'hadoop', 'etl', 'elt', 'data warehousing', 'data modeling',
  'data visualization', 'data engineering', 'data science', 'data analysis', 'analytics',
  'sql optimization', 'query optimization', 'unit testing', 'integration testing',
  'end-to-end testing', 'accessibility', 'performance optimization', 'web performance',
  'state management', 'responsive design', 'api design', 'design systems', 'product thinking',
  'experimentation', 'telemetry', 'observability', 'security', 'oauth', 'authentication',
  'embeddings', 'vector database', 'semantic search', 'causal inference', 'bayesian',
  'regression', 'classification', 'clustering', 'neural networks', 'retrieval augmented',
]);

export const TOOLS_CLOUD = new Set([
  'aws', 'amazon web services', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes',
  'k8s', 'terraform', 'ansible', 'helm', 'ci/cd', 'github actions', 'gitlab ci', 'jenkins',
  'circleci', 'git', 'github', 'gitlab', 'bitbucket', 'linux', 'bash', 'shell', 'nginx',
  'postgresql', 'postgres', 'mysql', 'sqlite', 'oracle', 'mongodb', 'redis', 'elasticsearch',
  'dynamodb', 'cassandra', 'bigquery', 'snowflake', 'redshift', 'databricks', 'dbt',
  'airflow', 'kafka', 'rabbitmq', 'celery', 'mlflow', 'weights & biases', 'wandb', 'kubeflow',
  'sagemaker', 'vertex ai', 'openai api', 'pinecone', 'weaviate', 'faiss', 'chroma',
  'vercel', 'netlify', 'cloudflare', 'firebase', 'supabase', 'prisma', 'drizzle', 'vite',
  'webpack', 'jest', 'vitest', 'playwright', 'cypress', 'pytest', 'postman', 'swagger',
  'openapi', 'prometheus', 'grafana', 'datadog', 'sentry', 'opentelemetry', 'jira', 'linear',
  'figma', 'notion', 'tableau', 'power bi', 'looker', 'amplitude', 'mixpanel', 'stripe',
  'twilio', 's3', 'ec2', 'ecs', 'lambda', 'rds', 'cloudfront', 'iam', 'vpc', 'ray', 'triton',
  'onnx', 'tensorrt', 'vllm', 'uvicorn', 'gunicorn', 'jupyter', 'colab', 'matplotlib',
  'seaborn', 'plotly', 'excel', 'sql server',
]);

export const SOFT_SKILLS = new Set([
  'leadership', 'communication', 'collaboration', 'cross-functional', 'cross functional',
  'mentorship', 'mentoring', 'stakeholder management', 'ownership', 'problem solving',
  'critical thinking', 'adaptability', 'time management', 'prioritization', 'agile', 'scrum',
  'kanban', 'product intuition', 'customer obsession', 'ambiguity', 'technical writing',
  'code review', 'storytelling', 'presentation', 'strategic thinking', 'decision making',
  'conflict resolution', 'negotiation', 'teamwork', 'empathy', 'bias for action',
  'accountability', 'innovation', 'analytical thinking', 'attention to detail',
]);

export const STRONG_ACTION_VERBS = new Set([
  'accelerated', 'achieved', 'architected', 'automated', 'boosted', 'championed',
  'consolidated', 'cut', 'decreased', 'delivered', 'deployed', 'designed', 'developed',
  'directed', 'drove', 'eliminated', 'enabled', 'engineered', 'established', 'exceeded',
  'expanded', 'expedited', 'formulated', 'founded', 'generated', 'grew', 'implemented',
  'improved', 'increased', 'initiated', 'integrated', 'introduced', 'launched', 'led',
  'leveraged', 'lowered', 'migrated', 'modeled', 'modernized', 'monitored', 'negotiated',
  'optimized', 'orchestrated', 'outperformed', 'overhauled', 'partnered', 'pioneered',
  'predicted', 'presented', 'processed', 'productionized', 'programmed', 'quantified',
  'raised', 're-architected', 'rebuilt', 'reduced', 'refactored', 'remediated', 'replaced',
  'resolved', 'restructured', 'revamped', 'saved', 'scaled', 'shipped', 'simplified',
  'spearheaded', 'standardized', 'streamlined', 'strengthened', 'supervised', 'trained',
  'transformed', 'tripled', 'unified', 'upgraded', 'validated',
]);

export const SUGGESTED_STRONG_VERBS = [
  'Architected',
  'Engineered',
  'Accelerated',
  'Reduced',
  'Scaled',
  'Automated',
  'Spearheaded',
  'Deployed',
  'Optimized',
  'Launched',
  'Streamlined',
  'Delivered',
];

const WEAK_PHRASES: { phrase: string; suggestion: string }[] = [
  { phrase: 'worked on', suggestion: 'Replace with Engineered, Built, or Delivered + outcome' },
  { phrase: 'helped', suggestion: 'Replace with Partnered to, Enabled, or Accelerated' },
  { phrase: 'responsible for', suggestion: 'Lead with the action you took (e.g., Owned, Led, Architected)' },
  { phrase: 'assisted', suggestion: 'Specify your direct contribution using Built, Implemented, or Resolved' },
  { phrase: 'did', suggestion: 'Use a precise technical verb such as Executed, Automated, or Deployed' },
  { phrase: 'was part of', suggestion: 'State your ownership clearly (e.g., Collaborated within a 5-person team to...)' },
  { phrase: 'involved in', suggestion: 'Replace with Spearheaded, Contributed to, or Designed' },
  { phrase: 'handled', suggestion: 'Replace with Managed, Resolved, or Orchestrated' },
  { phrase: 'made', suggestion: 'Replace with Created, Developed, or Shipped' },
  { phrase: 'participated in', suggestion: 'Show concrete output instead of attendance' },
  { phrase: 'tasked with', suggestion: 'Remove passive framing and lead with the accomplished result' },
];

const SECTION_PATTERNS: { id: string; label: string; aliases: string[] }[] = [
  {
    id: 'summary',
    label: 'Summary',
    aliases: ['summary', 'professional summary', 'profile', 'objective', 'about'],
  },
  {
    id: 'experience',
    label: 'Experience',
    aliases: ['experience', 'work experience', 'professional experience', 'employment', 'work history'],
  },
  {
    id: 'projects',
    label: 'Projects',
    aliases: ['projects', 'key projects', 'selected projects', 'personal projects', 'academic projects'],
  },
  {
    id: 'skills',
    label: 'Skills',
    aliases: ['skills', 'technical skills', 'core competencies', 'technologies', 'tech stack'],
  },
  {
    id: 'education',
    label: 'Education',
    aliases: ['education', 'academic background', 'academics', 'qualifications'],
  },
];

// Domain IDF multiplier: rewards multi-word phrases and technical terms over generic unigrams
function getTermIdfWeight(term: string, category: keyof KeywordBucket): number {
  const words = term.split(/\s+/).length;
  const ngramBoost = words === 3 ? 1.8 : words === 2 ? 1.45 : 1.0;
  const catBoost =
    category === 'hardSkills'
      ? 1.55
      : category === 'toolsCloud'
        ? 1.45
        : category === 'softSkills'
          ? 1.0
          : 0.85;
  return Number((ngramBoost * catBoost).toFixed(2));
}

function normalizeForMatching(text: string): string {
  return text
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/[^\w\s+#./&-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsTerm(normalizedText: string, term: string): boolean {
  const escaped = escapeRegex(term);
  // Boundary-aware check that still allows c++, c#, ci/cd, node.js, next.js
  const pattern = new RegExp(`(?:^|[^a-z0-9+#/])${escaped}(?:$|[^a-z0-9+#/])`, 'i');
  return pattern.test(normalizedText);
}

function tokenizeWords(text: string): string[] {
  const normalized = normalizeForMatching(text);
  return normalized
    .split(/\s+/)
    .map((w) => w.replace(/^[.,:;()[\]{}]+|[.,:;()[\]{}]+$/g, ''))
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

function extractNgrams(text: string): Map<string, number> {
  const counts = new Map<string, number>();
  const normalized = normalizeForMatching(text);
  const rawTokens = normalized
    .split(/\s+/)
    .map((t) => t.replace(/^[,;:()[\]{}'"]+|[,;:()[\]{}'"]+$/g, ''))
    .filter(Boolean);

  for (let i = 0; i < rawTokens.length; i += 1) {
    const t1 = rawTokens[i];
    if (t1.length >= 1 && !STOPWORDS.has(t1)) {
      counts.set(t1, (counts.get(t1) || 0) + 1);
    }
    if (i + 1 < rawTokens.length) {
      const bi = `${rawTokens[i]} ${rawTokens[i + 1]}`;
      counts.set(bi, (counts.get(bi) || 0) + 1);
    }
    if (i + 2 < rawTokens.length) {
      const tri = `${rawTokens[i]} ${rawTokens[i + 1]} ${rawTokens[i + 2]}`;
      counts.set(tri, (counts.get(tri) || 0) + 1);
    }
  }
  return counts;
}

function emptyBucket(): KeywordBucket {
  return { hardSkills: [], toolsCloud: [], softSkills: [], actionVerbs: [] };
}

function classifyVocabularyMatches(normalizedText: string): {
  bucket: KeywordBucket;
  termCategory: Map<string, keyof KeywordBucket>;
} {
  const bucket = emptyBucket();
  const termCategory = new Map<string, keyof KeywordBucket>();

  const checkSet = (vocab: Set<string>, key: keyof KeywordBucket) => {
    vocab.forEach((term) => {
      if (containsTerm(normalizedText, term)) {
        bucket[key].push(term);
        if (!termCategory.has(term)) {
          termCategory.set(term, key);
        }
      }
    });
    bucket[key].sort();
  };

  checkSet(HARD_SKILLS, 'hardSkills');
  checkSet(TOOLS_CLOUD, 'toolsCloud');
  checkSet(SOFT_SKILLS, 'softSkills');
  checkSet(STRONG_ACTION_VERBS, 'actionVerbs');

  return { bucket, termCategory };
}

const METRIC_REGEX =
  /(?:[$₹€£]\s?\d+(?:[.,]\d+)?\s?[kKmMbB+]?|\b\d+(?:[.,]\d+)?\s?(?:%|x|X|×|ms|s|sec|secs|mins?|hrs?|hours?|days?|weeks?|k|K|m|M|b|B|\+)(?![a-zA-Z])|\b(?:reduced|increased|improved|boosted|grew|saved|cut|scaled|served|processed|achieved|trained|evaluated|maintained|reached|dropped|lowered)\b[^.\n]{0,30}\b\d+)/;

const ALL_METRICS_REGEX =
  /(?:[$₹€£]\s?\d+(?:[.,]\d+)?[kKmMbB+]?|\b\d+(?:[.,]\d+)?(?:%|x|X|×|ms|s|k|K|m|M|b|B|\+)(?![a-zA-Z])|\b\d{1,3}(?:,\d{3})+\b)/g;

const BULLET_PREFIX_REGEX = /^\s*(?:[•·▪▸▹◦●■□\-–—*]|\d+[.)])\s+/;

export function extractResumeBullets(resumeText: string): ExtractedBullet[] {
  const lines = resumeText.replace(/\r\n/g, '\n').split('\n');
  const bullets: ExtractedBullet[] = [];

  lines.forEach((rawLine, lineIndex) => {
    const trimmed = rawLine.trim();
    if (!trimmed) return;

    const startsWithBullet = BULLET_PREFIX_REGEX.test(rawLine);
    const looksLikeSentence =
      trimmed.length >= 42 &&
      trimmed.length <= 360 &&
      !SECTION_PATTERNS.some((s) =>
        s.aliases.some((alias) => trimmed.toLowerCase().replace(/[:|]/g, '').trim() === alias)
      ) &&
      !trimmed.includes('@') &&
      !/^https?:\/\//i.test(trimmed);

    if (!startsWithBullet && !looksLikeSentence) return;

    const cleaned = trimmed.replace(BULLET_PREFIX_REGEX, '').trim();
    if (cleaned.length < 18) return;

    const lower = cleaned.toLowerCase();
    const hasMetric = METRIC_REGEX.test(cleaned);
    const weakVerbs = WEAK_PHRASES.filter((wp) => containsTerm(lower, wp.phrase)).map(
      (wp) => wp.phrase
    );

    const firstWord = (cleaned.split(/\s+/)[0] || '').toLowerCase().replace(/[^a-z-]/g, '');
    const strongVerbs = Array.from(STRONG_ACTION_VERBS).filter(
      (v) => v === firstWord || containsTerm(lower, v)
    );

    const issues: string[] = [];
    if (weakVerbs.length > 0) {
      issues.push(`Weak/passive wording: "${weakVerbs[0]}"`);
    }
    if (!hasMetric) {
      issues.push('No quantified metric (%, $, ₹, x, latency, or count)');
    }
    if (!STRONG_ACTION_VERBS.has(firstWord)) {
      issues.push('Does not open with a strong action verb');
    }

    const status: 'strong' | 'needs-work' =
      hasMetric && weakVerbs.length === 0 && strongVerbs.length > 0 ? 'strong' : 'needs-work';

    const suggestedVerbs = SUGGESTED_STRONG_VERBS.filter(
      (v) => v.toLowerCase() !== firstWord
    ).slice(0, 6);

    bullets.push({
      id: `bullet-${lineIndex}-${bullets.length}`,
      lineIndex,
      original: cleaned,
      hasMetric,
      weakVerbs,
      strongVerbs,
      status,
      issues,
      suggestedVerbs,
    });
  });

  return bullets.slice(0, 30);
}

export function replaceBulletInResume(
  resumeText: string,
  lineIndex: number,
  originalText: string,
  replacementText: string
): string {
  const lines = resumeText.replace(/\r\n/g, '\n').split('\n');
  const nextClean = replacementText.trim();
  if (!nextClean) return resumeText;

  if (lineIndex >= 0 && lineIndex < lines.length) {
    const existing = lines[lineIndex];
    const prefixMatch = existing.match(/^(\s*(?:[•·▪▸▹◦●■□\-–—*]|\d+[.)])\s+)/);
    const prefix = prefixMatch ? prefixMatch[1] : '• ';
    if (existing.toLowerCase().includes(originalText.toLowerCase().slice(0, Math.min(20, originalText.length)))) {
      lines[lineIndex] = `${prefix}${nextClean}`;
      return lines.join('\n');
    }
  }

  // Fallback search by exact cleaned text
  const foundIdx = lines.findIndex((l) => l.replace(BULLET_PREFIX_REGEX, '').trim() === originalText);
  if (foundIdx >= 0) {
    const prefixMatch = lines[foundIdx].match(/^(\s*(?:[•·▪▸▹◦●■□\-–—*]|\d+[.)])\s+)/);
    lines[foundIdx] = `${prefixMatch ? prefixMatch[1] : '• '}${nextClean}`;
    return lines.join('\n');
  }

  return resumeText;
}

export function analyzeResume(resumeText: string, jdText: string): AtsAnalysisResult {
  const cleanResume = resumeText.trim();
  const cleanJd = jdText.trim();
  const normResume = normalizeForMatching(cleanResume);
  const normJd = normalizeForMatching(cleanJd);

  const resumeVocab = classifyVocabularyMatches(normResume);
  const resumeNgrams = extractNgrams(cleanResume);

  const matchedKeywords = emptyBucket();
  const missingKeywords = emptyBucket();
  const topMissingTerms: { term: string; category: string; weight: number }[] = [];

  let weightedMatch = 0;
  let weightedTotal = 0;

  if (cleanJd.length > 0) {
    const jdVocab = classifyVocabularyMatches(normJd);
    const jdNgrams = extractNgrams(cleanJd);

    const categoryLabels: Record<keyof KeywordBucket, string> = {
      hardSkills: 'Hard Skills & Frameworks',
      toolsCloud: 'Tools & Cloud Infra',
      softSkills: 'Soft Skills & Leadership',
      actionVerbs: 'Action Verbs',
    };

    (Object.keys(categoryLabels) as (keyof KeywordBucket)[]).forEach((cat) => {
      jdVocab.bucket[cat].forEach((term) => {
        const tf = Math.min(3, jdNgrams.get(term) || 1);
        const tfWeight = 1 + Math.log1p(tf - 1) * 0.45;
        const termWeight = getTermIdfWeight(term, cat) * tfWeight;
        weightedTotal += termWeight;

        const present = containsTerm(normResume, term);
        if (present) {
          matchedKeywords[cat].push(term);
          weightedMatch += termWeight;
        } else {
          missingKeywords[cat].push(term);
          topMissingTerms.push({
            term,
            category: categoryLabels[cat],
            weight: Number(termWeight.toFixed(2)),
          });
        }
      });
    });

    // Also include high-signal JD unigrams/bigrams not covered by vocabulary for semantic depth
    const resumeWordSet = new Set(tokenizeWords(cleanResume));
    const jdWordFreq = new Map<string, number>();
    tokenizeWords(cleanJd).forEach((w) => {
      if (w.length >= 4 && !jdVocab.termCategory.has(w)) {
        jdWordFreq.set(w, (jdWordFreq.get(w) || 0) + 1);
      }
    });
    const extraTerms = Array.from(jdWordFreq.entries())
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

    extraTerms.forEach(([term, freq]) => {
      const w = Number((0.45 * (1 + Math.log1p(freq - 1) * 0.3)).toFixed(2));
      weightedTotal += w;
      if (resumeWordSet.has(term) || (resumeNgrams.get(term) || 0) > 0) {
        weightedMatch += w;
      }
    });
  } else {
    // No JD provided: score breadth of recognized skills, tools, soft skills & verbs
    (Object.keys(resumeVocab.bucket) as (keyof KeywordBucket)[]).forEach((cat) => {
      matchedKeywords[cat] = [...resumeVocab.bucket[cat]];
    });
    const totalRecognized =
      matchedKeywords.hardSkills.length * 1.4 +
      matchedKeywords.toolsCloud.length * 1.3 +
      matchedKeywords.softSkills.length * 0.8;
    weightedMatch = Math.min(20, totalRecognized);
    weightedTotal = 20;
  }

  topMissingTerms.sort((a, b) => b.weight - a.weight);

  // 1. Keyword Fit (40%)
  const keywordScore =
    weightedTotal > 0 ? Math.min(100, Math.round((weightedMatch / weightedTotal) * 100)) : 0;

  // 2. Section Architecture (20%)
  const sections: SectionStatus[] = SECTION_PATTERNS.map((section) => {
    const found = section.aliases.some((alias) => containsTerm(normResume, alias));
    return { id: section.id, label: section.label, found };
  });
  const foundSectionsCount = sections.filter((s) => s.found).length;

  const contactChecks = {
    email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(cleanResume),
    phone: /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3,5}\)?[\s.-]?\d{3,5}[\s.-]?\d{3,4}/.test(cleanResume),
    linkedin: /linkedin\.com/i.test(cleanResume) || /\blinkedin\b/i.test(cleanResume),
    github: /github\.com/i.test(cleanResume) || /\bgithub\b/i.test(cleanResume),
  };
  const contactPoints =
    (contactChecks.email ? 1 : 0) +
    (contactChecks.phone ? 0.5 : 0) +
    (contactChecks.linkedin ? 0.25 : 0) +
    (contactChecks.github ? 0.25 : 0);
  const sectionScore = Math.min(
    100,
    Math.round((foundSectionsCount / SECTION_PATTERNS.length) * 82 + (contactPoints / 2) * 18)
  );

  // 3. Quantified Impact & Action Verbs (20%)
  const bullets = extractResumeBullets(cleanResume);
  const quantifiedBulletCount = bullets.filter((b) => b.hasMetric).length;
  const metricTokens = cleanResume.match(ALL_METRICS_REGEX) || [];
  const weakPhrases: WeakPhraseMatch[] = WEAK_PHRASES.map((wp) => {
    const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(wp.phrase)}(?:$|[^a-z0-9])`, 'gi');
    const matches = cleanResume.match(re);
    return {
      phrase: wp.phrase,
      count: matches ? matches.length : 0,
      suggestion: wp.suggestion,
    };
  }).filter((item) => item.count > 0);

  const weakVerbCount = weakPhrases.reduce((acc, item) => acc + item.count, 0);
  const strongVerbCount = resumeVocab.bucket.actionVerbs.length;
  const verbScore = Math.min(1, strongVerbCount / 8);
  const metricScore = Math.min(1, metricTokens.length / 8);
  const bulletRatio = bullets.length > 0 ? quantifiedBulletCount / bullets.length : 0;
  const weakPenalty = Math.min(0.28, weakVerbCount * 0.06);
  const impactScore = Math.max(
    0,
    Math.min(100, Math.round((verbScore * 0.35 + metricScore * 0.35 + bulletRatio * 0.3 - weakPenalty) * 100))
  );

  // 4. Formatting & Length Compliance (20%)
  const wordCount = cleanResume ? cleanResume.split(/\s+/).length : 0;
  const estimatedPages = wordCount === 0 ? 0 : Math.max(1, Math.round(wordCount / 475));
  let lengthPoints = 100;
  if (wordCount === 0) lengthPoints = 0;
  else if (wordCount < 180) lengthPoints = 40;
  else if (wordCount < 320) lengthPoints = 68;
  else if (wordCount <= 900) lengthPoints = 100;
  else if (wordCount <= 1200) lengthPoints = 82;
  else lengthPoints = 58;

  const bulletStructurePoints =
    bullets.length >= 6 ? 100 : bullets.length >= 3 ? 78 : bullets.length >= 1 ? 55 : 30;
  const formattingScore = Math.round(lengthPoints * 0.65 + bulletStructurePoints * 0.35);

  const compositeScore = cleanResume
    ? Math.max(
        0,
        Math.min(
          100,
          Math.round(
            keywordScore * 0.4 +
              sectionScore * 0.2 +
              impactScore * 0.2 +
              formattingScore * 0.2
          )
        )
      )
    : 0;

  let verdict: AtsAnalysisResult['verdict'] = 'Low Alignment';
  if (compositeScore >= 82) verdict = 'Strong Fit';
  else if (compositeScore >= 68) verdict = 'Competitive';
  else if (compositeScore >= 48) verdict = 'Needs Tailoring';

  const subScores: SubScoreDetail[] = [
    {
      id: 'keywords',
      label: 'Keyword Fit',
      weight: 40,
      score: keywordScore,
      summary: cleanJd
        ? `${matchedKeywords.hardSkills.length + matchedKeywords.toolsCloud.length + matchedKeywords.softSkills.length} of ${
            matchedKeywords.hardSkills.length +
            matchedKeywords.toolsCloud.length +
            matchedKeywords.softSkills.length +
            missingKeywords.hardSkills.length +
            missingKeywords.toolsCloud.length +
            missingKeywords.softSkills.length
          } weighted domain terms matched`
        : `${matchedKeywords.hardSkills.length + matchedKeywords.toolsCloud.length} core technical terms detected`,
    },
    {
      id: 'sections',
      label: 'Section Architecture',
      weight: 20,
      score: sectionScore,
      summary: `${foundSectionsCount}/${SECTION_PATTERNS.length} standard headers detected`,
    },
    {
      id: 'impact',
      label: 'Quantified Impact & Action Verbs',
      weight: 20,
      score: impactScore,
      summary: `${quantifiedBulletCount}/${bullets.length || 0} bullets quantified · ${strongVerbCount} strong verbs`,
    },
    {
      id: 'formatting',
      label: 'Formatting & Length Compliance',
      weight: 20,
      score: formattingScore,
      summary: `${wordCount} words · ~${estimatedPages || 1} page(s)`,
    },
  ];

  // Actionable, prioritized recommendations
  const suggestions: string[] = [];
  if (topMissingTerms.length > 0) {
    const sample = topMissingTerms
      .slice(0, 6)
      .map((t) => t.term)
      .join(', ');
    suggestions.push(`Add high-weight missing JD terms organically into Skills or Experience: ${sample}.`);
  }
  const missingSections = sections.filter((s) => !s.found).map((s) => s.label);
  if (missingSections.length > 0) {
    suggestions.push(`Include standard ATS-recognized section headers: ${missingSections.join(', ')}.`);
  }
  if (weakPhrases.length > 0) {
    suggestions.push(
      `Eliminate ${weakVerbCount} weak/passive phrase(s) (${weakPhrases
        .slice(0, 3)
        .map((w) => `"${w.phrase}"`)
        .join(', ')}) using direct ownership verbs.`
    );
  }
  if (bullets.length > 0 && quantifiedBulletCount / bullets.length < 0.6) {
    suggestions.push(
      `Only ${quantifiedBulletCount} of ${bullets.length} bullets carry metrics. Rewrite unquantified lines in the Rewrite tab using Google's XYZ formula.`
    );
  }
  if (wordCount > 0 && wordCount < 320) {
    suggestions.push('Resume is concise (<320 words). Expand technical scope and measurable outcomes.');
  } else if (wordCount > 900) {
    suggestions.push('Resume exceeds 900 words. Tighten older bullets to keep a crisp 1–2 page executive scan.');
  }
  if (!contactChecks.email || !contactChecks.linkedin) {
    suggestions.push('Add a complete contact line (email, phone, LinkedIn, GitHub/portfolio URL) at the top.');
  }

  return {
    compositeScore,
    verdict,
    subScores,
    matchedKeywords,
    missingKeywords,
    weightedMatchCount: Number(weightedMatch.toFixed(1)),
    weightedTotalCount: Number(weightedTotal.toFixed(1)),
    sections,
    contactChecks,
    metrics: {
      wordCount,
      estimatedPages,
      bulletCount: bullets.length,
      quantifiedBulletCount,
      metricTokenCount: metricTokens.length,
      strongVerbCount,
      weakVerbCount,
      metricDensityPct: bullets.length > 0 ? Math.round((quantifiedBulletCount / bullets.length) * 100) : 0,
    },
    weakPhrases,
    bullets,
    suggestions,
    topMissingTerms: topMissingTerms.slice(0, 12),
  };
}
