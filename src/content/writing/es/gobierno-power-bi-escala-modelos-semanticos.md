---
title: "Gobierno de Power BI a escala: modelo único con RLS, TMDL y flujo de aprobación"
description: "Cómo pasar de reportes sin descripción y archivos .pbix duplicados por país a un modelo semántico versionado en Git con migración DirectQuery a Import."
lang: "es"
translationKey: "power-bi-governance-scale"
pubDate: 2026-12-22
category: "architecture"
kind: "essay"
featured: true
readingMinutes: 6
---

Cuando auditamos el uso de Power BI en una operación con varias unidades de negocio, casi la mitad de los reportes publicados no tenía descripción, había licencias asignadas sin uso y existían copias paralelas del mismo dashboard para distintos países. Después de una migración de plataforma, además, cerca del 60 % de los registros de una base general apareció sin clasificar.

Si frente a eso bloqueas toda publicación, las áreas vuelven a exportar a Excel. El camino que nos funcionó fue reducir la fricción del estándar correcto en tres puntos concretos.

## 1. Flujo de aprobación liviano en cuatro roles

En vez de un comité mensual lento, dividimos la revisión previa a producción en chequeos cortos con responsabilidad explícita:

| Rol | Qué valida antes de publicar |
|---|---|
| **Especialista BI** | Modelo semántico, modo Import/DirectQuery, gateway, credenciales y RLS |
| **Dueño de proceso** | Reglas de negocio (por ejemplo, exclusión de proyectos detenidos o abandonados) |
| **Responsable de datos** | Clasificación de confidencialidad y visibilidad (interna vs. restringida) |
| **Sponsor** | Aprobación del caso de uso y uso de licencias |

Junto con eso publicamos una guía de estilos y un template corporativo base. Cuando empezar desde el template es más rápido que diseñar desde cero, la adopción sube sin tener que perseguir a nadie.

## 2. Un solo modelo multi-país con RLS y TMDL

Duplicar un archivo `.pbix` por país funciona el primer mes y se rompe al cuarto: alguien corrige una medida DAX en un país y las demás copias quedan desactualizadas.

Mantener un único modelo semántico gobernado con **Row-Level Security (RLS)** y versionarlo en **TMDL** (*Tabular Model Definition Language*) permite revisar cambios de seguridad y medidas en Git igual que cualquier otro código:

```tmdl
role 'CountryScope'
  modelPermission: read

  tablePermission 'dim_country' =
    'dim_country'[country_code] IN
      SELECTCOLUMNS(
        FILTER(
          'sec_user_country',
          LOWER('sec_user_country'[user_email]) = LOWER(USERPRINCIPALNAME())
        ),
        "code", 'sec_user_country'[country_code]
      )
```

Con esto, el mismo modelo atiende a varios países y cada actualización de negocio se publica una sola vez.

## 3. Migrar de DirectQuery a Import usando TMDL

Varios reportes nacen en *DirectQuery* para salir rápido y terminan lentos y cargando la base transaccional. Al pasar un modelo multi-país de DirectQuery a **Import** con actualización cada ~30 minutos (vía gateway gobernado), los tiempos de respuesta cayeron y pudimos consolidar una sola versión publicada.

| Criterio | DirectQuery | Import (actualización programada) |
|---|---|---|
| Carga sobre la base origen | Alta (cada clic consulta el origen) | Controlada (solo en ventanas de refresh) |
| Rendimiento visual y DAX | Dependiente de la red y del motor SQL | Rápido en memoria (VertiPaq) |
| Frescura del dato | Tiempo real | Cada 30 min / diaria según SLA |
| Cuándo mantenerlo | Monitoreo operativo segundo a segundo | Mayoría de portafolios y reportes ejecutivos |

## El matiz honesto

Migrar a Import y centralizar RLS no arregla por sí solo los datos de origen. Si el 60 % de una tabla llega sin clasificar desde la fuente, el dashboard solo hace visible ese problema más rápido. Por eso pedimos que los dueños de proceso validen la calidad de sus registros antes de presentar un reporte a gerencia.

Gobernar BI sirve cuando el camino oficial —template, modelo único, TMDL en Git— toma menos trabajo que armar otra copia paralela.
