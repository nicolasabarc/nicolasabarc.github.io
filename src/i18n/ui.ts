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
      'Notas técnicas, casos anonimizados y guías prácticas sobre arquitectura de datos, Master Data Management (MDM), gobierno para IA y Privacidad por Diseño.',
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
      kicker: 'ARQUITECTURA DE DATOS · MDM · GOBIERNO PARA IA',
      title: 'Criterio práctico para ordenar datos maestros y gobernar IA en producción.',
      lead:
        'Escribo guías técnicas y casos anonimizados desde la operación real: arquitectura Medallion, modelos semánticos, calidad de datos y Privacidad por Diseño.',
      ctaPrimary: 'Leer escritos',
      ctaSecondary: 'Sobre mi trabajo',
    },
    pillars: {
      kicker: 'TEMAS PRINCIPALES',
      title: 'Cuatro frentes donde los proyectos de datos se sostienen o se rompen',
      items: [
        {
          tag: 'MDM',
          title: 'Datos maestros y Golden Record',
          body: 'Cómo conciliar fuentes dispersas y construir una versión oficial auditable sin sobredimensionar software.',
        },
        {
          tag: 'GOBIERNO IA',
          title: 'Contexto y reglas antes que modelos',
          body: 'Definiciones semánticas, propiedad del dato y política como código para que la IA no amplifique errores.',
        },
        {
          tag: 'PRIVACIDAD',
          title: 'Privacidad por Diseño',
          body: 'Minimización de atributos, trazabilidad y control de acceso técnico alineados con estándares regulatorios.',
        },
      ],
    },
    latest: {
      kicker: 'PUBLICACIONES',
      title: 'Escritos recientes',
      viewAll: 'Ver todos los escritos',
      empty: 'Las primeras piezas pilares están en preparación.',
      minRead: 'min de lectura',
    },
    writingPage: {
      kicker: 'ARCHIVO EDITORIAL',
      title: 'Escritos técnicos',
      lead: 'Ensayos profundos y casos anonimizados sobre decisiones reales de arquitectura, gobierno y datos maestros.',
    },
    guidesPage: {
      kicker: 'GUÍAS EVERGREEN',
      title: 'Guías y referencias prácticas',
      lead: 'Documentos de referencia mantenidos en el tiempo sobre arquitectura de datos, MDM y Privacidad por Diseño.',
      empty: 'Las primeras guías prácticas se publicarán en la siguiente iteración editorial.',
    },
    toolsPage: {
      kicker: 'UTILIDADES CLIENT-SIDE · CERO RASTREO',
      title: 'Herramientas técnicas',
      lead: 'Diagnósticos y checklists interactivos ejecutados 100 % en tu navegador, con exportación directa a Markdown.',
    },
    aboutPage: {
      kicker: 'PERFIL TÉCNICO',
      title: 'Sobre mí',
      lead:
        'Trabajo en arquitectura de datos, programas corporativos de Master Data Management (MDM), gobierno de plataformas analíticas y Privacidad por Diseño en Chile y Latinoamérica.',
      focusTitle: 'En qué me enfoco',
      focusItems: [
        'Diseño de arquitecturas Medallion (Bronze, Silver, Gold) y golden records en entornos empresariales.',
        'Gobierno de modelos semánticos, seguridad por fila (RLS), estándares TMDL y adopción sostenible de BI.',
        'Implementación técnica de Privacidad por Diseño: minimización de datos, catalogación y controles de acceso.',
        'Traducción entre decisiones ejecutivas de costo/riesgo y ejecución técnica iterativa.',
      ],
      principlesTitle: 'Cómo escribo aquí',
      principlesBody:
        'Cada artículo parte de problemas operativos reales, anonimizados mediante rangos y patrones. Sin promesas vacías, sin teoría desconectada y con una premisa clara: avanzar primero con una versión útil y gobernada antes que esperar una perfección que nunca llega.',
      contactTitle: 'Contacto y suscripción',
      contactBody:
        'Si quieres conversar sobre un tema técnico, señalar un error o seguir nuevas publicaciones, puedes encontrarme en LinkedIn, revisar código en GitHub o suscribirte vía RSS.',
    },
    article: {
      published: 'Publicado',
      updated: 'Actualizado',
      backToWriting: 'Volver a escritos',
      readInOtherLang: 'Read in English',
    },
    footer: {
      note: 'Construido en estático con enfoque de Privacidad por Diseño. Sin cookies de rastreo.',
      rss: 'RSS (ES)',
    },
  },
  en: {
    siteTitle: 'Nicolás Abarca — Data, MDM & AI Governance',
    siteDescription:
      'Technical essays, anonymized case studies, and practical guides on data architecture, Master Data Management (MDM), AI governance, and Privacy by Design.',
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
      kicker: 'DATA ARCHITECTURE · MDM · AI GOVERNANCE',
      title: 'Pragmatic engineering for master data and production AI governance.',
      lead:
        'I write technical guides and anonymized field notes from real operations: Medallion architectures, semantic models, data quality, and Privacy by Design.',
      ctaPrimary: 'Read essays',
      ctaSecondary: 'About my work',
    },
    pillars: {
      kicker: 'CORE THEMES',
      title: 'Four foundations where data initiatives either scale or stall',
      items: [
        {
          tag: 'MDM',
          title: 'Master data & Golden Records',
          body: 'Reconciling fragmented systems into an auditable source of truth without over-buying enterprise tools.',
        },
        {
          tag: 'AI GOVERNANCE',
          title: 'Context and rules before models',
          body: 'Semantic definitions, data ownership, and policy-as-code so AI systems do not amplify bad data.',
        },
        {
          tag: 'PRIVACY',
          title: 'Privacy by Design',
          body: 'Attribute minimization, lineage, and technical access controls aligned with modern data protection laws.',
        },
      ],
    },
    latest: {
      kicker: 'PUBLICATIONS',
      title: 'Recent writing',
      viewAll: 'View all writing',
      empty: 'The first pillar pieces are currently in preparation.',
      minRead: 'min read',
    },
    writingPage: {
      kicker: 'EDITORIAL ARCHIVE',
      title: 'Technical writing',
      lead: 'In-depth essays and anonymized case studies on real-world data architecture, governance, and MDM trade-offs.',
    },
    guidesPage: {
      kicker: 'EVERGREEN GUIDES',
      title: 'Practical guides & references',
      lead: 'Living reference documents on data architecture, master data management, and Privacy by Design.',
      empty: 'The first evergreen guides will be published in the next editorial iteration.',
    },
    toolsPage: {
      kicker: 'CLIENT-SIDE UTILITIES · ZERO TRACKING',
      title: 'Technical tools',
      lead: 'Interactive diagnostics and checklists running 100 % locally in your browser, with one-click Markdown export.',
    },
    aboutPage: {
      kicker: 'TECHNICAL PROFILE',
      title: 'About',
      lead:
        'I work on enterprise data architecture, Master Data Management (MDM) programs, analytics platform governance, and Privacy by Design across Chile and Latin America.',
      focusTitle: 'Areas of focus',
      focusItems: [
        'Medallion architectures (Bronze, Silver, Gold) and golden record pipelines in enterprise environments.',
        'Semantic model governance, multi-country Row-Level Security (RLS), TMDL standards, and scalable BI adoption.',
        'Technical Privacy by Design: data minimization, cataloging, and fine-grained access control.',
        'Bridging executive cost/risk decisions with iterative technical delivery.',
      ],
      principlesTitle: 'Editorial approach',
      principlesBody:
        'Every piece comes from real operational work, strictly anonymized using ranges and structural patterns. No hype, no empty slogans—focused on shipping a useful, governed first version rather than chasing theoretical perfection.',
      contactTitle: 'Contact & follow',
      contactBody:
        'If you want to discuss a technical topic, point out an edge case, or follow new essays, you can connect on LinkedIn, browse GitHub, or subscribe via RSS.',
    },
    article: {
      published: 'Published',
      updated: 'Updated',
      backToWriting: 'Back to writing',
      readInOtherLang: 'Leer en Español',
    },
    footer: {
      note: 'Statically generated with Privacy by Design. Zero tracking cookies.',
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
