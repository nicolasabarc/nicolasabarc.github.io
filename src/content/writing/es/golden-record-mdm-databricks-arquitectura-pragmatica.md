---
title: "Construir un Golden Record de activos en Databricks sin comprar una suite MDM"
description: "Arquitectura Medallion, tabla de equivalencias en SQL y trade-offs reales al conciliar 5–6 sistemas con decenas de miles de activos."
lang: "es"
translationKey: "golden-record-mdm-databricks"
pubDate: 2026-12-23
category: "mdm"
kind: "essay"
featured: true
readingMinutes: 6
---

Cuando un activo físico aparece registrado en cinco o seis sistemas distintos (ERP de mantenimiento, inventario regulatorio, GIS, planillas de operación y descargas del coordinador sectorial), casi nunca existe una llave común entre ellos. En empresas con decenas de miles de activos, eso termina sosteniéndose con más de cincuenta planillas manuales que alguien cruza a mano cada mes.

Frente a ese escenario suele aparecer la opción de contratar una suite MDM comercial. El costo de licencia e implementación suele estar más de un orden de magnitud por encima de construir una primera versión sobre la plataforma de datos que la compañía ya paga.

Lo que sigue es el patrón que usamos para sacar una Fase 1 en ~3 meses sobre Databricks (arquitectura Bronze, Silver y Gold) y dejar abierta la puerta a escalar después.

## 1. Modelo canónico antes que integraciones

Antes de escribir los ~10 flujos de integración, definimos una jerarquía común mínima (`Site -> Unit -> Equipment`) alineada con el estándar corporativo del grupo. Gastar tiempo en acordar esa jerarquía al principio evita rehacer todos los cruces cuando el proyecto se extiende a otras unidades o países.

Cada sistema fuente se ingesta en **Bronze** tal como viene, conservando su identificador original y la fecha de carga (`_ingested_at`). Nunca corregimos nombres en Bronze.

## 2. La tabla de equivalencias (`crosswalk`) en Silver

El corazón de un MDM pragmático es una tabla de equivalencias auditable que separa tres cosas: el cruce determinístico, las sugerencias probabilísticas (incluyendo apoyo de IA) y la validación humana.

```sql
CREATE TABLE silver.asset_crosswalk (
  golden_asset_id   STRING NOT NULL,
  source_system     STRING NOT NULL,   -- 'erp', 'gis', 'regulatory', 'sheet'
  source_asset_id   STRING NOT NULL,
  hierarchy_level   STRING NOT NULL,   -- 'site' | 'unit' | 'equipment'
  match_method      STRING NOT NULL,   -- 'deterministic' | 'ai_suggested' | 'manual'
  confidence_score  DECIMAL(4,3),
  review_status     STRING NOT NULL,   -- 'approved' | 'pending_review' | 'rejected'
  reviewed_by       STRING,
  reviewed_at       TIMESTAMP
) USING DELTA;
```

En la primera corrida, las reglas determinísticas suelen cruzar cerca del 48 % de los registros. Es normal. Lo importante después de esa primera corrida es el feedback del dueño de datos sobre los casos en `pending_review`. Con ese feedback ajustas las reglas y la segunda corrida sube rápido.

Usar IA para proponer candidatos sobre nombres inconsistentes ahorra semanas de revisión manual, pero ninguna fila pasa a **Gold** sin estado `approved`.

## 3. Qué se publica en Gold

La capa **Gold** expone una tabla maestra única (`gold.dim_asset`) con:

- Identificador canónico estable (`golden_asset_id`).
- Jerarquía validada (`site_id`, `unit_id`, `equipment_id`).
- Reglas de precedencia por atributo (qué sistema manda para ubicación, cuál manda para estado operativo y cuál manda para código regulatorio).

Desde esa tabla única consumen Power BI, GIS, aplicaciones internas y reportes ejecutivos.

## 4. Trade-off real: MVP en Databricks vs. suite MDM comercial

| Dimensión | MVP sobre plataforma existente | Suite MDM comercial |
|---|---|---|
| Horizonte Fase 1 | ~3 meses (8 entregables acotados) | 9–18 meses de implementación |
| Costo relativo | 1x (cómputo y equipo existente) | >10x (licencias + integrador) |
| Interfaz de stewardship | Liviana (Power App / planilla controlada) | Flujos nativos multi-aprobador |
| Escritura en tiempo real al ERP | No incluida en Fase 1 | Soportada vía conectores |

## El límite honesto

Este enfoque no incluye escritura bidireccional en tiempo real hacia el ERP ni un portal complejo de resolución de conflictos multi-país. Si la compañía llega a necesitar eso a escala regional, el modelo común y la tabla de equivalencias ya validados se migran sin partir de cero.

Por ahora resuelve el cuello de botella real y elimina decenas de planillas manuales. La idea es validar las reglas de negocio en producción antes de comprar software más caro.
