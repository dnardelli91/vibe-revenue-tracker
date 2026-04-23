# Vibe Revenue Tracker

**Track revenue from vibe-coded products — no auth, no backend, single-file storage.**

> Indie devs are making $340–$1K+/mo from vibe-coded products. Most don't need Stripe Dashboard. They need a simple CLI that says: "how's my side project performing?"

## The Problem

Vibe coding is monetizing. Founders ship fast, iterate faster, and often track revenue in a Google Sheet or just by memory. Built a Gumroad link? Cool, check email. LemonSqueezy? Another dashboard. There's no single place to see it all.

## What It Does

`vibe-revenue` is a local-first CLI tool that lets you log revenue events and see a dashboard — in seconds, without signing up for anything.

## Install

```bash
npm install -g vibe-revenue-tracker
```

## Commands

### `vibe-revenue add`

Log a revenue event. Prompts for amount and source if flags aren't provided.

```bash
# Interactive (prompts for all values)
vibe-revenue add

# With flags
vibe-revenue add --amount 50 --source "Gumroad" --note "AI SEO Guide v2"
```

### `vibe-revenue list`

Show all logged revenue entries, newest first.

```bash
vibe-revenue list
# Filter by source
vibe-revenue list --source "Gumroad"
```

### `vibe-revenue dashboard`

See total revenue, breakdown by source, and a 7-day trend.

```bash
vibe-revenue dashboard
```

**Example output:**

```
📊 VIBE REVENUE DASHBOARD
────────────────────────────────────
💰 Total Revenue:  $1,240.00

📦 By Source:
   Gumroad: $890.00
   LemonSqueezy: $350.00

📈 Trend (last 7 days):
   2026-04-18: $50.00
   2026-04-20: $120.00
   2026-04-22: $340.00
```

## Storage

All data is stored in `~/.vibe-revenue/vibe-revenue.db` (SQLite). No auth, no cloud, no backend.

## Requirements

- Node.js 18+

---

*Built for indie devs who ship fast and want to know if it's working.*
