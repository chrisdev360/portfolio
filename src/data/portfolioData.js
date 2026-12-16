export const education = {
  degree: 'Ingeniero en Sistemas Computacionales',
  focus: 'Especialidad en desarrollo backend con experiencia en Python y C#.',
  institution: '[Nombre de institución]',
  period: '[Año de inicio] — [Año de término]',
}

export const experience = [
  {
    role: '[Rol profesional]',
    organization: '[Empresa o proyecto]',
    period: '[Mes, año] — [Actualidad]',
    highlights: [
      '[Logro o responsabilidad principal]',
      '[Tecnología o proceso con el que generaste impacto]',
    ],
  },
  {
    role: '[Rol profesional anterior]',
    organization: '[Empresa o proyecto]',
    period: '[Mes, año] — [Mes, año]',
    highlights: [
      '[Logro o responsabilidad principal]',
      '[Resultado medible o contribución al equipo]',
    ],
  },
]

export const skills = [
  { name: 'C#' },
  { name: 'Python' },
  { name: 'SQL' },
  { name: 'FastAPI' },
  { name: '.NET Framework' },
]

const imageSet = (name) =>
  [1, 2, 3].map((n) => ({
    src: `/images/${name}-${n}.jpg`,
    alt: `Vista ${n} del proyecto ${name}`,
  }))

export const projects = [
  {
    id: 'plataforma-datos',
    title: 'Sistema de Control de Actividades con integración de IA',
    category: 'Desarrollo backend y frontend',
    summary: 'Plataforma web que facilita la asignación, entrega y seguimiento de actividades académicas, así como la comunicación entre docentes y alumnos. Integración de IA para docentes.',
    description:
      'Sistema web para la gestión y seguimiento de actividades académicas entre docentes y alumnos. Permite la gestión de actividades, crear avisos, agendar eventos y redactar tareas con ayuda de IA.',
    technologies: ['.NET Framework', 'C#', 'SQL'],
    cover: '/images/proyecto-1-1.jpg',
    images: imageSet('proyecto-1'),
  },
  {
    id: 'sistema-gestion',
    title: 'Plataforma de Administración Deportiva con OCR',
    category: '',
    summary:
      'Plataforma web que escanea documentos, extrae información mediante OCR y escanea parámetros de fotografías',
    description:
      'Plataforma web para la gestión de jugadores de fútbol amateur, con funcionalidades de extracción automatizada de datos mediante OCR y validación de fotografías. Facilita la revisión documental, la detección de inconsistencias y la optimización de los procesos de registro.',
    technologies: ['Python', 'FastAPI', 'SQL'],
    cover: '/images/proyecto-2-1.jpg',
    images: imageSet('proyecto-2'),
  },
]
