---
title: "Building an asset Golden Record in Databricks without buying an MDM suite"
description: "Medallion layout, SQL crosswalk schema, and real trade-offs when reconciling 5–6 operational systems across tens of thousands of assets."
lang: "en"
translationKey: "golden-record-mdm-databricks"
pubDate: 2026-12-23
category: "mdm"
kind: "essay"
featured: true
readingMinutes: 6
---

When a physical asset lives in five or six operational systems (maintenance ERP, regulatory inventory, GIS, operational spreadsheets, and external regulator feeds), there is almost never a shared key across them. With tens of thousands of assets, teams end up maintaining over fifty manual spreadsheets just to reconcile monthly reports.

At that point, buying a commercial MDM suite usually comes up. Licensing and implementation typically cost more than an order of magnitude above building a first governed version on the data platform the company already runs.

Below is the pattern we used to ship a ~3-month Phase 1 MVP on Databricks (Bronze, Silver, Gold) while keeping the door open to scale regionally later.

## 1. Lock the canonical hierarchy before writing pipelines

Before building ~10 ingestion flows, we agreed on a minimal shared hierarchy (`Site -> Unit -> Equipment`) aligned with the corporate group standard. Spending a bit of time up front on that taxonomy saves rebuilding every downstream join when another business unit or country joins later.

Each source lands in **Bronze** untouched, keeping its native key and `_ingested_at` timestamp. We never patch names in Bronze.

## 2. The Silver crosswalk table

The core of a pragmatic MDM pipeline is an auditable crosswalk table that separates deterministic joins, probabilistic/AI-assisted suggestions, and human sign-off.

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

First run matched about 48 % deterministically. That is normal. What matters after run one is getting feedback from business data owners on the `pending_review` queue. That feedback tunes the rules and pushes run two much higher.

Using AI to suggest candidate matches across messy names saves weeks of manual lookup, as long as nothing moves into **Gold** without `review_status = 'approved'`.

## 3. Publishing Gold

**Gold** exposes a single master table (`gold.dim_asset`) with:

- A stable canonical key (`golden_asset_id`).
- Validated hierarchy columns (`site_id`, `unit_id`, `equipment_id`).
- Attribute-level survivorship rules (which system is authoritative for location, which for operational status, and which for regulatory IDs).

Power BI, GIS, internal apps, and executive dashboards all read from that same table.

## 4. Real trade-off: Databricks MVP vs. commercial MDM suite

| Dimension | MVP on existing platform | Commercial MDM suite |
|---|---|---|
| Phase 1 timeline | ~3 months (8 scoped deliverables) | 9–18 months rollout |
| Relative cost | 1x (existing compute & team) | >10x (licenses + integrator) |
| Stewardship UI | Lightweight (Power App / controlled sheet) | Built-in multi-step workflows |
| Real-time write-back to ERP | Out of scope in Phase 1 | Supported via connectors |

## Honest boundary

This MVP does not do real-time bi-directional write-back to the ERP, and it does not give stewards a full multi-country workflow portal. If the organization eventually needs that at regional scale, the validated taxonomy and crosswalk move cleanly without starting over.

For now, it removes dozens of manual spreadsheets and puts everyone on one official asset list. Prove the business rules in production first; buy heavier software only if the scale actually demands it.
