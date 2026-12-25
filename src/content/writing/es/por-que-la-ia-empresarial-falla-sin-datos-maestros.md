---
title: "Agentes de IA sobre datos corporativos: política como código y datos maestros"
description: "Por qué gobernar agentes con comités mensuales y PDFs falla a velocidad de máquina, y qué contrato técnico mínimo exige exponer datos a un modelo."
lang: "es"
translationKey: "ai-without-master-data"
pubDate: 2026-12-24
category: "ai-governance"
kind: "essay"
featured: true
readingMinutes: 5
---

Muchos directorios intentan gobernar la IA con el mismo mecanismo que usaron la última década: comités mensuales, políticas en PDF de cuarenta páginas y planillas de seguimiento.

Apenas entran agentes con capacidad de consultar tablas o ejecutar herramientas, ese ritmo deja de alcanzar. Un agente con credenciales amplias puede leer columnas sensibles, cruzar métricas incompatibles y disparar costos en minutos, bastante antes de que el comité agende su próxima sesión.

## Un fallo concreto cuando falta capa semántica

Supón que un asistente responde a gerencia *"cuánta energía proyectada tenemos en cartera activa a 10 años"*. Si el agente consulta directo las tablas crudas de tres fuentes distintas sin un modelo semántico gobernado, pasan tres cosas comunes:

1. Mezcla proyectos detenidos o abandonados que la regla de negocio excluye del reporte oficial.
2. Suma potencia (MW) con energía (MWh) porque las columnas no tienen unidad ni descripción semántica.
3. Duplica proyectos cuyos nombres difieren entre el sistema de desarrollo y el de finanzas porque nunca hubo una tabla maestra de nombres normalizados.

El modelo responde con seguridad y en buen español, pero el número está malo.

## Contrato técnico mínimo: política como código

Para dar autonomía acotada a un agente sobre datos corporativos, la política tiene que ejecutarse en tiempo de corrida, no vivir en un documento compartido. En la práctica, son tres piezas:

```json
{
  "agent_identity": "svc_agent_portfolio_readonly",
  "auth_mode": "scoped_service_principal",
  "allowed_views": [
    "gold.dim_asset",
    "gold.fact_portfolio_milestones"
  ],
  "denied_tags": ["contains_direct_pii=true"],
  "row_security": "enforce_caller_rls",
  "limits": {
    "max_rows_per_query": 5000,
    "allow_ddl_or_dml": false,
    "audit_log_table": "governance.agent_query_audit"
  }
}
```

1. **Identidad propia con privilegios mínimos:** el agente nunca hereda permisos de administrador ni lee tablas Bronze con PII crudo.
2. **Lectura exclusiva sobre vistas Gold certificadas:** las exclusiones de negocio, la tabla maestra de nombres y las unidades ya vienen resueltas en el modelo semántico.
3. **Límites y auditoría obligatoria:** tope de filas, solo lectura y registro automático de cada consulta ejecutada.

## Dónde sí aporta valor la IA hoy

Esto no significa frenar todo uso de IA hasta tener datos perfectos. Donde mejor ha funcionado en nuestra experiencia es en tareas acotadas con revisión humana: por ejemplo, sugerir cruces probables entre registros heterogéneos para construir el *crosswalk* de MDM, o ayudar a detectar anomalías de clasificación en tablas migradas.

Un PDF con principios éticos sirve para alinear a la organización. En producción, lo que mantiene a un agente dentro del carril son los datos maestros ordenados y las reglas codificadas en la plataforma.
