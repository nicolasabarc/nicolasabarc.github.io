---
title: "Privacidad por Diseño ante la Ley 21.719: patrones técnicos en SQL y catálogo"
description: "Minimización por lista blanca (descartando >100 columnas innecesarias), etiquetas en Unity Catalog, RAT vivo y manejo de supresión sin romper agregados históricos."
lang: "es"
translationKey: "privacy-by-design-law-21719"
pubDate: 2026-12-24
category: "privacy"
kind: "guide"
featured: true
readingMinutes: 7
---

> **Alcance:** guía estrictamente técnica de ingeniería y gobierno de datos (no es asesoría legal). En Chile, la Ley 21.719 fue postergada por la Ley 21.855 (23 de noviembre de 2026) y entra en vigencia el **15 de octubre de 2027**.

En proyectos analíticos el problema más común con datos personales ocurre en el primer paso del pipeline: alguien copia una tabla completa de RR.HH. o clientes con `SELECT *` hacia la capa Silver *"por si después piden otro campo"*. En un caso real de analítica de personas, al revisar el uso efectivo de los reportes descartamos **más de 100 columnas** que nadie usaba y que exponían atributos personales innecesarios.

Limpiar decenas de modelos semánticos ya publicados toma mucho más tiempo que aplicar controles simples desde la ingesta.

## 1. Minimización por lista blanca (*allowlist*) y llaves subrogadas

En vez de copiar toda la tabla y ocultar columnas en el reporte, declaramos exactamente qué columnas cruzan de Bronze a Silver y reemplazamos identificadores directos (RUT, correo, teléfono) por una llave subrogada.

```sql
-- Silver: solo columnas necesarias para indicadores de dotación y rotación
CREATE OR REPLACE TABLE silver.hr_headcount_min AS
SELECT
  sha2(concat(employee_national_id, '${secret_salt}'), 256) AS employee_sk,
  business_unit_code,
  country_code,
  job_family,
  contract_type,
  hire_month,
  termination_month
FROM bronze.hr_employees_raw;

-- Etiquetado técnico directo en Unity Catalog
ALTER TABLE silver.hr_headcount_min
SET TAGS (
  'data_domain' = 'people',
  'contains_direct_pii' = 'false',
  'retention_months' = '60'
);
```

Los identificadores directos quedan aislados en una tabla restringida (`restricted.hr_identity_map`) a la que solo acceden procesos autorizados, nunca los reportes de consumo general.

## 2. Campos de texto libre: el punto ciego habitual

Aunque elimines las columnas de RUT y correo, las columnas de observaciones o comentarios suelen traer nombres, licencias médicas o datos de contacto escritos a mano. Si una columna de texto libre no tiene un uso analítico explícito, déjala fuera de Silver y fuera de cualquier índice vectorial de IA.

## 3. Registro técnico de tratamiento (RAT) consultable

Mantener el Registro de Actividades de Tratamiento (RAT) en un Excel suelto falla apenas alguien agrega una tabla nueva. Si guardas los metadatos en el catálogo o en una tabla versionada junto al pipeline, una auditoría se responde con una consulta:

| Campo del RAT técnico | Ejemplo concreto |
|---|---|
| `table_fqn` | `silver.hr_headcount_min` |
| `source_system` | `ERP_HR.employees` |
| `purpose` | Indicadores agregados de dotación y rotación mensual |
| `pii_classification` | Pseudonimizado (sin identificadores directos) |
| `access_group` | `grp_analytics_people_readers` (vía SSO) |
| `retention_rule` | 60 meses; purga programada mensual |
| `data_owner` | Gerencia de Personas (rol, no persona) |

## 4. Cómo manejar solicitudes de supresión sin romper la historia

Una pregunta técnica que suele quedar sin resolver hasta tarde es qué pasa cuando una persona ejerce su derecho de supresión, pero la compañía necesita conservar sus métricas históricas agregadas (por ejemplo, dotación de 2025).

Si desacoplaste la identidad en `restricted.hr_identity_map`:

1. Eliminas o sobreescribes el registro en `restricted.hr_identity_map` (destruyendo el vínculo entre la persona y `employee_sk`).
2. Los agregados históricos en Gold (`dotación por mes y unidad`) siguen cuadrando sin exponer a ningún individuo identificable.

## 5. Control de acceso en tres capas

1. **Autenticación con SSO:** sin cuentas locales compartidas ni claves fijas en notebooks o gateways.
2. **Permisos por grupo funcional:** nunca permisos permanentes a usuarios individuales.
3. **RLS / CLS en un solo modelo:** restringir filas por país o unidad sobre el mismo modelo semántico, en lugar de duplicar archivos `.pbix` sin trazabilidad.

## Por dónde partir sin frenar todo

Toma el dataset con mayor volumen de datos personales que ya esté en producción, haz la lista blanca de columnas, etiqueta la tabla en el catálogo y documenta su fila en el RAT técnico. Una vez probado ese flujo en un dominio, repetirlo en el resto toma una fracción del tiempo.

También puedes usar el [checklist técnico de 12 controles](/es/herramientas/checklist-ley-21719/) para evaluar tu plataforma y exportar un resumen en Markdown.
