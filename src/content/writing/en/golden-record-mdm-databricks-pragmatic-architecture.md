---
title: "From scattered spreadsheets to a Golden Record in Databricks: pragmatic MDM architecture"
description: "Building a governed first version of master data across multiple operational systems on an existing data platform—without spending an order of magnitude more on software."
lang: "en"
translationKey: "golden-record-mdm-databricks"
pubDate: 2026-12-23
category: "mdm"
kind: "essay"
featured: true
readingMinutes: 5
---

When an organization tracks tens of thousands of physical assets across a maintenance ERP, regulatory inventories, GIS layers, and over fifty manual control spreadsheets, the problem is rarely a lack of data. It is the absence of an official version.

Each system labels and identifies the same physical asset differently. The outcome is predictable: hours of manual reconciliation every month and recurring debates over which dashboard is right.

## The classic trade-off: buy a full MDM suite or ship an MVP

In that situation, there is usually immediate pressure to purchase a dedicated enterprise Master Data Management platform.

Before committing to a budget more than an order of magnitude higher and a multi-year rollout, a pragmatic alternative is worth testing first: building a **governed MDM MVP on top of the data platform the company already runs**.

## Bronze, Silver, and Gold for master data

A clean architecture for a first critical domain (such as operational assets) rests on four engineering choices:

1. **Decoupled ingestion (Bronze):** bring in the 5–6 real source systems (~10 pipelines across ERP, GIS, structured spreadsheets, and public regulatory feeds) while preserving raw state and load timestamps.
2. **Canonical domain model (Silver):** normalize records into a scalable standard hierarchy (such as `Site → Unit → Equipment`) designed to expand across business units or countries without a rewrite.
3. **Assisted matching with human approval:** apply deterministic rules for unambiguous links and use AI only to propose candidate matches across messy records—keeping final sign-off with business data owners.
4. **Consumable Golden Record (Gold):** publish a governed, versioned master table that feeds downstream Power BI models, GIS, internal apps, and executive reporting from one shared source.

## Why starting pragmatic pays off

This approach has an honest boundary: it does not replicate every workflow feature of a full regional MDM suite. What it does is solve 80 % of the operational pain in months, retire dozens of manual spreadsheets, and align teams around shared definitions.

For now, it delivers measurable value at a fraction of the cost; if the organization later scales to a regional MDM platform, the canonical model and governance rules are already battle-tested in production.
