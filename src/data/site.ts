export interface NavItem {
  label: string;
  href: string;
}

export interface EducationItem {
  course: string;
  institution: string;
  period: string;
  status: string;
}

export const SITE = {
  name: 'Felipe Takahashi',
  handle: '@Felipe-Takayuki',
  title: 'Felipe Takahashi — Engenharia de Software, Sistemas e IA',
  description:
    'Portfólio técnico e blog pessoal de Felipe Takahashi. Projetos em Go, TypeScript, Python, Flutter e sistemas self-hosted.',
  author: 'Felipe Takahashi',
  location: 'Marília, SP',
  language: 'pt-BR',
  headline:
    'Desenvolvedor focado em sistemas enxutos, ferramentas self-hosted, plataformas web/dados e integração entre visão computacional, edge e software de produto.',
  // Opcional: adicione seu e-mail público aqui se desejar exibi-lo em /sobre e no rodapé.
  // email: 'seu-email@exemplo.com',
  email: '',
  links: {
    github: 'https://github.com/Felipe-Takayuki',
    linkedin: 'https://www.linkedin.com/in/felipe-takahashi-8b26b0281/',
    rss: '/rss.xml',
  },
  nav: [
    { label: 'Projetos', href: '/projetos' },
    { label: 'Blog', href: '/blog' },
    { label: 'Sobre', href: '/sobre' },
  ] as NavItem[],
  education: [
    {
      course: 'Sistemas Inteligentes',
      institution: 'FATEC Shunji Nishimura',
      period: 'Em andamento',
      status: 'Tecnólogo',
    },
    {
      course: 'Técnico em Desenvolvimento de Sistemas',
      institution: 'ETEC Antônio Devisate',
      period: 'Concluído',
      status: 'Técnico',
    },
  ] as EducationItem[],
  toolbox: [
    { group: 'Linguagens', items: ['Go', 'TypeScript', 'Python', 'Kotlin', 'Dart', 'SQL'] },
    {
      group: 'Backend & Dados',
      items: ['Node.js', 'NestJS', 'FastAPI', 'PostgreSQL / PostGIS', 'SQLite (WAL)', 'DuckDB'],
    },
    {
      group: 'Frontend & Mobile',
      items: ['Astro', 'React', 'Angular', 'Vue', 'Flutter', 'Jetpack Compose'],
    },
    {
      group: 'Infra & Edge',
      items: ['Docker', 'Caddy', 'Linux / Hyprland', 'Tailscale', 'Raspberry Pi', 'YOLO'],
    },
  ],
} as const;
