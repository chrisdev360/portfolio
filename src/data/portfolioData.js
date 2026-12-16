export const education = {
  degree: 'Ingeniería en Sistemas Computacionales',
  focus: 'Especialidad en desarrollo web',
  institution: 'Tecnológico Nacional de México Campus Cuautla',
  period: '2020 — 2026',
}

export const experience = [
  {
    role: 'Desarrollador web',
    organization: 'Sistemas Integrados EXA',
    period: 'Agosto 2025 — Agosto 2026',
    highlights: [
      'Análisis e implementación de requerimientos',
      'Desarrollo y mantenimiento de módulos con C# y ASP.NET MVC',
      'Desarrollo de APISs y servicios backend con Python',
      'Implementación de autenticación y autorización de usuarios',
      'Conexión y gestión de bases de datos SQL',
      'Desarrollo de interfaces web con HTML, CSS, JS y React',
      'Uso de Git',
    ],
  },
]

export const skills = [
  { name: 'C#' },
  { name: 'Python' },
  { name: 'SQL' },
  { name: 'FastAPI' },
  { name: '.NET Framework' },
  { name: 'React' },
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
    category: '',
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
      'Plataforma web que automatiza la revisión de documentos mediante OCR para extraer información y analiza fotografías para validar que cumplan con los parámetros establecidos.',
    description:
      'Plataforma web para la gestión de jugadores de fútbol amateur, con funcionalidades de extracción automatizada de datos mediante OCR y validación de fotografías. Facilita la revisión documental, la detección de inconsistencias y la optimización de los procesos de registro.',
    technologies: ['Python', 'FastAPI', 'SQL', 'React'],
    cover: '/images/proyecto-2-1.jpg',
    images: imageSet('proyecto-2'),
  },
]
