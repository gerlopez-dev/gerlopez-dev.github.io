// Contenido en español, tomado del CV. Edita aquí para actualizar el sitio.
// La versión en inglés está en en.js: mantén ambas con la misma estructura.
import { contact } from './contact.js'

const ui = {
  htmlLang: 'es',
  title: 'Gerardo Lopez - Desarrollador de Software',
  nav: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos', skills: 'Habilidades', contact: 'Contacto' },
  skip: 'Saltar al contenido',
  navLabel: 'Principal',
  themeToLight: 'Activar modo claro',
  themeToDark: 'Activar modo oscuro',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  switchLang: 'Switch to English',
  greeting: 'Hola, soy',
  ctaProjects: 'Ver proyectos',
  ctaContact: 'Contactar',
  techLabel: 'Tecnologías',
  education: 'Formación',
  training: 'Formación complementaria',
  certifications: 'Certificaciones',
  languages: 'Idiomas',
  contactLead: '¿Tienes un proyecto o una oportunidad en mente? Escríbeme y conversamos.',
  contactCta: 'Escríbeme un correo',
  footer: 'Hecho con React y Vite.',
}

const profile = {
  name: 'Gerardo Alonso Lopez Gonzales',
  shortName: 'Gerardo Lopez',
  role: 'Desarrollador de Software · Automatización e IA',
  location: 'Lima, Perú',
  ...contact,
  tagline:
    'Construyo y mantengo aplicaciones web en producción: del requerimiento al despliegue, con backend en Python y Java EE, bases de datos y cloud.',
}

const about = [
  'Bachiller en Ingeniería de Sistemas (UPC) y titulado en Redes y Comunicaciones (TECSUP), con 2 años desarrollando y manteniendo aplicaciones web en producción y más de 7 años en TI.',
  'Tengo experiencia en el ciclo completo de desarrollo: requerimientos, backend, base de datos, pruebas, despliegue y documentación. Desarrollé el backend de mi tesis con Python y FastAPI (APIs REST) y trabajo con MySQL y SQL Server en entornos productivos.',
  'He trabajado con AWS (Lambda, API Gateway, S3) en proyectos académicos y manejo NGINX y Linux. Uso Git/GitHub en todos mis proyectos.',
  'Construyo automatizaciones y agentes con IA (n8n, APIs de LLM, webhooks) y uso Claude Code a diario para desarrollar. Tengo formación en agentes de IA con Microsoft Foundry y conocimientos de Microsoft Copilot Studio.',
]

const stats = [
  { value: '7+', label: 'años en TI' },
  { value: '10+', label: 'mejoras desplegadas end-to-end' },
  { value: '67k', label: 'horas/mes automatizadas' },
  { value: '110', label: 'usuarios administrados en 3 países' },
]

const experience = [
  {
    company: 'Hapag-Lloyd Perú S.A.C.',
    role: 'Coordinador Senior de TI / Analista Programador',
    period: 'Jul. 2022 - Actualidad',
    points: [
      'Lidero el ciclo de vida completo de la aplicación web TICKETS (Java EE, MySQL, Payara): requerimientos con usuarios de negocio, desarrollo backend y frontend, pruebas (UAT), despliegue y documentación técnica.',
      'Recuperé y estabilicé dos aplicaciones web heredadas sin documentación ni traspaso del autor original, resolviendo problemas de conectividad a base de datos y de configuración de entorno.',
      'Desarrollé y desplegué más de 10 mejoras funcionales end-to-end: aprobación parcial de documentos, recuperación de contraseña con clave temporal, módulo de comunicados con vigencia, buscadores, filtros y rediseño del calendario de turnos.',
      'Ejecuté cambios de esquema y scripts de migración y limpieza sobre MySQL y SQL Server en producción, validando con consultas de control previas al go-live.',
      'Implementé el flujo de trabajo Git del equipo (rama estable más una rama por mejora, con pruebas antes del merge), incluyendo el saneamiento del repositorio y el retiro de credenciales expuestas.',
      'Administro la integración entre sistemas internos y plataformas logísticas externas mediante el middleware FIS2 Bridge.',
      'Administro identidades y recursos en Microsoft Azure / Entra ID y Microsoft 365 para 110 usuarios en Perú, Venezuela y Ecuador, coordinando en inglés con equipos regionales y proveedores.',
    ],
  },
  {
    company: 'Indra S.A.',
    role: 'Analista de Mesa de Ayuda',
    period: 'Jul. 2020 - Jun. 2022',
    points: [
      'Resolví ~35 tickets diarios de forma directa (~770/mes), manteniendo un SLA máximo de 10 minutos por incidente.',
      'Gestioné ~70 tickets diarios (~1,540/mes) entre soporte, gestión de accesos y coordinación de incidentes con escalamiento oportuno.',
      'Promovido a tareas de coordinación TI junto al supervisor: gestión de requerimientos y seguimiento de proyectos internos.',
    ],
  },
  {
    company: 'Hapag-Lloyd Perú S.A.C.',
    role: 'Practicante de TI',
    period: 'Jul. 2019 - Jun. 2020',
    points: [
      'Soporte técnico a usuarios internos, gestión de accesos en Active Directory e incidentes de infraestructura y conectividad.',
      'Apoyo en la administración de redes LAN/WAN y mantenimiento de equipos.',
    ],
  },
  {
    company: 'Reparapp',
    role: 'Técnico en Computadoras',
    period: 'Jun. 2018 - Ago. 2018',
    points: [
      'Implementé un backup automatizado sobre servidor Linux para un cliente empresarial, reduciendo el riesgo de pérdida de datos.',
      'Diagnóstico y resolución de fallas de hardware y software para clientes particulares y corporativos.',
    ],
  },
]

