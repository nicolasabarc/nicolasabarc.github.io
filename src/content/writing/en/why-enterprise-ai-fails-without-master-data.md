---
title: "Enterprise AI agents on corporate data: policy as code and master data"
description: "Why monthly committees and 40-page PDFs fail at machine speed, and the minimum technical contract needed before exposing tables to an agent."
lang: "en"
translationKey: "ai-without-master-data"
pubDate: 2026-12-24
category: "ai-governance"
kind: "essay"
featured: true
readingMinutes: 5
---

Many executive boards still govern AI with the same cadence they used for the past decade: monthly committees, forty-page policy PDFs, and tracking spreadsheets.

Once agents can query databases and invoke tools, that cadence breaks down. An agent with broad credentials can read sensitive columns, join incompatible metrics, and rack up compute costs in minutes—well before the next committee meeting is even scheduled.

## A concrete failure without a semantic layer

Suppose an assistant is asked for *"total projected energy in the active 10-year pipeline."* If the agent queries raw tables from three source systems without a governed semantic model, three routine bugs show up:

1. It includes stopped or abandoned projects that official business rules exclude.
2. It mixes power (MW) with energy (MWh) because columns lack explicit units and semantic metadata.
3. It double-counts projects whose names differ between engineering and finance systems because there is no canonical crosswalk table.

The model answers fluently and with confidence, and the number is still wrong.

## Minimum technical contract: policy as code

Giving an agent scoped autonomy over corporate data requires rules that execute at runtime rather than sitting in a shared folder. Three concrete controls do most of the heavy lifting:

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

1. **Dedicated least-privilege identity:** the agent never inherits admin credentials and never touches Bronze tables containing raw PII.
2. **Read-only access to certified Gold views:** business exclusions, canonical names, and measurement units are already enforced inside the semantic layer.
3. **Hard limits and mandatory logging:** row caps, read-only execution, and automatic logging of every query.

## Where AI works well right now

Waiting for spotless data before using LLMs is unrealistic too. Where they have delivered immediate value in our work is scoped tasks with human sign-off: proposing candidate cross-system matches for an MDM crosswalk, or flagging unclassified records after a platform migration.

A PDF of AI principles helps align leadership. In production, what keeps an agent on the rails is ordered master data and executable rules inside the platform.
