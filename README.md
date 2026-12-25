# DIN REAKSA — Personal Portfolio

A personal portfolio showcasing my academic background, technical ecosystem, research experience, and selected Data Science projects.

Built with **Next.js, React, TypeScript, and Tailwind CSS**.

## 🌐 Live Demo

Explore my personal portfolio, featuring my education, professional experience, technical skills, and projects in Data Science, Artificial Intelligence, and Machine Learning.

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-6366F1?style=for-the-badge&logo=vercel&logoColor=white)](https://din-reaksa-portfolio.vercel.app)

**Website:** [din-reaksa-portfolio.vercel.app](https://din-reaksa-portfolio.vercel.app)

**Hosting:** Vercel | **Framework:** Next.js | **Deployment:** GitHub CI/CD

## Overview

This portfolio contains seven main sections:

- Home
- About
- Technical Skills
- Experience & Research
- Selected Projects
- Education
- Contact

### Key Features

- Responsive portfolio interface.
- White/violet light theme and navy/violet dark theme.
- Interactive mouse-following grid background.
- Animated, open-center Technology Galaxy.
- Expandable project and experience details.
- Downloadable CV.
- Contact draft preparation and copy functionality.

The contact form prepares a message draft; it does not directly deliver emails.

## Selected Academic Projects

Only three selected projects are featured.

| Project | Status | Description |
|---|---|---|
| Vehicle Classification & License Plate Recognition | Ongoing Research | Collaborative GTI research involving pipeline integration, classifier updates, and Streamlit model verification. |
| HR Analytics Dashboard | Completed | Power BI case study covering Power Query data preparation, DAX measures, and interactive workforce reporting. |
| Khmer Education Policy Question Answering with RAG | In Progress | Collaborative project involving PDF/OCR processing, lexical retrieval, experimental cited local-LLM answers, and planned hybrid retrieval improvements. |

Project descriptions and links are maintained in `src/data/projects.ts`.

The RAG project distinguishes implemented functionality, experimental work, and planned components. Its pilot evaluation should not be interpreted as a general accuracy benchmark.

## Technical Ecosystem

The portfolio maintains six technical skill categories and 19 technologies.

Technical information is maintained in:

- `src/data/technologies.ts`
- `docs/technical-skills-evidence-audit.md`

The portfolio's technical ecosystem is maintained independently of the CV. Technology listings do not imply identical proficiency levels across all technologies.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- HTML and CSS
- Node.js tooling

## Project Structure

```text
personal_portfolio/
├── public/
│   ├── icons/
│   ├── profile.png
│   └── cv.pdf
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   └── sections/
│   ├── data/
│   └── lib/
│
├── docs/
│   ├── previews/
│   ├── technical-skills-evidence-audit.md
│   └── technology-galaxy-open-center.md
│
├── scripts/
├── tests/
│
├── package.json
├── package-lock.json
├── next.config.ts
└── tsconfig.json
```

## Getting Started

### Requirements

- Node.js
- npm

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

On Windows, if PowerShell blocks the npm script, use:

```bash
npm.cmd install
```

### Development Server

```bash
npm run dev
```

Open http://localhost:3000 to preview the portfolio.

On Windows, use `npm.cmd run dev` if required.

## Quality Checks

Run the following commands before accepting changes:

```bash
npm run lint
npm run typecheck
node --test tests/*.test.mjs
npm run build
```

On Windows, prefix npm commands with `npm.cmd` if necessary.

### Production Preview

After a successful build:

```bash
npm run start
```

## Assets and Attribution

- The approved CV is maintained at `public/cv.pdf`.
- Technology icon attribution is documented in `public/icons/technologies/ATTRIBUTION.md`.
- The original portfolio template attribution is retained in the website footer.

The portfolio was adapted from Din-Rasy's `portfolio_V2` template. Template reuse permissions should be confirmed before redistribution.

## Notes

Project descriptions reflect documented implementation and contribution evidence. Collaborative work is not presented as exclusively individual authorship.