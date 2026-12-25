# ResumeFit AI — ATS Resume Analyzer & Builder

[![Live App](https://img.shields.io/badge/Live-resumefit--ats.vercel.app-2F5BFF?style=for-the-badge)](https://resumefit-ats.vercel.app)
[![React 18](https://img.shields.io/badge/React-18.3-14151A?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-14151A?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-14151A?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Python](https://img.shields.io/badge/Python-3.11-14151A?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-E7E4DE?style=for-the-badge)](https://opensource.org/licenses/MIT)

A production-ready, privacy-first career intelligence SaaS application featuring client-side PDF parsing, an n-gram TF-IDF weighted ATS fitment engine, an interactive Google XYZ bullet rewriter with live score deltas, and a single-column ATS-compliant resume builder with A4 print-to-PDF export.

- **Live Production URL:** https://resumefit-ats.vercel.app
- **Legacy Streamlit App:** `app.py` (preserved intact)
- **Serverless Python API:** `vercel_app/api/index.py` (hardened input validation & payload limits)

---

## Design System — Runway (#103)

The `web/` application follows an executive editorial visual language built for calm readability and high contrast:

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Canvas** | `#FBFAF8` | Warm off-white application ground |
| **Surface** | `#FFFFFF` | Pure white cards and print preview sheet |
| **Hairline** | `#E7E4DE` | `1px` borders, dividers, and rules |
| **Ink / Body / Muted** | `#14151A` / `#44474F` / `#8A8E99` | Headings, body copy, eyebrows & labels |
| **Accent** | `#2F5BFF` (`#E5EBFF` tint) | Single accent for scores, active indicators, and primary CTAs |
| **Typography** | `Bricolage Grotesque` · `Inter` · `Spline Sans Mono` | Display headings, UI body, uppercase `0.18em` eyebrows & tabular metrics |

Zero gradients, zero drop shadows, zero secondary accent colors, and responsive layout from `375px` mobile through `1440px` desktop.

---

## Architecture & ATS Engine

```mermaid
flowchart TD
    A["PDF / TXT / Paste Resume"] --> B["Client-Side pdfjs-dist Worker (Vite ?url Bundle)"]
    B --> C["Y-Coordinate Line Reconstruction"]
    C --> D["Section & Contact Architecture Parser"]
    C --> E["N-Gram (1-3) Extractor & Weak-Verb Auditor"]

    F["Target JD / 4 Role Presets"] --> G["TF-IDF Domain-Weighted Vocabulary Classifier"]

    E & G --> H["Multi-Factor ATS Score (40 / 20 / 20 / 20)"]
    D --> H
    H --> I["Semantic Gap Matrix (4 Categories)"]
    H --> J["Interactive XYZ Bullet Rewriter + Live Delta"]
    H --> K["Single-Column ATS Builder + A4 Print PDF"]
```

### Multi-Factor Scoring Matrix (`web/src/lib/atsEngine.ts`)

| Dimension | Weight | Evaluation Criteria |
| :--- | :---: | :--- |
| **Keyword Fit** | **40%** | 1-gram, 2-gram, and 3-gram TF-IDF weighted matching across *Hard Skills & Frameworks*, *Tools & Cloud Infra*, *Soft Skills & Leadership*, and *Action Verbs*. |
| **Section Architecture** | **20%** | Presence of standard ATS headers (`Summary`, `Experience`, `Projects`, `Skills`, `Education`) and contact signals (Email, Phone, LinkedIn, GitHub). |
| **Quantified Impact & Action Verbs** | **20%** | Density of measurable metrics (`%`, `$`, `₹`, `x`, latency, counts), strong opening verbs, and penalties for weak/passive wording (`worked on`, `helped`, `responsible for`, `assisted`, `did`). |
| **Formatting & Length Compliance** | **20%** | Word-count window (optimal 320–900 words), page estimate, and structured bullet count. |

### Client-Side PDF Parsing (`web/src/lib/pdfParser.ts`)

- Powered by `pdfjs-dist` with its worker bundled via Vite's `?url` asset import (`pdfjs-dist/build/pdf.worker.min.mjs?url`) so PDF parsing works reliably in production with **zero external CDN dependencies**.
- Reconstructs reading order and line breaks using text item Y-coordinates, preserving bullet structures cleanly.
- Processes files entirely in browser memory (max 10 MB, zero uploads, zero cloud tracking).

---

## Core Modules

1. **Analyze (`AnalyzerView.tsx`)** — Real `.pdf`/`.txt`/`.md` drag-and-drop parser, raw text editor, 4 realistic JD presets (*AI/ML Engineer*, *Full-Stack SWE*, *Data Scientist*, *Product Engineer*), custom JD input, sample resume loader, composite score ring, 4 sub-score meters, document telemetry, categorized keyword gap matrix, and prioritized recommendations.
2. **Rewrite (`BulletRewriterView.tsx`)** — Automatically extracts resume bullets, flags weak/unquantified lines, and guides rewrites via **Google's XYZ Formula** (`Accomplished [X] as measured by [Y], by doing [Z]`) with suggested strong verbs and live projected ATS score deltas before applying edits.
3. **Builder (`ResumeBuilderView.tsx`)** — Structured form editor (Contact, Summary, Skills, Experience, Projects, Education) synced automatically via `localStorage`, JSON export/import, one-click transfer to Analyzer, and a single-column live preview styled for Workday/Greenhouse/Lever parsing with `@media print` A4 PDF export (`window.print()`).

---

## Project Structure

```text
ai-resume-builder/
├── web/                              # Production SaaS app (Vite + React 18 + TS + Tailwind)
│   ├── index.html                    # Runway typography & metadata
│   ├── vercel.json                   # SPA rewrite configuration
│   ├── vite.config.ts                # Manual chunking (pdfjs / react)
│   └── src/
│       ├── data/presets.ts           # 4 JD presets & realistic sample resume data
│       ├── lib/
│       │   ├── atsEngine.ts          # 1-3 gram TF-IDF scoring, verb audit & bullet parser
│       │   ├── builderTypes.ts       # Structured resume model, serializer & storage key
│       │   └── pdfParser.ts          # Client-side pdfjs-dist worker parser
│       ├── components/
│       │   ├── Header.tsx
│       │   ├── ScoreGauge.tsx
│       │   ├── AnalyzerView.tsx
│       │   ├── BulletRewriterView.tsx
│       │   └── ResumeBuilderView.tsx
│       ├── App.tsx
│       └── index.css                 # Runway tokens & @media print A4 rules
│
├── vercel_app/api/index.py           # Hardened Python serverless ATS API (v2.1.0)
├── app.py                            # Legacy Streamlit entrypoint (intact)
├── backend/                          # Legacy Python ATS scoring modules (intact)
├── ui/                               # Legacy Streamlit UI modules (intact)
└── README.md
```

---

## Local Development

### Web Application (`web/`)

```bash
cd web
npm install
npm run dev
```

Build & typecheck:

```bash
npx tsc --noEmit
npm run build
```

### Legacy Streamlit App (Python)

```bash
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
streamlit run app.py
```

---

## Author

**Tanmay Atul Dhoot**  
- **Program:** B.Tech in Artificial Intelligence & Machine Learning (AIML)  
- **Institution:** SVKM's NMIMS Shirpur  
- **GitHub:** [@mylifeastanmay-hub](https://github.com/mylifeastanmay-hub)
