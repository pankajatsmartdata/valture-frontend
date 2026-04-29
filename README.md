<div align="center">
  <h1 style="color: #292524;">Valture</h1>
  <p style="color: #57534E;">Next-Generation Data Engineering Automation</p>
</div>

<br />

## Overview
Valture is an intelligent data engineering pipeline tool that uses LLM-powered decision making to automate and optimize data workflows. The platform automatically:
- **Identifies PII:** Detects and suggests masking for Personally Identifiable Information columns.
- **Engineers Features:** Drops low-variance or highly correlated data points to optimize model performance.
- **Selects Targets:** Recommends target variables based on raw data schema and domain context.
- **Routes Models:** Dynamically recommends optimal machine learning architectures (e.g., XGBoost, Random Forests, Ridge/Lasso, K-Means) based on dataset characteristics.

## Theme & Aesthetics
The frontend is built with **Next.js** and **Tailwind CSS**, strictly adhering to a premium **Light off-white and beige/stone** color scheme.

**Core Color Palette:**
- **Base Background:** Off-white (`#FDFBF7` / `bg-[#FDFBF7]`)
- **Surface/Cards:** White to very light beige (`bg-white`, `bg-stone-50`, `bg-[#F5F2EB]`)
- **Typography:** Deep warm grays/stone (`text-stone-900`, `text-stone-800`, `text-stone-600`)
- **Accents & Borders:** Soft stone gradients (`from-stone-600 to-stone-400`) and subtle warm borders (`border-stone-200`).

This design replaces typical stark dark modes or high-contrast bright colors with a softer, earthy, and highly readable "sand and stone" aesthetic.

## Getting Started

First, install dependencies and run the development server:

```bash
npm install
npm run dev
```

Navigate to [http://localhost:3000/home](http://localhost:3000/home) in your browser to view the main landing page.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Library:** React 19
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
