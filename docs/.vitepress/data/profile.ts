/**
 * Single source of truth for bilingual academic profile, publications, news,
 * education, and featured technical note categories.
 *
 * All values below are anonymized preview placeholders.
 * Replace them with your real details before publishing publicly.
 */

export type LocaleKey = 'en' | 'zh'

export interface BilingualText {
  en: string
  zh: string
}

export interface PublicationLinks {
  pdf?: string
  openreview?: string
  code?: string
  slides?: string
  project?: string
}

export interface PublicationItem {
  title: string
  /** Authors listed in order. Matching profile.name.en / profile.name.zh is auto-highlighted. */
  authors: string[]
  venue: string
  year: number
  /**
   * Set to false once replaced with a real publication or preprint.
   * When true, a subtle template-example badge is displayed.
   */
  isTemplateExample?: boolean
  summary: BilingualText
  links?: PublicationLinks
  bibtex?: string
}

export interface NewsItem {
  date: string
  content: BilingualText
}

export interface EducationItem {
  period: string
  institution: BilingualText
  degree: BilingualText
  detail?: BilingualText
}

export interface FeaturedNoteCategory {
  slug: string
  title: BilingualText
  description: BilingualText
  tag: string
}

export const profile = {
  name: {
    en: 'Your Name',
    zh: '姓名示例',
    display: {
      en: 'Your Name',
      zh: '姓名示例',
    },
    sub: {
      en: '姓名示例',
      zh: 'Your Name',
    },
  },
  role: {
    en: 'M.S. / Ph.D. Student (2024 – Present)',
    zh: '硕士 / 博士研究生（在读示例）',
  },
  affiliation: {
    en: 'School of Computer Science · Sample University',
    zh: '计算机科学与技术学院 · 示例高校',
  },
  location: {
    en: 'City, Country',
    zh: '城市 · 国家',
  },
  email: 'your.name@university.edu',
  avatar: '/avatar-placeholder.svg',
  links: {
    orcid: 'https://orcid.org/',
    openreview: 'https://openreview.net/',
    github: 'https://github.com/',
    // Uncomment to display additional academic links:
    // googleScholar: 'https://scholar.google.com/citations?user=YOUR_ID',
    // cv: '/CV.pdf',
  },
}

export const researchSummary: BilingualText = {
  en: 'My research focuses on building efficient, cost-aware, and adaptive inference systems for large language models across heterogeneous edge-cloud computing environments.',
  zh: '研究方向围绕面向异构端云算力环境的高效、低成本、自适应大语言模型推理系统展开，重点关注模型路由与协同推理调度机制。',
}

export const researchInterests: Array<{ label: BilingualText }> = [
  {
    label: {
      en: 'Large Language Models',
      zh: '大语言模型 (LLMs)',
    },
  },
  {
    label: {
      en: 'Model Routing',
      zh: '模型路由 (Model Routing)',
    },
  },
  {
    label: {
      en: 'Edge-Cloud Collaboration',
      zh: '端云协同 (Edge-Cloud Collaboration)',
    },
  },
  {
    label: {
      en: 'LLM Inference',
      zh: '大模型推理 (LLM Inference)',
    },
  },
  {
    label: {
      en: 'Heterogeneous Computing',
      zh: '异构计算 (Heterogeneous Computing)',
    },
  },
]

export const news: NewsItem[] = [
  {
    date: '2026.12',
    content: {
      en: 'Launched bilingual academic homepage and technical notes preview template.',
      zh: '上线中英双语学术主页与技术笔记预览模板。',
    },
  },
  {
    date: '2024.09',
    content: {
      en: 'Started graduate program at Sample University (Template Entry).',
      zh: '进入示例高校攻读研究生学位（模板示例）。',
    },
  },
  // Template item — uncomment and edit when adding updates:
  // {
  //   date: '2027.01',
  //   content: {
  //     en: 'Our paper "Title" was accepted at Venue 2027.',
  //     zh: '论文 "Title" 被 Venue 2027 接收。',
  //   },
  // },
]

