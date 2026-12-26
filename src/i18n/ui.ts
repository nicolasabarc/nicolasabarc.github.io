export type Lang = 'es' | 'en';

export const SITE = {
  brand: 'Datasapiens',
  wordmark: 'DATASAPIENS',
  legalName: 'Datasapiens SpA',
  founder: 'Nicolás Abarca',
  url: import.meta.env.SITE ?? 'https://nicolasabarc.github.io',
  dakraUrl: 'https://dakra.app',
  github: 'https://github.com/nicolasabarc',
  lastLegalUpdateEs: '25 de diciembre de 2026',
  lastLegalUpdateEn: 'December 25, 2026',
} as const;

export const ROUTES: Record<
  Lang,
  {
    home: string;
    solutions: string;
    studio: string;
    privacy: string;
    terms: string;
    contact: string;
  }
> = {
  es: {
    home: '/es/',
    solutions: '/es/soluciones/',
    studio: '/es/estudio/',
    privacy: '/es/privacidad/',
    terms: '/es/terminos/',
    contact: '/es/contacto/',
  },
  en: {
    home: '/en/',
    solutions: '/en/solutions/',
    studio: '/en/studio/',
    privacy: '/en/privacy/',
    terms: '/en/terms/',
    contact: '/en/contact/',
  },
};

