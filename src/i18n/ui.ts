export type Lang = 'es' | 'en';

export const SITE = {
  brand: 'Datasapiens',
  wordmark: 'DATASAPIENS',
  legalName: 'Datasapiens SpA',
  url: 'https://nicolasabarc.github.io',
  dakraUrl: 'https://dakra.app',
  github: 'https://github.com/nicolasabarc',
  lastLegalUpdateEs: '25 de diciembre de 2026',
  lastLegalUpdateEn: 'December 25, 2026',
} as const;

export const ROUTES: Record<
  Lang,
  {
    home: string;
    products: string;
    services: string;
    principles: string;
    privacy: string;
    terms: string;
    contact: string;
  }
> = {
  es: {
    home: '/es/',
    products: '/es/productos/',
    services: '/es/servicios/',
    principles: '/es/principios/',
    privacy: '/es/privacidad/',
    terms: '/es/terminos/',
    contact: '/es/contacto/',
  },
  en: {
    home: '/en/',
    products: '/en/products/',
    services: '/en/services/',
    principles: '/en/principles/',
    privacy: '/en/privacy/',
    terms: '/en/terms/',
    contact: '/en/contact/',
  },
};

export const UI = {
  es: {
    siteTitle: 'Datasapiens — Estudio de software, Power BI y automatización',
    siteDescription:
      'Datasapiens SpA es un estudio independiente de software (casa matriz de Dakra) que además ofrece servicios B2B en desarrollo de Power BI a escala, aplicaciones y automatizaciones a medida.',
    nav: {
      products: 'Productos',
      services: 'Servicios',
      principles: 'Principios',
      privacy: 'Privacidad',
      contact: 'Contacto',
    },
    skipToContent: 'Ir al contenido principal',
    switchLangLabel: 'Switch to English',
    switchLangShort: 'EN',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    hero: {
      kicker: 'ESTUDIO DE SOFTWARE · CHILE',
      title: 'Software propio de analítica personal, Power BI a escala y automatización.',
      lead:
        'Datasapiens diseña y opera aplicaciones independientes de salud y rendimiento humano —como Dakra— con arquitectura offline-first y Privacidad por Diseño. En paralelo, ayudamos a empresas a construir soluciones de Power BI mantenibles y automatizar procesos operativos a medida.',
      ctaPrimary: 'Explorar productos',
      ctaSecondary: 'Servicios B2B',
    },
    productsSection: {
      kicker: 'PORTAFOLIO DE PRODUCTOS',
      title: 'Aplicaciones desarrolladas y operadas por Datasapiens',
      viewAll: 'Ver ficha de productos',
      dakra: {
        status: 'En producción',
        name: 'Dakra',
        byline: 'by Datasapiens',
        tags: ['PWA', 'Offline-first', 'Privacidad local'],
        summary:
          'Aplicación de registro de entrenamiento de fuerza, planificación de rutinas y analítica de progresión. Diseñada para funcionar sin fricción incluso sin conexión y con control total de los datos por parte del usuario.',
        cta: 'Abrir dakra.app',
      },
      lab: {
        status: 'En desarrollo',
        name: 'Próximas utilidades de analítica personal',
        summary:
          'Evaluamos y prototipamos herramientas enfocadas en salud, hábitos y medición personal con el mismo estándar técnico: cero seguimiento invasivo, exportación abierta y rendimiento nativo.',
        cta: 'Proponer una colaboración',
      },
    },
    servicesSection: {
      kicker: 'SERVICIOS B2B',
      title: 'Power BI a escala y aplicaciones que reemplazan procesos manuales',
      lead:
        'Dos líneas de trabajo concretas para empresas en Chile y Latinoamérica: entregables claros, código mantenible y traspaso completo para evitar cajas cerradas.',
      viewAll: 'Ver detalle de servicios',
      items: [
        {
          tag: 'POWER BI A ESCALA',
          title: 'Desarrollo y arquitectura de Power BI',
          body: 'Modelos semánticos rápidos y ordenados que dejan atrás las copias de archivos y los reportes lentos. Incluye migración DirectQuery a Import, RLS por país o unidad de negocio, versionado con TMDL en Git y estándar visual ejecutivo.',
          deliverables: [
            'Modelo semántico centralizado en modo Import y DAX limpio',
            'Seguridad por fila (RLS) multi-área o multi-país sobre un solo modelo',
            'Versionado en Git con TMDL, gateway y actualizaciones automatizadas',
            'Plantilla corporativa y flujo liviano de publicación',
          ],
        },
        {
          tag: 'APLICACIONES Y AUTOMATIZACIÓN',
          title: 'Aplicaciones internas y flujos automatizados',
          body: 'Digitalización de procesos operativos que hoy dependen de correos y planillas sueltas. Construimos aplicaciones web livianas y soluciones sobre Power Platform trazables, rápidas y fáciles de mantener.',
          deliverables: [
            'Apps internas de gestión, solicitudes, aprobaciones y evidencias',
            'Automatización de reportes, descargas y consolidación de fuentes',
            'Aplicaciones web / PWA a medida sin dependencias infladas',
            'Documentación operativa y entrega de código a tu equipo',
          ],
        },
      ],
    },
    principlesSection: {
      kicker: 'PRINCIPIOS DE INGENIERÍA',
      title: 'Cómo construimos software y sistemas de datos',
      viewAll: 'Leer principios completos',
      items: [
        {
          title: 'Privacidad por diseño',
          body: 'Minimizamos los datos recolectados desde el esquema inicial. Sin cookies publicitarias, sin venta de perfiles y con exportación clara para el usuario.',
        },
        {
          title: 'Software propio y mantenible',
          body: 'Preferimos estándares web, SQL limpio, control de versiones y entregas incrementales por sobre arquitecturas sobredimensionadas.',
        },
        {
          title: 'Datos verificables',
          body: 'Cada métrica, tabla maestra o reporte tiene dueño, reglas explícitas y trazabilidad desde su fuente hasta el consumo final.',
        },
      ],
    },
    productsPage: {
      kicker: 'PORTAFOLIO',
      title: 'Productos de Datasapiens',
      lead:
        'Datasapiens actúa como casa matriz y sello de ingeniería detrás de aplicaciones independientes de salud, entrenamiento y analítica personal.',
      dakraDetailTitle: 'Dakra by Datasapiens',
      dakraHighlights: [
        'Registro rápido de sesiones, series, cargas y progresión histórica con foco en entrenamiento de fuerza.',
        'Arquitectura offline-first: los datos se guardan y operan localmente con respaldo controlado por el usuario.',
        'Interfaz sobria y rápida, diseñada para uso real en gimnasio sin distracciones ni anuncios.',
        'Respaldo técnico, legal y de privacidad bajo estándares de Datasapiens SpA.',
      ],
      dakraNote:
        'Dakra es un producto independiente desarrollado y operado por Datasapiens SpA. Cada producto del estudio conserva su propia identidad visual funcional mientras comparte la misma base de ingeniería y privacidad.',
    },
    servicesPage: {
      kicker: 'SERVICIOS B2B',
      title: 'Power BI a escala y automatización a medida',
      lead:
        'Ayudamos a equipos y empresas a construir soluciones de Power BI que escalan sin desordenarse y aplicaciones internas que reemplazan flujos manuales en Excel y correo.',
      howTitle: 'Forma de trabajo',
      howSteps: [
        {
          step: '01',
          title: 'Alcance acotado',
          body: 'Revisamos tus reportes, fuentes o procesos manuales actuales y definimos entregables concretos en días, no meses.',
        },
        {
          step: '02',
          title: 'Construcción en producción',
          body: 'Desarrollamos sobre Power BI, Power Platform o web moderna entregando modelos limpios, código versionado y pruebas reales.',
        },
        {
          step: '03',
          title: 'Traspaso completo',
          body: 'Dejamos repositorios, plantillas y criterio operativo en manos de tu equipo para que puedan mantener y evolucionar la solución.',
        },
      ],
      ctaTitle: '¿Necesitas escalar Power BI o automatizar un proceso?',
      ctaBody: 'Cuéntanos el contexto y evaluamos juntos un alcance concreto.',
      ctaButton: 'Ir a contacto',
    },
    principlesPage: {
      kicker: 'ESTÁNDAR TÉCNICO',
      title: 'Principios de Datasapiens',
      lead:
        'Los criterios de ingeniería y producto que aplicamos tanto en nuestras aplicaciones propias como en servicios B2B.',
      sections: [
        {
          title: '1. Claridad y evidencia sobre promesas vacías',
          body: 'Evitamos jerga inflada y demostraciones desconectadas de la operación. Cada diseño parte del problema concreto, reconoce sus límites y se valida con datos reales.',
        },
        {
          title: '2. Privacidad por diseño como requisito base',
          body: 'Recolectamos solo los datos estrictamente necesarios. En productos propios priorizamos operación local y control del usuario; en entornos B2B aplicamos listas blancas de columnas, llaves subrogadas y control de acceso por mínimo privilegio.',
        },
        {
          title: '3. Simplicidad operativa y cero cajas cerradas',
          body: 'Una arquitectura útil es la que el equipo puede entender, auditar y mantener seis meses después. Priorizamos estándares abiertos, código limpio y documentación breve que realmente se usa.',
        },
        {
          title: '4. Iteración pragmática',
          body: 'Preferimos poner en producción una primera versión acotada y medible antes que diseñar durante un año un sistema ideal que nunca llega a los usuarios.',
        },
      ],
    },
    contactPage: {
      kicker: 'CONTACTO COMERCIAL',
      title: 'Conversemos sobre tu proyecto o producto',
      lead:
        'Escríbenos por consultas sobre Dakra, proyectos de Power BI a escala, aplicaciones y automatizaciones, o asuntos de privacidad de Datasapiens SpA.',
      form: {
        topicLabel: 'Motivo de consulta',
        topics: [
          { value: 'powerbi', label: 'Servicios B2B — Desarrollo de Power BI a escala' },
          { value: 'apps', label: 'Servicios B2B — Aplicaciones y automatizaciones' },
          { value: 'product', label: 'Productos — Dakra o alianzas de software' },
          { value: 'privacy', label: 'Privacidad, datos personales o asuntos legales' },
        ],
        nameLabel: 'Nombre',
        namePlaceholder: 'Tu nombre completo',
        orgLabel: 'Organización (opcional)',
        orgPlaceholder: 'Empresa o equipo',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'nombre@empresa.com',
        messageLabel: 'Contexto breve',
        messagePlaceholder: 'Cuéntanos qué problema quieres resolver, el stack actual y el plazo estimado.',
        submitBtn: 'Preparar solicitud',
        copyBtn: 'Copiar resumen para enviar',
        copiedMsg: 'Resumen copiado. Puedes enviarlo por tu canal preferido o pegarlo al coordinar una reunión.',
        channelNote:
          'Nota operativa: este sitio es 100 % estático y no almacena tus datos en servidores de terceros. El formulario genera un resumen estructurado local listo para copiar y enviar cuando habilitemos el buzón corporativo directo de Datasapiens SpA.',
      },
    },
    privacyPage: {
      kicker: 'DOCUMENTO LEGAL · DATASAPIENS SPA',
      title: 'Política de privacidad',
      summary:
        'Resumen ejecutivo: este sitio institucional de Datasapiens SpA no utiliza cookies de rastreo publicitario, no vende datos personales y mide visitas únicamente con analítica agregada sin cookies (Cloudflare Web Analytics).',
      updatedLabel: 'Última actualización',
    },
    termsPage: {
      kicker: 'DOCUMENTO LEGAL · DATASAPIENS SPA',
      title: 'Términos de servicio',
      summary:
        'Resumen ejecutivo: este sitio presenta información institucional y comercial de Datasapiens SpA y sus productos. Los servicios B2B y las aplicaciones del estudio (como Dakra) se rigen por sus contratos y términos específicos.',
      updatedLabel: 'Última actualización',
    },
    footer: {
      legal: 'Datasapiens SpA · Estudio independiente de software e ingeniería de datos.',
      products: 'Productos',
      services: 'Servicios',
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
    },
  },
  en: {
    siteTitle: 'Datasapiens — Software studio, Power BI & automation',
    siteDescription:
      'Datasapiens SpA is an independent software studio (maker of Dakra) offering B2B services in Power BI development at scale, custom apps, and process automation.',
    nav: {
      products: 'Products',
      services: 'Services',
      principles: 'Principles',
      privacy: 'Privacy',
      contact: 'Contact',
    },
    skipToContent: 'Skip to main content',
    switchLangLabel: 'Cambiar a Español',
    switchLangShort: 'ES',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    hero: {
      kicker: 'SOFTWARE STUDIO · CHILE',
      title: 'Independent personal analytics software, Power BI at scale, and automation.',
      lead:
        'Datasapiens builds and operates independent health and human-performance applications—such as Dakra—with offline-first architecture and Privacy by Design. Alongside our products, we help companies build scalable Power BI solutions and automate operational workflows.',
      ctaPrimary: 'Explore products',
      ctaSecondary: 'B2B services',
    },
    productsSection: {
      kicker: 'PRODUCT PORTFOLIO',
      title: 'Applications built and operated by Datasapiens',
      viewAll: 'View product details',
      dakra: {
        status: 'Live',
        name: 'Dakra',
        byline: 'by Datasapiens',
        tags: ['PWA', 'Offline-first', 'Local privacy'],
        summary:
          'Strength training log, routine planning, and progression analytics app. Built to work reliably offline with full user ownership of training data.',
        cta: 'Open dakra.app',
      },
      lab: {
        status: 'In development',
        name: 'Upcoming personal analytics tools',
        summary:
          'We prototype focused utilities for health, habits, and personal measurement under the same engineering bar: zero invasive tracking, open export, and fast native feel.',
        cta: 'Discuss a collaboration',
      },
    },
    servicesSection: {
      kicker: 'B2B SERVICES',
      title: 'Power BI at scale and custom apps that replace manual workflows',
      lead:
        'Two focused service lines for teams across Chile and Latin America: concrete deliverables, maintainable code, and full handover with no vendor lock-in.',
      viewAll: 'Explore services',
      items: [
        {
          tag: 'POWER BI AT SCALE',
          title: 'Power BI development & semantic architecture',
          body: 'Fast, maintainable semantic models that eliminate cloned files and sluggish dashboards. Covers DirectQuery-to-Import migration, multi-country or unit RLS, Git versioning via TMDL, and clean executive templates.',
          deliverables: [
            'Centralized Import-mode semantic model and clean DAX',
            'Multi-unit or multi-country Row-Level Security (RLS) on a single model',
            'Git version control with TMDL, gateways, and automated refreshes',
            'Corporate report template and lightweight publishing standards',
          ],
        },
        {
          tag: 'APPS & AUTOMATION',
          title: 'Internal apps and workflow automation',
          body: 'Digitizing operational processes that currently live in email threads and scattered spreadsheets. We build lightweight web apps and Power Platform solutions that are auditable, fast, and easy to maintain.',
          deliverables: [
            'Internal apps for requests, approvals, compliance controls, and evidence',
            'Automated data consolidation, scheduled feeds, and operational alerts',
            'Custom web / PWA tools without bloated dependencies',
            'Clear operational handoff and full source ownership',
          ],
        },
      ],
    },
    principlesSection: {
      kicker: 'ENGINEERING PRINCIPLES',
      title: 'How we build software and data systems',
      viewAll: 'Read full principles',
      items: [
        {
          title: 'Privacy by design',
          body: 'We minimize data collection from the initial schema. No ad-tracking cookies, no profile selling, and clear user data export.',
        },
        {
          title: 'Maintainable software',
          body: 'We favor web standards, clean SQL, Git version control, and incremental releases over bloated stacks.',
        },
        {
          title: 'Verifiable data',
          body: 'Every metric, master table, and report has an accountable owner, explicit business rules, and lineage back to its source.',
        },
      ],
    },
    productsPage: {
      kicker: 'PORTFOLIO',
      title: 'Datasapiens products',
      lead:
        'Datasapiens operates as the parent studio and engineering mark behind independent health, training, and personal analytics software.',
      dakraDetailTitle: 'Dakra by Datasapiens',
      dakraHighlights: [
        'Fast logging for strength sessions, sets, loads, and long-term progression analytics.',
        'Offline-first architecture: data works locally with user-controlled backup and export.',
        'Focused, ad-free interface designed for real gym use without unnecessary friction.',
        'Backed by the engineering, privacy, and legal standards of Datasapiens SpA.',
      ],
      dakraNote:
        'Dakra is an independent product built and operated by Datasapiens SpA. Each studio product keeps its own functional accent while sharing one engineering and privacy foundation.',
    },
    servicesPage: {
      kicker: 'B2B SERVICES',
      title: 'Power BI at scale & custom automation',
      lead:
        'We help teams build Power BI architectures that stay fast as usage grows, and internal apps that replace fragile Excel and email workflows.',
      howTitle: 'How we work',
      howSteps: [
        {
          step: '01',
          title: 'Clear scope',
          body: 'We review your current reports, sources, or manual workflows and agree on concrete deliverables in days rather than months.',
        },
        {
          step: '02',
          title: 'Production build',
          body: 'We build on Power BI, Power Platform, or modern web standards, shipping clean models, versioned code, and real testing.',
        },
        {
          step: '03',
          title: 'Full handover',
          body: 'Repositories, templates, and operating standards stay with your team so you can maintain and extend the solution independently.',
        },
      ],
      ctaTitle: 'Need to scale Power BI or automate a workflow?',
      ctaBody: 'Share your context and we will evaluate a concrete, scoped engagement.',
      ctaButton: 'Go to contact',
    },
    principlesPage: {
      kicker: 'ENGINEERING BAR',
      title: 'Datasapiens principles',
      lead:
        'The engineering and product standards we apply across both our own software products and B2B engagements.',
      sections: [
        {
          title: '1. Clarity and evidence over hype',
          body: 'We skip inflated claims and disconnected demos. Every design starts from an operational problem, states its limits plainly, and is validated against real data.',
        },
        {
          title: '2. Privacy by design as a baseline',
          body: 'We collect only the attributes strictly needed. In our products we prioritize local operation and user control; in B2B systems we enforce column allowlists, surrogate keys, and least-privilege access.',
        },
        {
          title: '3. Operational simplicity, no black boxes',
          body: 'A good architecture is one your team can understand, audit, and maintain six months later. We favor open standards, clean code, and short documentation people actually read.',
        },
        {
          title: '4. Pragmatic iteration',
          body: 'We prefer shipping a scoped, measurable first version over spending a year designing a theoretical system that never reaches users.',
        },
      ],
    },
    contactPage: {
      kicker: 'COMMERCIAL CONTACT',
      title: 'Get in touch about a product or project',
      lead:
        'Reach out regarding Dakra, Power BI at scale, custom apps and automation, or privacy inquiries for Datasapiens SpA.',
      form: {
        topicLabel: 'Inquiry topic',
        topics: [
          { value: 'powerbi', label: 'B2B Services — Power BI development at scale' },
          { value: 'apps', label: 'B2B Services — Custom apps & automation' },
          { value: 'product', label: 'Products — Dakra or software partnerships' },
          { value: 'privacy', label: 'Privacy, personal data, or legal matters' },
        ],
        nameLabel: 'Name',
        namePlaceholder: 'Your full name',
        orgLabel: 'Organization (optional)',
        orgPlaceholder: 'Company or team',
        emailLabel: 'Email address',
        emailPlaceholder: 'name@company.com',
        messageLabel: 'Brief context',
        messagePlaceholder: 'Tell us the problem you want to solve, your current stack, and target timeline.',
        submitBtn: 'Prepare inquiry',
        copyBtn: 'Copy summary to send',
        copiedMsg: 'Summary copied. You can paste it into your preferred channel when coordinating a call.',
        channelNote:
          'Operational note: this site is 100 % static and does not send form inputs to third-party trackers. It generates a clean local summary ready to copy while direct corporate inbox routing for Datasapiens SpA is connected.',
      },
    },
    privacyPage: {
      kicker: 'LEGAL DOCUMENT · DATASAPIENS SPA',
      title: 'Privacy policy',
      summary:
        'Executive summary: this institutional website of Datasapiens SpA uses zero advertising or tracking cookies, never sells personal data, and measures aggregate traffic solely via cookie-free Cloudflare Web Analytics.',
      updatedLabel: 'Last updated',
    },
    termsPage: {
      kicker: 'LEGAL DOCUMENT · DATASAPIENS SPA',
      title: 'Terms of service',
      summary:
        'Executive summary: this website provides institutional and commercial information about Datasapiens SpA and its portfolio. B2B engagements and studio apps (such as Dakra) are governed by their respective agreements and terms.',
      updatedLabel: 'Last updated',
    },
    footer: {
      legal: 'Datasapiens SpA · Independent software studio & data engineering.',
      products: 'Products',
      services: 'Services',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
    },
  },
} as const;
