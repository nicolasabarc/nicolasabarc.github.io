export type Lang = 'es' | 'en';

export const SITE = {
  author: 'Nicolás Abarca',
  url: 'https://nicolasabarc.github.io',
  linkedin: 'https://www.linkedin.com/in/nicolasabarca/',
  github: 'https://github.com/nicolasabarc',
} as const;

export const ROUTES: Record<Lang, { home: string; writing: string; guides: string; tools: string; about: string; rss: string }> = {
  es: {
    home: '/es/',
    writing: '/es/escritos/',
    guides: '/es/guias/',
    tools: '/es/herramientas/',
    about: '/es/sobre-mi/',
    rss: '/es/rss.xml',
  },
  en: {
    home: '/en/',
    writing: '/en/writing/',
    guides: '/en/guides/',
    tools: '/en/tools/',
    about: '/en/about/',
    rss: '/en/rss.xml',
  },
};

export const CATEGORIES: Record<Lang, Record<'mdm' | 'ai-governance' | 'privacy' | 'architecture', string>> = {
  es: {
    mdm: 'Datos Maestros (MDM)',
    'ai-governance': 'Gobierno para IA',
    privacy: 'Privacidad por Diseño',
    architecture: 'Arquitectura de Datos',
  },
  en: {
    mdm: 'Master Data (MDM)',
    'ai-governance': 'AI Governance',
    privacy: 'Privacy by Design',
    architecture: 'Data Architecture',
  },
};