export const UI = {
  es: {
    siteTitle: 'Datasapiens — Estudio de soluciones basadas en datos',
    siteDescription:
      'Datasapiens SpA diseña y opera productos digitales y soluciones basadas en datos en salud, finanzas personales y sistemas de decisión, fundado por Nicolás Abarca.',
    nav: {
      solutions: 'Soluciones',
      studio: 'Estudio',
      privacy: 'Privacidad',
      contact: 'Contacto',
    },
    skipToContent: 'Ir al contenido principal',
    switchLangLabel: 'Switch to English',
    switchLangShort: 'EN',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    hero: {
      kicker: 'ESTUDIO DE DATOS Y SOFTWARE · CHILE',
      title: 'Soluciones basadas en datos diseñadas para decidir con claridad.',
      lead:
        'Datasapiens es un estudio independiente fundado por Nicolás Abarca. Transformamos datos dispersos —salud, finanzas personales y flujos de decisión— en software propio, rápido y privado.',
      ctaPrimary: 'Explorar soluciones',
      ctaSecondary: 'Conocer el estudio',
    },
    console: {
      label: 'VERTICALES ACTIVAS',
      tabs: [
        {
          id: 'health',
          label: 'Salud · Dakra',
          badge: 'En producción · dakra.app',
          title: 'Entrenamiento híbrido y analítica biométrica',
          summary:
            'Registro ágil de pesas rusas, calistenia y cardio con mapa muscular semanal determinístico y operación offline-first.',
          metrics: [
            { label: 'Operación', value: 'Offline-first' },
            { label: 'Modelo', value: 'Determinístico' },
            { label: 'Datos', value: 'Local + Export' },
          ],
        },
        {
          id: 'finance',
          label: 'Finanzas',
          badge: 'Laboratorio activo',
          title: 'Control patrimonial y proyecciones financieras',
          summary:
            'Consolidación de ingresos, gastos, inversiones y escenarios futuros en interfaces limpias sin ceder tus datos a terceros.',
          metrics: [
            { label: 'Enfoque', value: 'Flujo + Patrimonio' },
            { label: 'Cálculo', value: 'Reglas claras' },
            { label: 'Privacidad', value: 'Cero venta' },
          ],
        },
        {
          id: 'systems',
          label: 'Sistemas',
          badge: 'Soluciones a medida',
          title: 'Sistemas de decisión y automatización',
          summary:
            'Herramientas livianas, ingesta automatizada y productos digitales construidos sobre datos verificables y estándares web abiertos.',
          metrics: [
            { label: 'Arquitectura', value: 'Web + Edge' },
            { label: 'Dependencias', value: 'Mínimas' },
            { label: 'Propiedad', value: '100 % código' },
          ],
        },
      ],
    },
    bento: {
      kicker: 'PORTAFOLIO Y LABORATORIO',
      title: 'Qué construye Datasapiens',
      viewAll: 'Ver arquitectura y detalle',
      dakra: {
        status: 'En producción',
        title: 'Dakra by Datasapiens',
        body:
          'Aplicación de entrenamiento híbrido y analítica de progresión. Diseñada para registrar en segundos entre series, analizar estímulo semanal por grupo muscular y mantener tus datos siempre bajo tu control.',
        cta: 'Abrir dakra.app',
        previewTitle: 'Estímulo semanal por grupo (muestra)',
        bars: [
          { name: 'Empuje', pct: 82, val: '9 sets' },
          { name: 'Tracción', pct: 90, val: '10 sets' },
          { name: 'Pierna', pct: 74, val: '8 sets' },
          { name: 'Core / Z2', pct: 65, val: '7 sets' },
        ],
        tags: ['PWA', 'Offline-first', 'Mapa muscular'],
      },
      finance: {
        status: 'Laboratorio',
        title: 'Analítica y finanzas personales',
        body:
          'Motores propios para consolidar cuentas, proyectar flujo de caja y visualizar patrimonio con reglas transparentes y resguardo local.',
        previewTitle: 'Proyección de tasa de ahorro (muestra)',
        bars: [
          { lbl: 'Jul', h: 48, accent: false },
          { lbl: 'Ago', h: 58, accent: false },
          { lbl: 'Sep', h: 52, accent: false },
          { lbl: 'Oct', h: 70, accent: false },
          { lbl: 'Nov', h: 78, accent: false },
          { lbl: 'Dic', h: 88, accent: true },
        ],
      },
      systems: {
        status: 'Sistemas y producto',
        title: 'Sistemas de decisión y automatización',
        body:
          'Flujos de ingesta, curación de información y aplicaciones web a medida que reemplazan hojas sueltas y decisiones a ciegas.',
        nodes: ['Fuentes reales', 'Modelo limpio', 'Decisión clara'],
      },
      craft: {
        status: 'Estándar técnico',
        title: 'Cómo construimos cada solución',
        items: [
          {
            label: '01 · Privacidad real',
            text: 'Recolección mínima desde el esquema inicial, operación local cuando corresponde y cero cookies publicitarias.',
          },
          {
            label: '02 · Lógica determinística primero',
            text: 'Reglas explícitas y trazables antes que cajas negras; la IA entra solo donde aporta valor medible.',
          },
          {
            label: '03 · Interfaz instrumental',
            text: 'Velocidad instantánea, contraste WCAG AA/AAA y diseño sobrio pensado para uso diario, no para capturas promocionales.',
          },
        ],
      },
    },
    founderBand: {
      kicker: 'DETRÁS DE DATASAPIENS',
      title: 'Un estudio liderado por quien diseña y escribe el código.',
      body:
        'Soy Nicolás Abarca, fundador de Datasapiens SpA. Construyo software propio y soluciones basadas en datos porque la mayoría de las herramientas cotidianas fallan en dos frentes: esconden cómo calculan sus números o monetizan la privacidad de quien las usa. Datasapiens nace para hacer exactamente lo contrario.',
      ctaPrimary: 'Conocer el estudio',
      ctaSecondary: 'Iniciar conversación',
      facts: [
        { label: 'Fundador', value: 'Nicolás Abarca' },
        { label: 'Base', value: 'Santiago, Chile' },
        { label: 'Foco', value: 'Productos y sistemas de datos' },
      ],
    },
    solutionsPage: {
      kicker: 'SOLUCIONES BASADAS EN DATOS',
      title: 'Tres frentes de trabajo, un mismo estándar de ingeniería',
      lead:
        'Cada producto o proyecto de Datasapiens comparte tres reglas: datos verificables, privacidad desde el diseño y arquitectura simple de mantener.',
      verticals: [
        {
          id: 'dakra',
          badge: 'En producción · Salud y rendimiento',
          title: 'Dakra — Entrenamiento híbrido y analítica de progresión',
          summary:
            'Nuestro producto insignia en producción (dakra.app). Reúne registro de fuerza con pesas rusas, calistenia, circuitos y acondicionamiento cardiovascular en una PWA rápida y offline-first.',
          howBuilt: [
            'Motor determinístico de volumen semanal por grupo muscular y detección de sobrecarga.',
            'Persistencia local instantánea con sincronización opcional y exportación abierta de datos.',
            'Sistema visual de alto contraste (Alabastro / Carbón Mate + Menta técnico) optimizado para uso en movimiento.',
          ],
          ctaLabel: 'Visitar dakra.app',
          ctaHref: 'https://dakra.app',
          external: true,
        },
        {
          id: 'finance',
          badge: 'Laboratorio · Finanzas personales',
          title: 'Analítica financiera y visibilidad patrimonial',
          summary:
            'Sistemas personales de consolidación de transacciones, seguimiento de patrimonio y proyecciones de ahorro diseñados para dar claridad mensual sin exponer información bancaria a redes publicitarias.',
          howBuilt: [
            'Normalización de múltiples fuentes de movimientos y cuentas en un modelo único reproducible.',
            'Escenarios proyectados con fórmulas transparentes y separación clara entre flujo operativo e inversión.',
            'Respaldo automatizado bajo control del usuario y cero dependencias de plataformas cerradas.',
          ],
          ctaLabel: 'Consultar sobre esta vertical',
          ctaHref: '/es/contacto/',
          external: false,
        },
        {
          id: 'systems',
          badge: 'Estudio · Sistemas y software a medida',
          title: 'Sistemas de decisión, automatización y productos de datos',
          summary:
            'Diseñamos herramientas web, dashboards interactivos y pipelines livianos para transformar datos heterogéneos en productos utilizables por personas y equipos.',
          howBuilt: [
            'Arquitecturas web rápidas (estático + Edge Workers) con costo operativo cercano a cero.',
            'Automatización de ingesta y síntesis de información con controles explícitos de calidad.',
            'Entrega completa de código fuente y criterios de operación sin cajas cerradas.',
          ],
          ctaLabel: 'Conversar un proyecto',
          ctaHref: '/es/contacto/',
          external: false,
        },
      ],
    },
    studioPage: {
      kicker: 'ESTUDIO Y FUNDADOR',
      title: 'Por qué existe Datasapiens',
      lead:
        'Datasapiens SpA es un estudio independiente fundado por Nicolás Abarca en Chile para diseñar productos y soluciones donde los datos sirven a las personas y no al revés.',
      sections: [
        {
          title: 'El punto de partida',
          body: 'Durante años vimos el mismo patrón en aplicaciones de salud, finanzas y productividad: interfaces recargadas, métricas opacas y modelos de negocio basados en acumular datos personales sin transparencia. Datasapiens nace como respuesta práctica: construir herramientas limpias, determinísticas y auditablemente privadas.',
        },
        {
          title: 'Marca personal y respaldo de estudio',
          body: 'Detrás de Datasapiens no hay capas comerciales desconectadas de la ejecución. Nicolás Abarca diseña la arquitectura, los modelos de datos y la experiencia de usuario de cada lanzamiento —desde Dakra hasta prototipos privados de finanzas y sistemas de decisión— manteniendo un criterio técnico consistente en todo el portafolio.',
        },
        {
          title: 'Principios no negociables',
          bullets: [
            'Privacidad por diseño: menos datos recolectados significa menos riesgo y más confianza.',
            'Lógica clara y evidencia: cada indicador muestra cómo se calcula y qué límites tiene.',
            'Rendimiento como respeto al usuario: sitios y apps livianas, accesibles y utilizables incluso con mala señal.',
            'Independencia tecnológica: estándares abiertos, código legible y exportación sin candados.',
          ],
        },
      ],
    },
    contactPage: {
      kicker: 'CONTACTO',
      title: 'Conversemos sobre un producto, alianza o proyecto de datos',
      lead:
        'Si quieres comentar algo sobre Dakra, explorar una solución basada en datos o contactarte por temas legales/privacidad de Datasapiens SpA, prepara tu mensaje aquí.',
      form: {
        topicLabel: 'Motivo',
        topics: [
          { value: 'solution', label: 'Proyecto o solución basada en datos' },
          { value: 'dakra', label: 'Dakra — feedback o alianza' },
          { value: 'collab', label: 'Colaboración con el estudio / fundador' },
          { value: 'privacy', label: 'Privacidad o asuntos legales (Datasapiens SpA)' },
        ],
        nameLabel: 'Nombre',
        namePlaceholder: 'Tu nombre',
        orgLabel: 'Organización o proyecto (opcional)',
        orgPlaceholder: 'Empresa, equipo o proyecto',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'nombre@dominio.com',
        messageLabel: 'Contexto',
        messagePlaceholder: 'Cuéntanos qué estás construyendo o qué problema de datos quieres resolver.',
        submitBtn: 'Generar mensaje listo',
        copyBtn: 'Copiar mensaje',
        copiedMsg: 'Mensaje copiado al portapapeles.',
        channelNote:
          'Este sitio opera en estático sin almacenar tus datos en formularios de terceros. Al migrar al dominio propio en Cloudflare Pages se activará el envío directo al buzón corporativo de Datasapiens SpA.',
      },
    },
    privacyPage: {
      kicker: 'DOCUMENTO LEGAL · DATASAPIENS SPA',
      title: 'Política de privacidad',
      summary:
        'Resumen ejecutivo: este sitio de Datasapiens SpA no instala cookies de rastreo ni publicidad, no vende datos personales y mide visitas únicamente de forma agregada sin cookies mediante Cloudflare Web Analytics.',
      updatedLabel: 'Última actualización',
    },
    termsPage: {
      kicker: 'DOCUMENTO LEGAL · DATASAPIENS SPA',
      title: 'Términos de servicio',
      summary:
        'Resumen ejecutivo: este sitio presenta el estudio, portafolio y soluciones de Datasapiens SpA. Cada aplicación en producción (como Dakra en dakra.app) y cada proyecto específico se rigen por sus propios términos.',
      updatedLabel: 'Última actualización',
    },
    footer: {
      legal: 'Datasapiens SpA · Fundado por Nicolás Abarca.',
      solutions: 'Soluciones',
      studio: 'Estudio',
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
    },
  },
  en: {
    siteTitle: 'Datasapiens — Independent data-driven software studio',
    siteDescription:
      'Datasapiens SpA builds independent software products and data-driven solutions across health, personal finance, and decision systems—founded by Nicolás Abarca.',
    nav: {
      solutions: 'Solutions',
      studio: 'Studio',
      privacy: 'Privacy',
      contact: 'Contact',
    },
    skipToContent: 'Skip to main content',
    switchLangLabel: 'Cambiar a Español',
    switchLangShort: 'ES',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    hero: {
      kicker: 'DATA & SOFTWARE STUDIO · CHILE',
      title: 'Data-driven solutions designed for clear decisions.',
      lead:
        'Datasapiens is an independent studio founded by Nicolás Abarca. We turn fragmented data—across health, personal finance, and decision workflows—into fast, private software.',
      ctaPrimary: 'Explore solutions',
      ctaSecondary: 'About the studio',
    },
    console: {
      label: 'ACTIVE VERTICALS',
      tabs: [
        {
          id: 'health',
          label: 'Health · Dakra',
          badge: 'Live · dakra.app',
          title: 'Hybrid training & biometric analytics',
          summary:
            'Fast logging for kettlebells, calisthenics, and conditioning with a deterministic weekly muscle-load map and offline-first storage.',
          metrics: [
            { label: 'Runtime', value: 'Offline-first' },
            { label: 'Engine', value: 'Deterministic' },
            { label: 'Data', value: 'Local + Export' },
          ],
        },
        {
          id: 'finance',
          label: 'Finance',
          badge: 'Active lab',
          title: 'Personal finance & net-worth clarity',
          summary:
            'Consolidating cash flow, accounts, and forward projections into calm interfaces without handing personal financial history to ad networks.',
          metrics: [
            { label: 'Scope', value: 'Cash + Assets' },
            { label: 'Logic', value: 'Explicit rules' },
            { label: 'Privacy', value: 'Zero resale' },
          ],
        },
        {
          id: 'systems',
          label: 'Systems',
          badge: 'Custom builds',
          title: 'Decision systems & automation',
          summary:
            'Lightweight web tools, automated ingestion pipelines, and custom data products built on open standards and verifiable models.',
          metrics: [
            { label: 'Stack', value: 'Web + Edge' },
            { label: 'Overhead', value: 'Minimal' },
            { label: 'Ownership', value: '100 % code' },
          ],
        },
      ],
    },
    bento: {
      kicker: 'PORTFOLIO & LAB',
      title: 'What Datasapiens builds',
      viewAll: 'View architecture & details',
      dakra: {
        status: 'Live',
        title: 'Dakra by Datasapiens',
        body:
          'Hybrid training log and progression analytics app. Built to log sets in seconds between rounds, visualize weekly muscle stimulus, and keep user data private and portable.',
        cta: 'Open dakra.app',
        previewTitle: 'Weekly muscle stimulus (sample)',
        bars: [
          { name: 'Push', pct: 82, val: '9 sets' },
          { name: 'Pull', pct: 90, val: '10 sets' },
          { name: 'Legs', pct: 74, val: '8 sets' },
          { name: 'Core / Z2', pct: 65, val: '7 sets' },
        ],
        tags: ['PWA', 'Offline-first', 'Muscle map'],
      },
      finance: {
        status: 'Lab',
        title: 'Personal finance analytics',
        body:
          'Custom engines to unify accounts, forecast cash flow, and track net worth with transparent formulas and local-first ownership.',
        previewTitle: 'Savings-rate projection (sample)',
        bars: [
          { lbl: 'Jul', h: 48, accent: false },
          { lbl: 'Aug', h: 58, accent: false },
          { lbl: 'Sep', h: 52, accent: false },
          { lbl: 'Oct', h: 70, accent: false },
          { lbl: 'Nov', h: 78, accent: false },
          { lbl: 'Dec', h: 88, accent: true },
        ],
      },
      systems: {
        status: 'Systems & product',
        title: 'Decision systems & automation',
        body:
          'Ingestion workflows, knowledge systems, and tailored web apps that replace fragile spreadsheets and guesswork.',
        nodes: ['Real sources', 'Clean model', 'Clear action'],
      },
      craft: {
        status: 'Engineering bar',
        title: 'How we build every solution',
        items: [
          {
            label: '01 · Real privacy',
            text: 'Minimal collection from the first schema, local-first operation wherever possible, and zero ad-tracking cookies.',
          },
          {
            label: '02 · Deterministic logic first',
            text: 'Explicit, auditable calculations before black boxes; AI is applied only where it brings measurable value.',
          },
          {
            label: '03 · Instrumental UI',
            text: 'Instant load times, WCAG AA/AAA contrast, and restrained interfaces designed for daily use rather than marketing screenshots.',
          },
        ],
      },
    },
    founderBand: {
      kicker: 'BEHIND DATASAPIENS',
      title: 'A studio led by the person who designs and ships the code.',
      body:
        'I am Nicolás Abarca, founder of Datasapiens SpA. I build independent software and data-driven solutions because too many everyday tools fail in two ways: they obscure how numbers are calculated, or they trade away user privacy. Datasapiens exists to build the opposite.',
      ctaPrimary: 'Read about the studio',
      ctaSecondary: 'Start a conversation',
      facts: [
        { label: 'Founder', value: 'Nicolás Abarca' },
        { label: 'Base', value: 'Santiago, Chile' },
        { label: 'Focus', value: 'Data products & systems' },
      ],
    },
    solutionsPage: {
      kicker: 'DATA-DRIVEN SOLUTIONS',
      title: 'Three focus areas, one engineering standard',
      lead:
        'Every Datasapiens product and engagement shares three rules: verifiable data, Privacy by Design, and maintainable architecture.',
      verticals: [
        {
          id: 'dakra',
          badge: 'Live · Health & performance',
          title: 'Dakra — Hybrid training & progression analytics',
          summary:
            'Our flagship live product (dakra.app). Combines kettlebell strength, calisthenics, circuits, and cardio conditioning inside a fast offline-first PWA.',
          howBuilt: [
            'Deterministic weekly muscle-volume engine and overload visibility.',
            'Instant local persistence with optional sync and open data export.',
            'High-contrast instrumental UI (Alabaster / Matte Carbon + technical Mint) built for real gym sessions.',
          ],
          ctaLabel: 'Visit dakra.app',
          ctaHref: 'https://dakra.app',
          external: true,
        },
        {
          id: 'finance',
          badge: 'Lab · Personal finance',
          title: 'Financial analytics & net-worth clarity',
          summary:
            'Personal transaction consolidation, asset tracking, and savings-rate projections built for monthly clarity without exposing financial history to ad trackers.',
          howBuilt: [
            'Multi-account normalization into a single repeatable data model.',
            'Transparent projection formulas separating operating cash flow from long-term assets.',
            'User-controlled backups with zero lock-in to closed platforms.',
          ],
          ctaLabel: 'Inquire about this vertical',
          ctaHref: '/en/contact/',
          external: false,
        },
        {
          id: 'systems',
          badge: 'Studio · Custom systems & products',
          title: 'Decision systems, automation & custom data products',
          summary:
            'We design web utilities, interactive dashboards, and lightweight pipelines that turn messy data into dependable tools for individuals and teams.',
          howBuilt: [
            'Fast static + Edge Worker web architectures with near-zero operational overhead.',
            'Automated ingestion and synthesis workflows with explicit quality checks.',
            'Complete source code handover with zero black-box vendor lock-in.',
          ],
          ctaLabel: 'Discuss a project',
          ctaHref: '/en/contact/',
          external: false,
        },
      ],
    },
    studioPage: {
      kicker: 'STUDIO & FOUNDER',
      title: 'Why Datasapiens exists',
      lead:
        'Datasapiens SpA is an independent studio founded by Nicolás Abarca in Chile to build products and systems where data serves the user, not the other way around.',
      sections: [
        {
          title: 'The starting point',
          body: 'Across health, personal finance, and productivity software, the same flaws keep repeating: cluttered interfaces, opaque metrics, and business models built on harvesting user profiles. Datasapiens is a practical alternative—clean, deterministic, and verifiably private tools.',
        },
        {
          title: 'Founder-led execution',
          body: 'There are no sales layers separated from engineering here. Nicolás Abarca designs the data models, architecture, and user interface behind every release—from Dakra to personal finance engines and custom decision systems—keeping one consistent craft bar across the portfolio.',
        },
        {
          title: 'Non-negotiable standards',
          bullets: [
            'Privacy by Design: collecting less data means lower risk and higher trust.',
            'Clear logic & evidence: every metric explains how it is computed and where its limits are.',
            'Performance as respect: fast, accessible web apps that stay usable even on weak connections.',
            'Technical independence: open formats, readable code, and lock-in-free exports.',
          ],
        },
      ],
    },
    contactPage: {
      kicker: 'CONTACT',
      title: 'Talk about a product, partnership, or data project',
      lead:
        'Whether you want to share feedback on Dakra, explore a data-driven build, or reach Datasapiens SpA on privacy or legal matters, prepare your inquiry below.',
      form: {
        topicLabel: 'Topic',
        topics: [
          { value: 'solution', label: 'Data-driven project or custom solution' },
          { value: 'dakra', label: 'Dakra — product feedback or partnership' },
          { value: 'collab', label: 'Studio / founder collaboration' },
          { value: 'privacy', label: 'Privacy or legal matters (Datasapiens SpA)' },
        ],
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        orgLabel: 'Organization or project (optional)',
        orgPlaceholder: 'Company, team, or project',
        emailLabel: 'Email address',
        emailPlaceholder: 'name@domain.com',
        messageLabel: 'Context',
        messagePlaceholder: 'Tell us what you are building or what data problem you want to solve.',
        submitBtn: 'Prepare message',
        copyBtn: 'Copy message',
        copiedMsg: 'Message copied to clipboard.',
        channelNote:
          'This site runs statically without sending your inputs to third-party trackers. Direct corporate inbox delivery via Cloudflare Workers + Turnstile will activate upon moving to the custom Datasapiens domain.',
      },
    },
    privacyPage: {
      kicker: 'LEGAL DOCUMENT · DATASAPIENS SPA',
      title: 'Privacy policy',
      summary:
        'Executive summary: this Datasapiens SpA website sets zero advertising or tracking cookies, never sells personal data, and measures aggregate traffic exclusively via cookie-free Cloudflare Web Analytics.',
      updatedLabel: 'Last updated',
    },
    termsPage: {
      kicker: 'LEGAL DOCUMENT · DATASAPIENS SPA',
      title: 'Terms of service',
      summary:
        'Executive summary: this website presents the studio, portfolio, and solutions of Datasapiens SpA. Individual products (such as Dakra at dakra.app) and specific engagements are governed by their dedicated terms.',
      updatedLabel: 'Last updated',
    },
    footer: {
      legal: 'Datasapiens SpA · Founded by Nicolás Abarca.',
      solutions: 'Solutions',
      studio: 'Studio',
      privacy: 'Privacy',
      terms: 'Terms',
      contact: 'Contact',
    },
  },
} as const;
