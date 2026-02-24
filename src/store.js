// Mocked data store — persisted in localStorage
// Ready for BD integration: just swap localStorage calls with API requests

const STORAGE_KEYS = {
  projects: 'tm_projects',
  feedbacks: 'tm_feedbacks',
  experiences: 'tm_experiences',
}

const defaultProjects = [
  {
    id: '1',
    title: 'Doctor Insight',
    description: 'Plataforma SaaS de análise clínica com IA para acelerar diagnósticos médicos. Backend Node.js, React frontend, PostgreSQL.',
    tech: ['Node.js', 'React', 'PostgreSQL', 'Docker', 'JWT'],
    link: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    featured: true,
  },
  {
    id: '2',
    title: 'Plataforma de Pagamentos',
    description: 'API de pagamentos distribuída com suporte a múltiplos gateways, filas assíncronas e reconciliação automática.',
    tech: ['Python', 'FastAPI', 'Redis', 'RabbitMQ', 'AWS'],
    link: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    featured: true,
  },
  {
    id: '3',
    title: 'Dashboard Analytics',
    description: 'Painel de monitoramento em tempo real com visualizações interativas de métricas de performance para e-commerce.',
    tech: ['React', 'D3.js', 'TypeScript', 'WebSockets', 'Go'],
    link: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    featured: false,
  },
]

const defaultFeedbacks = [
  {
    id: '1',
    name: 'Ana Lima',
    role: 'Product Manager — TechCorp',
    avatar: 'AL',
    text: 'Thiago é um dos engenheiros mais cuidadosos com os quais já trabalhei. Ele não só entrega código de qualidade, mas antecipa problemas antes que eles aconteçam. Uma liderança técnica exemplar.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Carlos Souza',
    role: 'Senior Engineer — Startup X',
    avatar: 'CS',
    text: 'Trabalhar com o Thiago foi uma experiência de aprendizado constante. Ele tem uma habilidade impressionante de simplificar arquiteturas complexas e comunicar soluções técnicas para todos os níveis.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Mariana Ferreira',
    role: 'CTO — Fintech Brasil',
    avatar: 'MF',
    text: 'O Thiago trouxe maturidade técnica e visão estratégica ao nosso time. Sua capacidade de equilibrar velocidade de entrega com qualidade de código é rara no mercado.',
    rating: 5,
  },
]

const defaultExperiences = [
  {
    id: '1',
    company: 'Fintech Brasil',
    role: 'Senior Software Engineer',
    period: '2023 — Presente',
    description: 'Arquitetura e desenvolvimento de microsserviços financeiros. Lidero um time de 6 engenheiros na construção de APIs de alto volume e sistemas de reconciliação.',
    tech: ['Go', 'Kubernetes', 'PostgreSQL', 'Kafka'],
    current: true,
  },
  {
    id: '2',
    company: 'Startup X',
    role: 'Software Engineer',
    period: '2021 — 2023',
    description: 'Desenvolvimento fullstack de plataforma SaaS B2B. Responsável pelo redesign de arquitetura que reduziu o tempo de resposta em 60%.',
    tech: ['Node.js', 'React', 'AWS', 'Redis'],
    current: false,
  },
  {
    id: '3',
    company: 'TechCorp',
    role: 'Junior — Pleno Engineer',
    period: '2019 — 2021',
    description: 'Evolução de aplicações legadas para arquitetura moderna. Implementação de pipelines CI/CD e cultura de testes automatizados.',
    tech: ['Python', 'Django', 'Docker', 'Jenkins'],
    current: false,
  },
]

function load(key, defaults) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : defaults
  } catch {
    return defaults
  }
}

function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {}
}

export const store = {
  // Projects
  getProjects: () => load(STORAGE_KEYS.projects, defaultProjects),
  saveProjects: (data) => save(STORAGE_KEYS.projects, data),

  // Feedbacks
  getFeedbacks: () => load(STORAGE_KEYS.feedbacks, defaultFeedbacks),
  saveFeedbacks: (data) => save(STORAGE_KEYS.feedbacks, data),

  // Experiences
  getExperiences: () => load(STORAGE_KEYS.experiences, defaultExperiences),
  saveExperiences: (data) => save(STORAGE_KEYS.experiences, data),
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}
