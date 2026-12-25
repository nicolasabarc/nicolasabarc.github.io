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
    siteTitle: 'Datasapiens — Estudio de software y servicios de ingeniería de datos',
    siteDescription:
      'Datasapiens SpA es un estudio independiente de software orientado a aplicaciones de salud, rendimiento humano y analítica personal, junto a servicios B2B en arquitectura de datos, MDM y Privacidad por Diseño.',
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
      title: 'Software propio de analítica personal y servicios de ingeniería de datos.',
      lead:
        'Datasapiens diseña y opera aplicaciones independientes de salud y rendimiento humano —como Dakra— con arquitectura offline-first y Privacidad por Diseño. En paralelo, asesoramos a equipos en datos maestros (MDM), modelos semánticos y gobierno analítico.',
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
      title: 'Ingeniería y gobierno de datos para equipos que operan en producción',
      lead:
        'Acompañamiento técnico directo para empresas en Chile y Latinoamérica. Trabajamos en alcances acotados, entregables verificables y traspaso de capacidades para evitar dependencias de caja cerrada.',
      viewAll: 'Ver detalle de servicios',
      items: [
        {
          tag: 'MDM',
          title: 'Datos maestros y Golden Record',
          body: 'Diseño e implementación de MVPs de datos maestros sobre tu plataforma actual (Databricks / arquitectura Medallion) para conciliar sistemas dispersos y retirar planillas manuales.',
        },
        {
          tag: 'BI Y SEMÁNTICA',
          title: 'Gobierno de Power BI a escala',
          body: 'Consolidación de modelos semánticos únicos con RLS multi-país, migración DirectQuery a Import con TMDL en Git, guía de estilos y flujos livianos de aprobación.',
        },
        {
          tag: 'LEY 21.719',
          title: 'Alistamiento técnico de Privacidad por Diseño',
          body: 'Minimización de atributos en capas analíticas, catálogo técnico de tratamiento (RAT), control de acceso con SSO y separación de identificadores antes de octubre de 2027.',
        },
        {
          tag: 'SOFTWARE',
          title: 'Aplicaciones analíticas y automatización a medida',
          body: 'Digitalización de procesos críticos, controles trazables y herramientas web livianas enfocadas en mantenibilidad, velocidad y cero dependencias superfluas.',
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
      kicker: 'CONSULTORÍA E INGENIERÍA B2B',
      title: 'Servicios técnicos de Datasapiens',
      lead:
        'Trabajamos con áreas de datos, TI y gerencias que necesitan ordenar sus datos maestros, gobernar plataformas analíticas o implementar controles técnicos de privacidad sin proyectos interminables.',
      howTitle: 'Forma de trabajo',
      howSteps: [
        {
          step: '01',
          title: 'Diagnóstico acotado',
          body: 'Revisamos fuentes reales, brechas de calidad, permisos y costos actuales para definir un alcance concreto en días, no meses.',
        },
        {
          step: '02',
          title: 'Primera versión gobernada en producción',
          body: 'Construimos sobre la plataforma que ya operas (Databricks, Power BI, SQL, web) entregando código, modelos y documentación versionada.',
        },
        {
          step: '03',
          title: 'Traspaso completo de capacidades',
          body: 'Dejamos estándares, repositorios y criterio operativo en manos de tu equipo para que puedan evolucionar la solución sin depender de terceros.',
        },
      ],
      ctaTitle: '¿Tienes un desafío concreto en datos o software?',
      ctaBody: 'Cuéntanos el contexto técnico y evaluamos si tiene sentido trabajar juntos en una fase acotada.',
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
        'Escríbenos por consultas sobre Dakra, servicios B2B de arquitectura y gobierno de datos, o temas de privacidad y cumplimiento de Datasapiens SpA.',
      form: {
        topicLabel: 'Motivo de consulta',
        topics: [
          { value: 'b2b', label: 'Servicios B2B — Datos, MDM, Power BI o Privacidad' },
          { value: 'product', label: 'Productos — Dakra o alianzas de software' },
          { value: 'privacy', label: 'Privacidad, datos personales o asuntos legales' },
          { value: 'other', label: 'Otra consulta comercial' },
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
    siteTitle: 'Datasapiens — Software studio & data engineering services',
    siteDescription:
      'Datasapiens SpA is an independent software studio building health, training, and personal analytics applications, alongside B2B services in data architecture, MDM, and Privacy by Design.',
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
      title: 'Independent personal analytics software and enterprise data engineering.',
      lead:
        'Datasapiens builds and operates independent health and human-performance applications—such as Dakra—with offline-first architecture and Privacy by Design. Alongside our products, we help B2B teams with master data (MDM), semantic models, and analytics governance.',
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
      title: 'Data engineering and governance for production teams',
      lead:
        'Hands-on technical advisory for organizations across Chile and Latin America. We work in scoped engagements with verifiable deliverables and full capability handover.',
      viewAll: 'Explore services',
      items: [
        {
          tag: 'MDM',
          title: 'Master data & Golden Records',
          body: 'Design and delivery of governed MDM MVPs on your existing platform (Databricks / Medallion architecture) to reconcile fragmented systems and retire manual spreadsheets.',
        },
        {
          tag: 'BI & SEMANTICS',
          title: 'Power BI governance at scale',
          body: 'Single multi-country semantic models with RLS, DirectQuery-to-Import migrations versioned in Git with TMDL, style guides, and lightweight approval workflows.',
        },
        {
          tag: 'LAW 21.719',
          title: 'Technical Privacy by Design readiness',
          body: 'Column minimization across analytics layers, living technical processing catalogs (ROPA/RAT), SSO access controls, and identifier isolation ahead of October 2027.',
        },
        {
          tag: 'SOFTWARE',
          title: 'Custom analytics apps & automation',
          body: 'Digitizing operational controls and building lightweight web tools focused on maintainability, speed, and minimal external dependencies.',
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
      kicker: 'B2B ADVISORY & ENGINEERING',
      title: 'Datasapiens technical services',
      lead:
        'We partner with data, IT, and business leaders who need to order master data, govern analytics platforms, or implement technical privacy controls without multi-year rewrites.',
      howTitle: 'How we work',
      howSteps: [
        {
          step: '01',
          title: 'Scoped technical assessment',
          body: 'We review real source systems, quality gaps, permissions, and current costs to lock a concrete plan in days rather than months.',
        },
        {
          step: '02',
          title: 'Governed first version in production',
          body: 'We build on the stack you already run (Databricks, Power BI, SQL, web), shipping versioned code, models, and concise documentation.',
        },
        {
          step: '03',
          title: 'Full capability handover',
          body: 'Standards, repositories, and operational playbooks stay with your internal team so you never depend on a black-box vendor.',
        },
      ],
      ctaTitle: 'Have a concrete data or software challenge?',
      ctaBody: 'Share the technical context and we will evaluate whether a scoped engagement makes sense.',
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
        'Reach out regarding Dakra, B2B data architecture and governance services, or privacy and legal inquiries for Datasapiens SpA.',
      form: {
        topicLabel: 'Inquiry topic',
        topics: [
          { value: 'b2b', label: 'B2B Services — Data, MDM, Power BI, or Privacy' },
          { value: 'product', label: 'Products — Dakra or software partnerships' },
          { value: 'privacy', label: 'Privacy, personal data, or legal matters' },
          { value: 'other', label: 'Other commercial inquiry' },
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
