// All user-facing copy, in English and Spanish. Same keys in both languages.
export const content = {
  en: {
    meta: {
      lang: 'en',
      title: 'Adalace | Custom Software, Cloud & AI Automation',
      description: 'adalace designs, builds and runs custom software, cloud infrastructure and AI automation for growing companies.',
      imageAlt: 'Adalace wordmark with flowing indigo and violet woven lines on a dark background.',
    },
    nav: { products: 'Products', services: 'Services', work: 'Work', process: 'Process', team: 'Team', faq: 'FAQ', cta: 'Talk to us', menu: 'Menu' },
    hero: {
      line1: 'Software,', line2: 'finely woven.',
      text: 'adalace designs, builds and runs the digital products that growing companies depend on. One accountable team, from the first call to launch day and beyond.',
      primary: 'Start a project', secondary: 'See what we build',
    },
    showcase: {
      title: 'Our products',
      text: 'Software we design, build and support ourselves, already used by real businesses.',
      cta: 'Ask for a demo',
      zoom: 'Expand screenshot',
      originalSize: 'View at actual size',
      fitScreen: 'Fit to screen',
      close: 'Close screenshot',
      items: {
        mood: {
          kind: 'Modular ERP',
          tagline: 'The day-to-day of your business, in one place.',
          text: 'A modular ERP for businesses of any kind. Start with what you need and add modules as you grow.',
          features: ['Inventory, products and sales in one place', 'ARCA invoicing integrated', 'Users, roles and permissions', 'Statistics, balances and services modules', 'Support by email and WhatsApp', 'Customer and supplier management', 'Purchasing workflows', 'Financial management: cash, accounts and transactions', 'Import and export business data', 'Branches and warehouses'],
          shots: ['Products', 'Sales', 'Stock', 'Clients', 'Suppliers', 'Purchases', 'Finance', 'Imports', 'Exports'],
        },
        appvet: {
          kind: 'Veterinary management',
          tagline: 'Your clinic, organized.',
          text: 'Manage patients, appointments and your team from a single place. Built for vets, not for system administrators.',
          features: ['Pet records and clinical history', 'Appointment calendar', 'Vaccination records with PDF certificates', 'Supplies inventory'],
          shots: ['Overview', 'Appointments', 'Vaccines', 'Clinical history'],
        },
      },
    },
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
    stack: { title: 'Our stack', text: 'Enterprise-grade, proven technology, chosen for reliability, security and long-term maintainability.', categories: { backend: 'Custom software & APIs', frontend: 'Web & mobile', data: 'Data & analytics', infra: 'Cloud & DevOps', security: 'Security & support', ai: 'AI & automation' } },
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
    quotes: [
      { text: 'We used to track stock in spreadsheets and the numbers never matched. Now everything is in one place, and when we have a question we call and someone picks up.', author: 'Mario Perneta, CEO · Logistagro, Córdoba' },
      { text: 'Appointments and vaccinations stopped being a mess. Certificates take a minute, and pet owners notice.', author: 'Catalina Duran, Vet clinic owner · PetCare center, Argentina' },
    ],
    team: {
      title: 'The people behind adalace',
      text: 'Engineers working across software, infrastructure and security to build, run and support every product.',
      members: {
        david: { role: 'Software Engineering, Infrastructure & Security', bio: 'Sets the technical vision, architects the systems and keeps everything running in production.' },
        leon: { role: 'Software Engineering & Product Experience', bio: 'Leads product and frontend, shaping interfaces that feel effortless and look unforgettable.' },
        agustin: { role: 'Business Development & Client Relations', bio: 'Turns ambitious ideas into partnerships and makes sure every client gets the outcome they were promised.' },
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
    meta: {
      lang: 'es',
      title: 'Adalace | Software a medida, cloud e inteligencia artificial',
      description: 'Adalace diseña, desarrolla y opera software a medida, infraestructura cloud y automatización con inteligencia artificial para empresas en crecimiento.',
      imageAlt: 'Logotipo de Adalace y líneas entrelazadas índigo y violetas sobre un fondo oscuro.',
    },
    nav: { products: 'Productos', services: 'Servicios', work: 'Casos', process: 'Proceso', team: 'Equipo', faq: 'Preguntas', cta: 'Hablemos', menu: 'Menú' },
    hero: {
      line1: 'Software,', line2: 'tejido fino.',
      text: 'adalace diseña, construye y opera los productos digitales de los que dependen las empresas en crecimiento. Un equipo responsable, desde la primera llamada hasta el lanzamiento y más allá.',
      primary: 'Empezar un proyecto', secondary: 'Ver qué construimos',
    },
    showcase: {
      title: 'Nuestros productos',
      text: 'Software que diseñamos, construimos y soportamos nosotros mismos, y que ya usan negocios reales.',
      cta: 'Pedí una demo',
      zoom: 'Ampliar captura',
      originalSize: 'Ver en tamaño original',
      fitScreen: 'Ajustar a pantalla',
      close: 'Cerrar captura',
      items: {
        mood: {
          kind: 'ERP modular',
          tagline: 'El día a día del local, en un solo lugar.',
          text: 'Un ERP modular para negocios de todo tipo. Empezás con lo que necesitás y sumás módulos a medida que crecés.',
          features: ['Inventario, productos y ventas en un solo lugar', 'Facturación ARCA integrada', 'Usuarios, roles y permisos', 'Módulos de estadísticas, balances y servicios', 'Soporte por email y WhatsApp', 'Gestión de clientes y proveedores', 'Gestión de compras', 'Finanzas: cajas, cuentas y movimientos', 'Importación y exportación de datos', 'Organización por sucursales y depósitos'],
          shots: ['Productos', 'Ventas', 'Stock', 'Clientes', 'Proveedores', 'Compras', 'Finanzas', 'Importaciones', 'Exportaciones'],
        },
        appvet: {
          kind: 'Gestión veterinaria',
          tagline: 'Tu clínica, organizada.',
          text: 'Gestioná pacientes, turnos y tu equipo desde un solo lugar. Pensado para veterinarios, no para administradores de sistemas.',
          features: ['Fichas de mascotas e historial clínico', 'Calendario de turnos', 'Registro de vacunas con certificados en PDF', 'Inventario de insumos'],
          shots: ['Inicio', 'Turnos', 'Vacunas', 'Historial clínico'],
        },
      },
    },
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
    stack: { title: 'Nuestro stack', text: 'Tecnología empresarial probada, elegida por su confiabilidad, seguridad y facilidad de mantenimiento a largo plazo.', categories: { backend: 'Software a medida y APIs', frontend: 'Web y móvil', data: 'Datos y analítica', infra: 'Cloud y DevOps', security: 'Seguridad y soporte', ai: 'IA y automatización' } },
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
      { text: 'Antes llevábamos el stock en planillas y siempre había diferencias. Ahora está todo en un solo lugar, y cuando tenemos una duda llamamos y nos atienden.', author: 'Mario Perneta, CEO · Logistagro, Córdoba' },
      { text: 'Los turnos y las vacunas dejaron de ser un desorden. Los certificados salen en un minuto y los dueños de las mascotas lo notan.', author: 'Catalina Duran, Empresaria · PetCare center, Argentina' },
    ],
    team: {
      title: 'Las personas detrás de adalace',
      text: 'Ingenieros que trabajan en software, infraestructura y seguridad para construir, operar y soportar cada producto.',
      members: {
        david: { role: 'Ingeniería de software, infraestructura y seguridad', bio: 'Define la visión técnica, diseña la arquitectura y mantiene todo funcionando en producción.' },
        leon: { role: 'Ingeniería de software y experiencia en producto', bio: 'Lidera producto y frontend, creando interfaces que se sienten simples y no se olvidan.' },
        agustin: { role: 'Desarrollo de negocios y relación con clientes', bio: 'Convierte ideas ambiciosas en alianzas y se asegura de que cada cliente logre el resultado prometido.' },
      },
    },
    faq: {
      title: 'Buenas preguntas',
      text: 'Lo que suelen preguntarnos los clientes antes de empezar.',
      items: [
        { q: '¿Cómo empieza un proyecto?', a: 'Con una llamada de diagnóstico sin costo. Entendemos tus objetivos, definimos el alcance y enviamos una propuesta clara con plazos y costos en pocos días.' },
        { q: '¿Cómo cobran?', a: 'Precio cerrado para proyectos bien definidos, o una tarifa mensual para un equipo dedicado. Siempre acordamos el modelo de antemano.' },
        { q: '¿Cuánto tarda una primera versión?', a: 'La mayoría de las primeras versiones salen entre cuatro y ocho semanas, según el alcance. Ves software funcionando cada semana.' },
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