const projects = [
  {
    title: 'Recepcionista con IA para una clínica dental',
    context: 'Proyecto personal · 2026',
    description:
      'Flujo en n8n que recibe solicitudes de pacientes por formulario, las clasifica con un LLM (Google Gemini) en urgencia, cita, precios u otro, redacta la respuesta y escala las urgencias al personal por correo.',
    highlights: [
      'El LLM solo clasifica y redacta; el resto es determinista',
      'Validación de JSON con fallback seguro (try/catch)',
      'Enrutamiento de urgencias con regla IF',
      'Respuestas y alertas automáticas por SMTP',
    ],
    tags: ['n8n', 'Google Gemini', 'LLM', 'JavaScript', 'Webhooks', 'SMTP'],
  },
  {
    title: 'Detección de fraude bancario con Machine Learning',
    context: 'Tesis · UPC · 2025 - 2026',
    description:
      'Clasificación de transacciones electrónicas de una entidad bancaria peruana como fraudulentas o legítimas, comparando cuatro algoritmos de Machine Learning y sirviendo el modelo elegido mediante un backend en Python y FastAPI con APIs REST.',
    highlights: [
      'Comparación de LightGBM, XGBoost, Random Forest y Regresión Logística',
      'LightGBM seleccionado como modelo final',
      'Desarrollo en Visual Studio, Jupyter y Anaconda',
      'Endpoints documentados y versionados en GitHub',
    ],
    tags: ['Python', 'FastAPI', 'LightGBM', 'XGBoost', 'Jupyter', 'Anaconda'],
  },
  {
    title: 'Cartas de salida en línea',
    context: 'Hapag-Lloyd Perú',
    description:
      'Módulo que digitalizó por completo un trámite antes presencial, dentro de la aplicación web TICKETS.',
    highlights: [
      'Máquina de estados por documento',
      'Bandeja única con historial',
      'Validaciones de negocio contra solicitudes duplicadas',
    ],
    tags: ['Java EE', 'JSF', 'MySQL', 'Payara'],
  },
  {
    title: 'Portafolio de automatizaciones FIS2',
    context: 'Hapag-Lloyd Perú · replicado en Latinoamérica',
    description:
      '13 automatizaciones sobre procesos críticos del sistema FIS2 que eliminaron más de 67,000 horas/mes de trabajo manual y redujeron errores de registro.',
    highlights: [
      'Algoritmos de validación y procesamiento de registros',
      'Adoptado por otras filiales de Hapag-Lloyd en Latinoamérica',
      'Menos errores de registro manual',
      'Cloud flows desatendidos para ~100 usuarios: triggers programados y por evento (listas de SharePoint, formularios)',
      'Conectores de SharePoint, Outlook/Exchange y Teams, aprobaciones (Approvals) y llamadas HTTP',
    ],
    tags: ['Visual Basic', 'VBA', 'Power Automate', 'Algoritmos', 'SharePoint', 'Approvals', 'HTTP'],
  },
  {
    title: 'Aplicación web TICKETS',
    context: 'Hapag-Lloyd Perú',
    description:
      'Responsable del ciclo de vida completo: requerimientos, backend, frontend, UAT, despliegue y documentación técnica, con más de 10 mejoras funcionales en producción.',
    highlights: [
      'Recuperación de contraseña con clave temporal',
      'Comunicados con vigencia y calendario de turnos',
      'Migraciones de esquema validadas antes del go-live',
    ],
    tags: ['Java EE', 'MySQL', 'Payara', 'Git'],
  },
]

const skills = [
  {
    group: 'Backend',
    items: ['Python', 'FastAPI', 'APIs REST', 'Machine Learning', 'Java EE (JSP/JSF)', 'Visual Basic','Integraciones vía middleware'],
  },
  { group: 'Frontend', items: ['JavaScript', 'HTML5', 'CSS3', 'Angular', 'React', 'JSF / PrimeFaces'] },
  { group: 'IA y Automatización', items: ['Power Automate (cloud flows)', 'n8n', 'APIs de LLM (Gemini)', 'Webhooks', 'Claude Code', 'Microsoft Foundry (formación)', 'Copilot Studio (conocimientos)'] },
  { group: 'Móvil', items: ['Kotlin (Android)', 'Swift / SwiftUI (conocimientos)'] },
  { group: 'Bases de datos', items: ['MySQL', 'SQL Server', 'SQL (DDL/DML)', 'Procedimientos almacenados (stored procedures)', 'Scripts de migración'] },
  { group: 'Cloud y SO', items: ['AWS (Lambda, API Gateway, S3, RDS) - académico', 'Azure / Entra ID', 'Linux'] },
  { group: 'Herramientas', items: ['Git y GitHub', 'NGINX', 'Payara', 'VS Code', 'Visual Studio', 'Jupyter', 'Anaconda', 'NetBeans', 'MySQL Workbench', 'SQL Server Management Studio','Power Platform', 'IA para desarrollo'] },
  { group: 'Metodologías', items: ['Scrum', 'Kanban', 'Jira', 'SDLC', 'UAT', 'Documentación técnica'] },
  { group: 'Otros lenguajes', items: ['VBA', 'PowerShell'] },
]

const education = [
  { title: 'Ingeniería de Sistemas - Bachiller', place: 'UPC', period: '2024 - 2026' },
  { title: 'Técnico en Redes y Comunicaciones', place: 'TECSUP', period: '2016 - 2019' },
]

const training = [
  {
    title: 'Curso Power Apps y Power Automate - Nivel Avanzado',
    place: 'Levo Learning Center, Microsoft Learning Partner',
    period: '2024',
  },
]

const certifications = [
  'Service Desk Leader',
]

const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Avanzado - uso profesional diario' },
]

export default { ui, profile, about, stats, experience, projects, skills, education, training, certifications, languages }
