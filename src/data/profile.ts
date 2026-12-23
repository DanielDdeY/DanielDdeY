import type { TechId } from './technologies'

export type Lang = 'es' | 'en'
export type Text = Record<Lang, string>
export const profile = {
  name: 'Daniel Ibarra',
  email: 'batallanosdanielibarra@gmail.com',
  github: 'https://github.com/DanielDdeY',
  linkedin: 'https://www.linkedin.com/in/batallanosibarra-daniel-229914456/',
  location: { es: 'Lima, Perú', en: 'Lima, Peru' },
  role: { es: 'Desarrollador backend', en: 'Backend developer' },
  summary: {
    es: 'Daniel Ibarra, desarrollador backend en Lima, Perú. Proyectos de software, programación de sistemas y formación en ciberseguridad.',
    en: 'Daniel Ibarra, backend developer in Lima, Peru. Explore my software projects, systems programming work and cybersecurity training.',
  },
  // Keep the personal stack aligned with the README, independently of project dependencies.
  stack: [
    { group: 'backend', label: { es: 'Backend', en: 'Backend' }, ids: ['java'] },
    {
      group: 'systems',
      label: { es: 'Sistemas y bajo nivel', en: 'Systems & low-level' },
      ids: ['c', 'rust'],
    },
    { group: 'frontend', label: { es: 'Frontend', en: 'Frontend' }, ids: ['react', 'javascript'] },
    {
      group: 'data',
      label: { es: 'Bases de datos', en: 'Databases' },
      ids: ['cassandra', 'sqlite'],
    },
    {
      group: 'tools',
      label: { es: 'Entorno y herramientas', en: 'Environment & tools' },
      ids: ['linux', 'git', 'github'],
    },
  ] as const satisfies ReadonlyArray<{ group: string; label: Text; ids: readonly TechId[] }>,
  intro: {
    es: 'Desarrollo aplicaciones web con Java y herramientas de sistema con C. Estudio Ingeniería de Software en la UTP y me estoy formando en ciberseguridad.',
    en: 'I build web applications with Java and system tools with C. I study Software Engineering at UTP and I’m training in cybersecurity.',
  },
  availability: { es: 'Disponible para prácticas', en: 'Open to internships' },
  contact: {
    es: 'Busco prácticas de desarrollo backend y me interesa colaborar en proyectos de código abierto.',
    en: 'I’m looking for a backend development internship and would love to contribute to open-source projects.',
  },
  university: 'Universidad Tecnológica del Perú (UTP)',
  education: {
    es: 'Ingeniería de Software · 7.º ciclo',
    en: 'Software Engineering · 7th semester',
  },
  experience: { es: '', en: '' } satisfies Text,
  work: {
    es: '',
    en: '',
  },
  about: {
    es: '',
    en: '',
  },
  personal: {
    es: 'Me interesa cómo funciona el software a bajo nivel. Estoy aprendiendo Rust y me gusta el código abierto. Fuera del código, escucho rock y juego videojuegos de mundo abierto.',
    en: 'I like learning how software works at a low level. I’m studying Rust and I care about open source. Away from the keyboard, I listen to rock and play open-world games.',
  },
  badges: [
    {
      id: '763abfb8-80ff-4bed-8048-335baeed4a08',
      image: 'endpoint',
      title: 'Endpoint Security',
      topic: {
        es: 'Protección de equipos y fundamentos de seguridad en sistemas operativos.',
        en: 'Device protection and operating system security fundamentals.',
      },
    },
    {
      id: 'f1c1e1c9-d771-4a91-a184-bd7769e0631c',
      image: 'network',
      title: 'Network Defense',
      topic: {
        es: 'Control de acceso, cortafuegos y análisis de alertas de red.',
        en: 'Access control, firewalls and network alert analysis.',
      },
    },
    {
      id: '8103256c-9f3a-4dd4-a197-93471fe710d0',
      image: 'threat',
      title: 'Cyber Threat Management',
      topic: {
        es: 'Evaluación de riesgos y respuesta ante incidentes de seguridad.',
        en: 'Risk assessment and security incident response.',
      },
    },
  ],
}
