---
title: "Privacy by Design for Chile's Law 21.719: a data engineering guide"
description: "Applying attribute minimization, processing lineage, and least-privilege access controls across analytics platforms ahead of October 15, 2027."
lang: "en"
translationKey: "privacy-by-design-law-21719"
pubDate: 2026-12-24
category: "privacy"
kind: "guide"
featured: true
readingMinutes: 6
---

> **Scope:** this guide covers data engineering and governance practices only. It is not legal advice. Chile's Personal Data Protection Law (Law 21.719) was deferred via Law 21.855 (published November 23, 2026) and enters into force on **October 15, 2027**.

Most compliance failures in analytics do not originate in legal contracts—they start in pipelines that copy entire operational tables *"just in case"* someone needs them later.

Trying to retroactively scrub dozens of published reports and downstream datasets costs far more than enforcing **Privacy by Design** at ingestion.

## 1. Attribute minimization at ingestion

A common pattern in corporate datasets (such as HR or customer tables) is pulling over a hundred columns from the source system into the analytics layer when business metrics only require a small subset.

Practical engineering rules:

- **Allowlist ingestion instead of `SELECT *`:** declare explicitly which columns move into Silver and Gold layers.
- **Isolate direct identifiers:** keep national IDs, emails, phone numbers, and street addresses in restricted tables, exposing surrogate keys to general-purpose semantic models.
- **Audit free-text columns:** notes and comment fields routinely collect unstructured personal data and need explicit review before feeding BI or AI workflows.

## 2. Keeping a living technical processing record

A Record of Processing Activities (ROPA / RAT) stored in a static spreadsheet goes stale on the first schema change. To keep it accurate:

| Technical dimension | What to store in the data catalog |
|---|---|
| **Source & purpose** | Upstream system, exact table, and specific analytical purpose |
| **Column classification** | Tags for personal, sensitive, or directly identifying attributes |
| **Retention rule** | Storage window and automated purge or anonymization policy |
| **Downstream consumers** | Semantic models, dashboards, APIs, or agents reading the table |

Keeping these metadata tags inside the platform catalog (such as Unity Catalog or equivalent) lets teams answer audits directly from system state rather than email threads.

## 3. Least-privilege access in three layers

Access to personal attributes in analytics environments works best when enforced consistently:

1. **Federated authentication (SSO):** no shared local accounts and no hardcoded credentials in scripts.
2. **Role- and domain-based groups:** permissions granted to functional groups rather than permanent ad-hoc grants to individuals.
3. **Row- and column-level security (RLS / CLS):** in multi-country or multi-unit semantic models, enforce visibility rules on a single governed model instead of cloning unmanaged copies.

## 4. Minimum technical checklist before October 2027

- [ ] Inventory of analytical datasets containing personal or identifiable records.
- [ ] Removal of unnecessary columns in Silver and Gold layers (true minimization).
- [ ] Confidentiality labels and named data owners per domain.
- [ ] SSO access control, group-based permissions, and query audit logs.
- [ ] Tested procedure to handle access, rectification, or deletion requests without breaking historical referential integrity.

The pragmatic starting point is not rewriting the entire platform at once—it is picking the single dataset with the highest personal-data exposure, applying minimization and access controls end-to-end, and turning that implementation into the standard template for every domain that follows.
