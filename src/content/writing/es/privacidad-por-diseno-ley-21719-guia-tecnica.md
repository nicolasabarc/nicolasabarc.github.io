---
title: "Privacidad por Diseño ante la Ley 21.719: guía técnica de ingeniería de datos"
description: "Cómo aplicar minimización de columnas, trazabilidad de tratamiento y control de acceso en plataformas analíticas antes del 15 de octubre de 2027."
lang: "es"
translationKey: "privacy-by-design-law-21719"
pubDate: 2026-12-24
category: "privacy"
kind: "guide"
featured: true
readingMinutes: 6
---

> **Alcance:** esta guía es estrictamente técnica y operativa (ingeniería y gobierno de datos). No constituye asesoría legal. La Ley 21.719 de protección de datos personales en Chile fue postergada mediante la Ley 21.855 (publicada el 23 de noviembre de 2026) y entra en vigencia el **15 de octubre de 2027**.

La mayoría de los problemas de cumplimiento en analítica no nacen en los contratos, sino en pipelines que copian tablas completas *"por si acaso"* se necesitan después.

Cuando se acerca una auditoría o una nueva exigencia regulatoria, intentar limpiar decenas de reportes y datasets ya publicados cuesta varias veces más que aplicar **Privacidad por Diseño** desde la ingesta.

## 1. Minimización de atributos en la capa de ingesta

Un patrón frecuente en datasets corporativos (por ejemplo, de personas o clientes) es arrastrar más de cien columnas desde el sistema transaccional hacia la capa analítica, cuando los indicadores de negocio solo necesitan una fracción mínima.

Regla práctica de ingeniería:

- **Ingesta por lista blanca (*allowlist*), no por exclusión:** declarar explícitamente qué columnas entran a la capa Silver y Gold en vez de hacer `SELECT *`.
- **Separación de identificadores directos:** aislar RUT, correo, teléfono o dirección en tablas restringidas; entregar llaves subrogadas (*surrogate keys*) a los modelos semánticos de consumo general.
- **Revisión de columnas de texto libre:** los campos de comentarios u observaciones suelen acumular datos sensibles sin estructura y requieren evaluación explícita antes de habilitarlos para BI o IA.

## 2. Registro técnico de tratamiento (RAT) vivo

Un Registro de Actividades de Tratamiento (RAT) mantenido en una planilla estática queda obsoleto al primer cambio de esquema. Para que sea sostenible:

| Dimensión técnica | Qué documentar en el catálogo |
|---|---|
| **Origen y finalidad** | Sistema fuente, tabla exacta y propósito analítico específico |
| **Clasificación de columnas** | Etiquetas de datos personales, sensibles o identificadores |
| **Base de retención** | Ventana temporal de almacenamiento y regla de purga o anonimización |
| **Consumidores aguas abajo** | Modelos semánticos, reportes, APIs o agentes que leen la tabla |

Mantener estos metadatos junto al catálogo de datos (por ejemplo, Unity Catalog o equivalente) permite responder auditorías desde la plataforma en vez de perseguir correos.

## 3. Control de acceso por principio de mínimo privilegio

El acceso a datos personales en entornos analíticos conviene estructurarlo en tres capas complementarias:

1. **Autenticación federada (SSO):** sin cuentas locales compartidas ni credenciales incrustadas en scripts.
2. **Permisos por grupo y dominio:** acceso concedido a roles funcionales, nunca a personas individuales de forma permanente.
3. **Seguridad a nivel de fila y columna (RLS / CLS):** en modelos compartidos entre países o unidades de negocio, restringir visibilidad dentro de un único modelo gobernado en lugar de duplicar copias descontroladas del mismo dataset.

## 4. Checklist técnico mínimo antes de octubre de 2027

- [ ] Inventario de datasets analíticos que contienen datos personales o identificables.
- [ ] Eliminación de columnas innecesarias en las capas Silver y Gold (minimización efectiva).
- [ ] Etiquetado de confidencialidad y dueños técnicos asignados por dominio.
- [ ] Control de acceso con SSO, grupos funcionales y trazabilidad de consultas (logs de auditoría).
- [ ] Procedimiento probado para responder solicitudes de acceso, rectificación o supresión sin romper la integridad referencial histórica.

Por ahora, el mejor punto de partida no es reescribir toda la plataforma, sino tomar el dataset con mayor exposición de datos personales, aplicar minimización y control de acceso, y convertir ese estándar en plantilla para el resto.