export const publications: PublicationItem[] = [
  {
    title: 'Adaptive Cost-Quality Model Routing for Edge-Cloud LLM Inference',
    authors: ['Your Name', 'Collaborator A', 'Collaborator B'],
    venue: 'Template Entry · Conference / Preprint',
    year: 2026,
    isTemplateExample: true,
    summary: {
      en: 'Placeholder entry illustrating how a paper card renders venue badges, highlighted author names, resource links, and interactive BibTeX copy. Replace with your own papers in docs/.vitepress/data/profile.ts.',
      zh: '此条目为展示排版效果的模板示例，用于演示会议徽章、作者姓名自动高亮、外链按钮及一键复制 BibTeX 功能。请在 docs/.vitepress/data/profile.ts 中替换为真实论文或预印本。',
    },
    links: {
      pdf: '#',
      openreview: 'https://openreview.net/',
      code: 'https://github.com/',
    },
    bibtex: `@article{name2026template_routing,
  title   = {Adaptive Cost-Quality Model Routing for Edge-Cloud LLM Inference},
  author  = {Name, Your and Collaborator, A and Collaborator, B},
  journal = {Template Example — Replace in profile.ts},
  year    = {2026}
}`,
  },
  {
    title: 'Heterogeneous Scheduling for Collaborative Multi-Tier LLM Serving',
    authors: ['Collaborator A', 'Your Name', 'Advisor Name'],
    venue: 'Template Entry · Under Review / Workshop',
    year: 2026,
    isTemplateExample: true,
    summary: {
      en: 'Second template entry showing non-first-author highlighting and compact summary formatting. Remove or set isTemplateExample: false once populated with real publications.',
      zh: '第二个模板示例，用于演示非一作时的作者高亮效果与摘要排版。填充真实论文后删除示例或将 isTemplateExample 设为 false 即可。',
    },
    links: {
      pdf: '#',
      code: 'https://github.com/',
    },
    bibtex: `@inproceedings{collaborator2026template_sched,
  title     = {Heterogeneous Scheduling for Collaborative Multi-Tier LLM Serving},
  author    = {Collaborator, A and Name, Your and Name, Advisor},
  booktitle = {Template Example — Replace in profile.ts},
  year      = {2026}
}`,
  },
]

export const education: EducationItem[] = [
  {
    period: '2024.09 – Present',
    institution: {
      en: 'Sample University',
      zh: '示例高校',
    },
    degree: {
      en: 'M.S. Student in Computer Science (Template)',
      zh: '计算机科学硕士研究生（模板示例）',
    },
    detail: {
      en: 'Research focus: LLM Routing, Edge-Cloud Collaboration, Efficient Inference & Heterogeneous Computing.',
      zh: '研究方向：大模型路由、端云协同、高效推理系统与异构计算。',
    },
  },
  // Uncomment to add undergraduate education:
  // {
  //   period: '2020.09 – 2024.06',
  //   institution: {
  //     en: 'Undergraduate University Name',
  //     zh: '本科院校名称',
  //   },
  //   degree: {
  //     en: 'B.S. in Computer Science and Technology',
  //     zh: '工学学士 · 计算机科学与技术',
  //   },
  // },
]

export const featuredNotes: FeaturedNoteCategory[] = [
  {
    slug: '01-llm-inference',
    tag: '01',
    title: {
      en: 'LLM Inference Systems',
      zh: '大模型推理系统',
    },
    description: {
      en: 'Serving engines (vLLM / SGLang), KV cache management, continuous batching, and speculative decoding.',
      zh: '推理引擎（vLLM / SGLang）、KV Cache 管理、Continuous Batching 与投机采样。',
    },
  },
  {
    slug: '02-model-routing-edge-cloud',
    tag: '02',
    title: {
      en: 'Model Routing & Edge-Cloud',
      zh: '模型路由与端云协同',
    },
    description: {
      en: 'Query difficulty estimation, cost-quality routing objectives, cascading, and edge-cloud offloading.',
      zh: '查询难度估计、成本-质量路由目标建模、级联推理与端云协同卸载调度。',
    },
  },
  {
    slug: '03-heterogeneous-computing',
    tag: '03',
    title: {
      en: 'Heterogeneous Computing',
      zh: '异构计算与底层加速',
    },
    description: {
      en: 'GPU/NPU execution characteristics, quantization, operator kernels (CUDA/Triton), and interconnect overheads.',
      zh: 'GPU/NPU 异构算力特性、量化部署、算子优化（CUDA/Triton）与通信开销分析。',
    },
  },
  {
    slug: '04-paper-reading',
    tag: '04',
    title: {
      en: 'Paper Reading Notes',
      zh: '论文精读笔记',
    },
    description: {
      en: 'Structured paper takeaways, experimental baselines, and open research questions grouped by topic.',
      zh: '按专题整理的结构化论文精读卡片、关键实验基线与可延伸研究问题。',
    },
  },
  {
    slug: '05-engineering-notes',
    tag: '05',
    title: {
      en: 'Engineering & Experiments',
      zh: '实验环境与工程实践',
    },
    description: {
      en: 'Reproducible evaluation scripts, cluster workflows, profiling recipes, and Linux/Docker notes.',
      zh: '可复现评测脚本、集群实验工作流、性能 Profiling 技巧及 Linux/Docker 工程沉淀。',
    },
  },
]
