---
title: "Privacy by Design for Chile's Law 21.719: SQL and catalog patterns"
description: "Allowlist minimization (dropping >100 unused columns), Unity Catalog tags, a queryable processing record, and handling deletion requests without breaking historical aggregates."
lang: "en"
translationKey: "privacy-by-design-law-21719"
pubDate: 2026-12-24
category: "privacy"
kind: "guide"
featured: true
readingMinutes: 7
---

> **Scope:** strictly data engineering and governance patterns (not legal advice). Chile's Personal Data Protection Law (Law 21.719) was deferred via Law 21.855 (Nov 23, 2026) and takes effect on **October 15, 2027**.

In analytics work, most personal-data exposure starts on day one of a pipeline: someone runs `SELECT *` from an HR or customer table into Silver *"in case someone asks for another column later."* In one real people-analytics dataset, auditing actual report usage let us drop **over 100 columns** that nobody used and that unnecessarily exposed personal attributes.

Scrubbing dozens of published semantic models later takes far more effort than enforcing simple ingestion rules up front.

## 1. Allowlist minimization and surrogate keys

Instead of copying the full table and hiding columns in BI, declare the exact columns allowed into Silver and replace direct identifiers (national ID, email, phone) with a surrogate key.

```sql
-- Silver: only columns required for headcount and turnover metrics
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

-- Technical classification directly in Unity Catalog
ALTER TABLE silver.hr_headcount_min
SET TAGS (
  'data_domain' = 'people',
  'contains_direct_pii' = 'false',
  'retention_months' = '60'
);
```

Direct identifiers remain isolated in a restricted table (`restricted.hr_identity_map`) accessible only to authorized workflows, never to general analytics consumers.

## 2. Free-text columns: the usual blind spot

Even after stripping ID and email columns, free-text comment fields routinely contain names, medical notes, or phone numbers typed by hand. If a free-text column has no explicit analytical requirement, keep it out of Silver and out of any AI vector index.

## 3. A queryable technical Record of Processing (ROPA / RAT)

A processing register maintained in a static spreadsheet drifts the moment someone adds a table. Storing those metadata fields in the data catalog or a versioned table turns audits into a query:

| Technical ROPA field | Concrete example |
|---|---|
| `table_fqn` | `silver.hr_headcount_min` |
| `source_system` | `ERP_HR.employees` |
| `purpose` | Monthly headcount and turnover aggregates |
| `pii_classification` | Pseudonymized (no direct identifiers) |
| `access_group` | `grp_analytics_people_readers` (via SSO) |
| `retention_rule` | 60 months; scheduled monthly purge |
| `data_owner` | People Operations (role, not an individual) |

## 4. Handling deletion requests without breaking historical metrics

An edge case teams often leave until too late is how to honor a deletion request while keeping historical aggregate counts (such as 2025 headcount) intact.

When identity is decoupled in `restricted.hr_identity_map`:

1. Delete or overwrite the person's row in `restricted.hr_identity_map`, breaking the link to `employee_sk`.
2. Historical Gold aggregates (`monthly headcount by unit`) remain accurate without exposing an identifiable individual.

## 5. Three-layer access control

1. **SSO authentication:** no shared local accounts and no hardcoded credentials in notebooks or gateways.
2. **Role-based groups:** permissions assigned to functional groups rather than permanent user-level grants.
3. **Single-model RLS / CLS:** scope rows by country or business unit inside one governed semantic model instead of cloning unmanaged `.pbix` copies.

## Where to start without stalling delivery

Pick the single production dataset with the highest personal-data exposure, apply column allowlisting, tag the table in the catalog, and log its entry in the technical processing register. Once that pattern works for one domain, replicating it across the rest goes much faster.

You can also run the [12-control technical checklist](/en/tools/law-21719-privacy-checklist/) to score your platform and export a Markdown summary.
