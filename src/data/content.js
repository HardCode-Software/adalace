// All user-facing copy, in English and Spanish. Same keys in both languages.
export const content = {
  en: {
    meta: { lang: 'en', title: 'adalace — Software, finely woven' },
    nav: { products: 'Products', work: 'Work', process: 'Process', team: 'Team', faq: 'FAQ', cta: 'Talk to us', menu: 'Menu' },
    hero: {
      line1: 'Software,', line2: 'finely woven.',
      text: 'adalace designs, builds and runs the digital products that growing companies depend on. One accountable team, from the first call to launch day and beyond.',
      primary: 'Start a project', secondary: 'See what we build',
    },
    trusted: 'Trusted by teams that can’t afford downtime',
    products: {
      title: 'What we build for you',
      text: 'From the first prototype to the 3 a.m. alert, one team owns the whole stack.',
      items: [
        { icon: 'code', title: 'Custom software', text: 'Platforms, internal tools and APIs built around how your business actually works.' },
        { icon: 'mobile', title: 'Web & mobile apps', text: 'Fast, accessible interfaces people enjoy using on any screen.' },
        { icon: 'cloud', title: 'Cloud & DevOps', text: 'Infrastructure as code, CI/CD and monitoring that lets you deploy on a Friday.' },
        { icon: 'ai', title: 'AI & automation', text: 'Smart workflows and assistants that remove repetitive work from your team.' },
        { icon: 'chart', title: 'Data & analytics', text: 'Pipelines and dashboards that turn raw numbers into decisions.' },
        { icon: 'shield', title: 'Support & maintenance', text: 'Ongoing care, security patches and a team that answers when you call.' },
      ],
    },
    stats: [
      { value: '40+', label: 'products shipped' },
      { value: '99.9%', label: 'uptime across client platforms' },
      { value: '12', label: 'countries served' },
      { value: '4 wks', label: 'average time to first release' },
    ],
    work: {
      title: 'Work that moves numbers',
      text: 'A few recent projects and what they changed for the business.',
      items: [
        { tag: 'Logistics · Fleet platform', metric: '−42%', title: 'Dispatch time', text: 'Real-time tracking and route planning that replaced a spreadsheet-driven operation.' },
        { tag: 'Fintech · Mobile app', metric: '12 min', title: 'Customer onboarding', text: 'A digital onboarding flow that cut account opening from three days to minutes.' },
        { tag: 'Food · Automation', metric: '30 h/wk', title: 'Manual work removed', text: 'Automated purchasing and stock workflows across suppliers and warehouses.' },
      ],
    },
    stack: { title: 'Our stack', text: 'Proven tools, chosen for reliability and speed of delivery.' },
    process: {
      title: 'How we work',
      text: 'Short cycles, honest estimates and working software every week.',
      steps: [
        { title: 'Discover', text: 'We learn your goals, users and constraints, then define a clear scope.' },
        { title: 'Design', text: 'Prototypes you can click before a single line of production code.' },
        { title: 'Build', text: 'Weekly releases, automated tests and full visibility into progress.' },
        { title: 'Run', text: 'Monitoring, scaling and improvement long after launch day.' },
      ],
    },
    // TODO: replace with real testimonials.
    quotes: [
      { text: 'They shipped in weeks what we had been planning for a year, and it has not gone down once.', author: 'Maria Fernandez, COO · Andes Logistics' },
      { text: 'Clear communication, honest estimates and software that simply works.', author: 'Tomas Rivas, CTO · Helix Bank' },
    ],
    team: {
      title: 'Leadership',
      text: 'Engineers, designers and strategists working as one team to build products that last.',
      members: {
        david: { role: 'Co-Founder & Chief Technology Officer', bio: 'Sets the technical vision, architects the systems and keeps everything running in production.' },
        leon: { role: 'Co-Founder & Chief Experience Officer', bio: 'Leads product and frontend, shaping interfaces that feel effortless and look unforgettable.' },
        agustin: { role: 'Co-Founder & Chief Revenue Officer', bio: 'Turns ambitious ideas into partnerships and makes sure every client gets the outcome they were promised.' },
      },
    },
    faq: {
      title: 'Good questions',
      text: 'The things clients usually ask before we start.',
      items: [
        { q: 'How does a project start?', a: 'With a free discovery call. We learn your goals, define the scope and send a clear proposal with timeline and cost within a few days.' },
        { q: 'How do you charge?', a: 'Fixed price for well-defined projects, or a monthly rate for a dedicated team. We always agree the model with you upfront.' },
        { q: 'How long does a first version take?', a: 'Most first releases ship in four to eight weeks, depending on scope. You see working software every week along the way.' },
        { q: 'Who owns the code?', a: 'You do. Everything we build is yours, documented and delivered in your own repositories and cloud accounts.' },
        { q: 'Do you support products after launch?', a: 'Yes. We offer monitoring, security updates and continuous improvement on a monthly plan.' },
      ],
    },
    contact: {
      title: 'Let’s build something that lasts.',
      text: 'Tell us what you’re working on. We’ll reply within one business day with next steps.',
      name: 'Your name', email: 'Work email', message: 'What do you need to build?',
      send: 'Send message', sending: 'Sending…', ok: 'Thanks! We’ll get back to you within one business day.',
      error: 'Something went wrong. Please write to us directly by email.', or: 'or write to',
    },
    footer: { rights: '© 2026 adalace. All rights reserved.', made: 'Built with care in Argentina.' },
    terminal: { live: 'Live · 99.99% uptime' },
  },

  es: {
    meta: { lang: 'es', title: 'adalace — Software, tejido con precisión' },
    nav: { products: 'Productos', work: 'Casos', process: 'Proceso', team: 'Equipo', faq: 'Preguntas', cta: 'Hablemos', menu: 'Menú' },
    hero: {
      line1: 'Software,', line2: 'tejido fino.',
      text: 'adalace diseña, construye y opera los productos digitales de los que dependen las empresas en crecimiento. Un equipo responsable, desde la primera llamada hasta el lanzamiento y más allá.',
      primary: 'Empezar un proyecto', secondary: 'Ver qué construimos',
    },
    trusted: 'Elegidos por equipos que no pueden permitirse una caída',
    products: {
      title: 'Lo que construimos para vos',
      text: 'Desde el primer prototipo hasta la alerta de las 3 a. m., un solo equipo se hace cargo de todo.',
      items: [
        { icon: 'code', title: 'Software a medida', text: 'Plataformas, herramientas internas y APIs construidas según cómo trabaja realmente tu negocio.' },
        { icon: 'mobile', title: 'Apps web y móviles', text: 'Interfaces rápidas y accesibles que da gusto usar en cualquier pantalla.' },
        { icon: 'cloud', title: 'Cloud y DevOps', text: 'Infraestructura como código, CI/CD y monitoreo para que puedas desplegar un viernes.' },
        { icon: 'ai', title: 'IA y automatización', text: 'Flujos y asistentes inteligentes que eliminan el trabajo repetitivo de tu equipo.' },
        { icon: 'chart', title: 'Datos y analítica', text: 'Pipelines y tableros que convierten números en decisiones.' },
        { icon: 'shield', title: 'Soporte y mantenimiento', text: 'Cuidado continuo, parches de seguridad y un equipo que atiende cuando lo llamás.' },
      ],
    },
    stats: [
      { value: '40+', label: 'productos lanzados' },
      { value: '99,9%', label: 'de disponibilidad en las plataformas de clientes' },
      { value: '12', label: 'países atendidos' },
      { value: '4 sem', label: 'hasta la primera versión, en promedio' },
    ],
    work: {
      title: 'Trabajo que mueve números',
      text: 'Algunos proyectos recientes y lo que cambiaron en el negocio.',
      items: [
        { tag: 'Logística · Plataforma de flota', metric: '−42%', title: 'Tiempo de despacho', text: 'Seguimiento en tiempo real y planificación de rutas que reemplazaron una operación basada en planillas.' },
        { tag: 'Fintech · App móvil', metric: '12 min', title: 'Alta de clientes', text: 'Un flujo digital que redujo la apertura de cuentas de tres días a minutos.' },
        { tag: 'Alimentos · Automatización', metric: '30 h/sem', title: 'Trabajo manual eliminado', text: 'Flujos automáticos de compras y stock entre proveedores y depósitos.' },
      ],
    },
    stack: { title: 'Nuestro stack', text: 'Herramientas probadas, elegidas por su confiabilidad y velocidad de entrega.' },
    process: {
      title: 'Cómo trabajamos',
      text: 'Ciclos cortos, estimaciones honestas y software funcionando cada semana.',
      steps: [
        { title: 'Descubrir', text: 'Entendemos tus objetivos, usuarios y restricciones, y definimos un alcance claro.' },
        { title: 'Diseñar', text: 'Prototipos que podés recorrer antes de escribir una línea de código productivo.' },
        { title: 'Construir', text: 'Entregas semanales, pruebas automáticas y visibilidad total del avance.' },
        { title: 'Operar', text: 'Monitoreo, escalado y mejora mucho después del día del lanzamiento.' },
      ],
    },
    quotes: [
      { text: 'Entregaron en semanas lo que veníamos planeando hace un año, y nunca se cayó.', author: 'Maria Fernandez, COO · Andes Logistics' },
      { text: 'Comunicación clara, estimaciones honestas y software que simplemente funciona.', author: 'Tomas Rivas, CTO · Helix Bank' },
    ],
    team: {
      title: 'Liderazgo',
      text: 'Ingenieros, diseñadores y estrategas trabajando como un solo equipo para crear productos que perduran.',
      members: {
        david: { role: 'Co-Founder y Chief Technology Officer', bio: 'Define la visión técnica, diseña la arquitectura y mantiene todo funcionando en producción.' },
        leon: { role: 'Co-Founder y Chief Experience Officer', bio: 'Lidera producto y frontend, creando interfaces que se sienten simples y no se olvidan.' },
        agustin: { role: 'Co-Founder y Chief Revenue Officer', bio: 'Convierte ideas ambiciosas en alianzas y se asegura de que cada cliente logre el resultado prometido.' },
      },
    },
    faq: {
      title: 'Buenas preguntas',
      text: 'Lo que suelen preguntarnos los clientes antes de empezar.',
      items: [
        { q: '¿Cómo empieza un proyecto?', a: 'Con una llamada de diagnóstico sin costo. Entendemos tus objetivos, definimos el alcance y enviamos una propuesta clara con plazos y costos en pocos días.' },
        { q: '¿Cómo cobran?', a: 'Precio cerrado para proyectos bien definidos, o una tarifa mensual para un equipo dedicado. Siempre acordamos el modelo de antemano.' },
        { q: '¿Cuánto tarda una primera versión?', a: 'La mayoría de las primeras versiones salen entre cuatro y ocho semanas, según el alcance. Ves software funcionando cada semana.' },
        { q: '¿De quién es el código?', a: 'Tuyo. Todo lo que construimos es tuyo, documentado y entregado en tus propios repositorios y cuentas de nube.' },
        { q: '¿Dan soporte después del lanzamiento?', a: 'Sí. Ofrecemos monitoreo, actualizaciones de seguridad y mejora continua con un plan mensual.' },
      ],
    },
    contact: {
      title: 'Construyamos algo que dure.',
      text: 'Contanos en qué estás trabajando. Te respondemos en un día hábil con los próximos pasos.',
      name: 'Tu nombre', email: 'Email de trabajo', message: '¿Qué necesitás construir?',
      send: 'Enviar mensaje', sending: 'Enviando…', ok: '¡Gracias! Te respondemos en un día hábil.',
      error: 'Algo salió mal. Escribinos directamente por email.', or: 'o escribinos a',
    },
    footer: { rights: '© 2026 adalace. Todos los derechos reservados.', made: 'Hecho con cuidado en Argentina.' },
    terminal: { live: 'En vivo · 99,99% de disponibilidad' },
  },
}