export const UI = {
  es: {
    siteTitle: 'Nicolás Abarca — Datos, MDM y Gobierno para IA',
    siteDescription:
      'Notas técnicas, casos anonimizados y hojas de trabajo sobre datos maestros (MDM), modelos semánticos, gobierno para IA y Privacidad por Diseño.',
    nav: {
      writing: 'Escritos',
      guides: 'Guías',
      tools: 'Herramientas',
      about: 'Sobre mí',
    },
    skipToContent: 'Ir al contenido principal',
    switchLangLabel: 'Switch to English',
    switchLangShort: 'EN',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    hero: {
      kicker: 'NOTAS DE TRABAJO',
      title: 'Datos maestros, modelos semánticos y privacidad en producción.',
      lead:
        'Documento patrones, trade-offs y decisiones técnicas que aparecen al ordenar datos corporativos: conciliación entre sistemas, gobierno de Power BI y Databricks, y Privacidad por Diseño. Todos los casos están anonimizados.',
      ctaPrimary: 'Leer escritos',
      ctaSecondary: 'Ver herramientas',
    },
    latest: {
      kicker: 'ESCRITOS Y GUÍAS',
      title: 'Publicaciones recientes',
      viewAll: 'Ver archivo completo',
      empty: 'Sin publicaciones todavía.',
      minRead: 'min de lectura',
    },
    homeTools: {
      kicker: 'HOJAS DE TRABAJO',
      title: 'Herramientas de diagnóstico',
      viewAll: 'Ver herramientas',
    },
    writingPage: {
      kicker: 'ARCHIVO',
      title: 'Escritos',
      lead: 'Casos anonimizados y notas técnicas sobre MDM, arquitectura de datos, gobierno de BI y agentes de IA.',
    },
    guidesPage: {
      kicker: 'REFERENCIA',
      title: 'Guías técnicas',
      lead: 'Referencias prácticas mantenidas en el tiempo con esquemas, SQL y checklists operativos.',
      empty: 'Sin guías publicadas todavía.',
    },
    toolsPage: {
      kicker: 'HOJAS DE TRABAJO',
      title: 'Herramientas',
      lead: 'Checklists y diagnósticos que corren localmente en tu navegador, con exportación directa a Markdown.',
    },
    aboutPage: {
      kicker: 'PERFIL',
      title: 'Sobre mí',
      lead:
        'Trabajo diseñando arquitectura de datos, programas de Master Data Management (MDM), gobierno de plataformas analíticas y controles técnicos de privacidad en Chile y Latinoamérica.',
      focusTitle: 'Qué hago en el día a día',
      focusItems: [
        'Programas de datos maestros y construcción de golden records en Databricks (arquitectura Medallion y Unity Catalog).',
        'Gobierno de Power BI a escala: modelos semánticos compartidos, seguridad por fila (RLS) multi-país y migraciones con TMDL.',
        'Privacidad por Diseño en pipelines analíticos: minimización de columnas, catalogación técnica (RAT) y control de acceso con SSO.',
        'Bajar pedidos difusos de negocio a planes por fases que entreguen una primera versión útil antes de escalar.',
      ],
      principlesTitle: 'Cómo están escritas estas notas',
      principlesBody:
        'Cada nota sale de trabajo operativo real, anonimizado mediante rangos y patrones para proteger sistemas y organizaciones. Prefiero mostrar el esquema, el límite real y lo que costó ajustar, antes que vender recetas perfectas.',
      contactTitle: 'Contacto',
      contactBody:
        'Si quieres discutir un enfoque técnico, señalar un error o seguir nuevas notas, puedes escribirme por LinkedIn, revisar GitHub o usar el feed RSS.',
    },
    article: {
      published: 'Publicado',
      updated: 'Actualizado',
      backToWriting: 'Volver a escritos',
      readInOtherLang: 'Read in English',
    },
    footer: {
      note: 'Sitio estático. Sin cookies de seguimiento.',
      rss: 'RSS (ES)',
    },
  },
  en: {
    siteTitle: 'Nicolás Abarca — Data, MDM & AI Governance',
    siteDescription:
      'Field notes, anonymized case studies, and working checklists on Master Data Management (MDM), semantic models, AI governance, and Privacy by Design.',
    nav: {
      writing: 'Writing',
      guides: 'Guides',
      tools: 'Tools',
      about: 'About',
    },
    skipToContent: 'Skip to main content',
    switchLangLabel: 'Cambiar a Español',
    switchLangShort: 'ES',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    hero: {
      kicker: 'FIELD NOTES',
      title: 'Master data, semantic models, and privacy in production.',
      lead:
        'I document patterns, trade-offs, and engineering decisions from real enterprise data work: cross-system reconciliation, Power BI and Databricks governance, and Privacy by Design. All examples are anonymized.',
      ctaPrimary: 'Read writing',
      ctaSecondary: 'Open tools',
    },
    latest: {
      kicker: 'WRITING & GUIDES',
      title: 'Recent notes',
      viewAll: 'View full archive',
      empty: 'No publications yet.',
      minRead: 'min read',
    },
    homeTools: {
      kicker: 'WORKSHEETS',
      title: 'Diagnostic tools',
      viewAll: 'View tools',
    },
    writingPage: {
      kicker: 'ARCHIVE',
      title: 'Writing',
      lead: 'Anonymized case studies and technical notes on MDM, data architecture, BI governance, and AI agents.',
    },
    guidesPage: {
      kicker: 'REFERENCE',
      title: 'Technical guides',
      lead: 'Living technical references with schemas, SQL snippets, and operational checklists.',
      empty: 'No guides published yet.',
    },
    toolsPage: {
      kicker: 'WORKSHEETS',
      title: 'Tools',
      lead: 'Interactive checklists and diagnostics that run locally in your browser with Markdown export.',
    },
    aboutPage: {
      kicker: 'PROFILE',
      title: 'About',
      lead:
        'I work on enterprise data architecture, Master Data Management (MDM) programs, analytics governance, and technical privacy controls across Chile and Latin America.',
      focusTitle: 'Day-to-day work',
      focusItems: [
        'Master data programs and golden record pipelines in Databricks (Medallion architecture and Unity Catalog).',
        'Power BI governance at scale: shared semantic models, multi-country Row-Level Security (RLS), and TMDL workflows.',
        'Privacy by Design in analytics pipelines: column minimization, technical processing catalogs, and SSO access controls.',
        'Turning ambiguous business requests into phased plans that ship a useful first version before scaling.',
      ],
      principlesTitle: 'How these notes are written',
      principlesBody:
        'Every note comes from hands-on operational work, anonymized through ranges and structural patterns. I would rather show the actual schema, what broke on run one, and the real trade-off than write polished theory.',
      contactTitle: 'Contact',
      contactBody:
        'If you want to compare notes on a technical problem, flag an error, or follow updates, you can reach me on LinkedIn, check GitHub, or subscribe via RSS.',
    },
    article: {
      published: 'Published',
      updated: 'Updated',
      backToWriting: 'Back to writing',
      readInOtherLang: 'Leer en Español',
    },
    footer: {
      note: 'Static site. Zero tracking cookies.',
      rss: 'RSS (EN)',
    },
  },
} as const;

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-CL' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
