---
title: "Power BI governance at scale: single multi-country model, RLS, and TMDL"
description: "Moving from undocumented reports and cloned regional .pbix files to a Git-versioned semantic model with DirectQuery-to-Import migration."
lang: "en"
translationKey: "power-bi-governance-scale"
pubDate: 2026-12-22
category: "architecture"
kind: "essay"
featured: true
readingMinutes: 6
---

When we audited Power BI usage across multiple business units, nearly half of published reports had no description, paid licenses sat idle, and regional teams maintained cloned copies of the same dashboard. Right after a platform migration, roughly 60 % of records in one core table also showed up unclassified.

Locking down publishing overnight pushes teams right back to Excel exports. What worked better was making the governed path easier than the workaround across three concrete areas.

## 1. A lightweight four-role sign-off

Instead of a slow monthly review board, we split pre-production checks into short, explicit responsibilities:

| Role | What gets verified before release |
|---|---|
| **BI specialist** | Semantic model, Import/DirectQuery mode, gateway, credentials, and RLS |
| **Process owner** | Business rules (such as excluding stopped or abandoned projects) |
| **Data owner** | Confidentiality classification and audience visibility |
| **Sponsor** | Business case alignment and license allocation |

We paired that with a corporate style guide and starter template. Once building from the template is faster than formatting from scratch, adoption happens without policing every team.

## 2. One multi-country model with RLS and TMDL

Cloning a `.pbix` file per country works in month one and breaks by month four: someone fixes a DAX measure in one region and the other copies quietly drift.

Keeping a single governed semantic model with **Row-Level Security (RLS)** and storing its definition in **TMDL** (*Tabular Model Definition Language*) lets teams review security and DAX changes in Git like normal code:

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

One model serves every country, and business logic updates ship once.

## 3. Migrating from DirectQuery to Import with TMDL

Many reports start on DirectQuery to ship quickly and end up sluggish while hammering the operational database. Moving a multi-country model from DirectQuery to **Import mode** on a ~30-minute refresh cycle (via a managed gateway) improved responsiveness and consolidated everything into one published version.

| Criterion | DirectQuery | Import (scheduled refresh) |
|---|---|---|
| Load on source DB | High (every filter click hits source) | Controlled (refresh windows only) |
| Visual & DAX speed | Bound by network and source SQL | Fast in-memory (VertiPaq) |
| Data freshness | Near real-time | 30-min / daily based on SLA |
| Best fit | Live operational monitoring | Most portfolios and executive BI |

## Honest caveat

Moving to Import and centralizing RLS does not clean up source data on its own. If 60 % of a table arrives unclassified from the upstream system, a faster dashboard simply exposes that gap sooner. That is why we ask process owners to sign off on source data quality before putting a new view in front of executives.

BI governance sticks when the official path—template, single model, TMDL in Git—takes less work than maintaining another local copy.
