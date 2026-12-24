---
title: "De planillas dispersas a un Golden Record en Databricks: arquitectura pragmática de MDM"
description: "Cómo construir una primera versión gobernada de datos maestros integrando múltiples sistemas sobre la plataforma existente, sin gastar un orden de magnitud más en software."
lang: "es"
translationKey: "golden-record-mdm-databricks"
pubDate: 2026-12-23
category: "mdm"
kind: "essay"
featured: true
readingMinutes: 5
---

Cuando una empresa gestiona decenas de miles de activos físicos repartidos entre el ERP de mantenimiento, inventarios regulatorios, sistemas GIS y más de cincuenta planillas de control, el problema rara vez es falta de datos. Es falta de una versión oficial.

Cada sistema nombra e identifica el mismo activo de forma distinta. El resultado es predecible: horas de conciliación manual cada mes y discusiones recurrentes sobre qué reporte dice la verdad.

## El dilema clásico: comprar plataforma MDM o construir un MVP

Frente a este escenario suele aparecer una presión inmediata por contratar una herramienta comercial dedicada de Master Data Management.

En la práctica, antes de comprometer un presupuesto más de un orden de magnitud superior y un calendario largo de implementación, conviene evaluar una alternativa pragmática: construir un **MVP de datos maestros sobre la plataforma de datos que la compañía ya opera**.

## Arquitectura Bronze, Silver y Gold para datos maestros

Un diseño limpio para un primer dominio crítico (por ejemplo, activos) se sostiene sobre cuatro decisiones técnicas:

1. **Ingesta desacoplada (Bronze):** integrar las 5–6 fuentes reales (~10 flujos entre ERP, GIS, planillas estructuradas y fuentes públicas regulatorias) preservando el dato crudo y su trazabilidad de fecha.
2. **Modelo canónico alineado (Silver):** normalizar las entidades hacia una jerarquía estándar y escalable (como `Site → Unit → Equipment`) pensada para crecer a otras unidades o países sin rehacer el diseño.
3. **Conciliación asistida con validación humana:** usar reglas determinísticas para los cruces claros y apoyo de IA solo para proponer coincidencias probables entre registros ambiguos, dejando siempre la aprobación final en manos del dueño de datos del negocio.
4. **Golden Record consumible (Gold):** publicar una tabla maestra gobernada y versionada que alimenta aguas abajo a Power BI, GIS, aplicaciones internas y reportes ejecutivos desde un único punto.

## Qué se gana al iterar desde la realidad

Esta aproximación tiene un límite honesto: no reemplaza todas las capacidades avanzadas de flujos de trabajo de un MDM corporativo regional. Pero resuelve el 80 % del problema operativo en un horizonte de meses, elimina decenas de planillas manuales y deja al negocio hablando el mismo idioma.

Por ahora entrega valor medible a una fracción del costo; la idea es que, si mañana la organización escala a una solución regional, el modelo común y las reglas de gobierno ya estén validados en producción.
