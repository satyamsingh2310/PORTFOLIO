# Satyam Singh — Personal Developer Portfolio

A production-quality, responsive, and authentic developer portfolio designed for **Satyam Singh**, Computer Science & Artificial Intelligence student at **Newton School of Technology**.

Designed with creative minimalism inspired by Apple typography, Linear interfaces, and Vercel aesthetics.

---

## 🚀 Quick Start

### 1. Development Server
```bash
npm run dev
```
The site runs at `http://localhost:5173/`.

### 2. Production Build & Preview
```bash
npm run build
npm run preview
```
The production bundle is compiled into the `dist/` folder.

---

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables (Dark & Light modes)
- **Animations**: Framer Motion & CSS keyframe animations
- **Icons**: Lucide React
- **Build Tool**: Vite 5

---

## 📂 Project Architecture

```
portfolio/
├── index.html                   # HTML template, Google Fonts, custom SVG favicon
├── package.json                 # Dependencies & scripts
├── tailwind.config.js           # Theme tokens, custom colors, animations
├── vite.config.ts               # Vite configuration with React plugin
├── src/
│   ├── main.tsx                 # React DOM mount with ThemeProvider
│   ├── App.tsx                  # Main layout container
│   ├── index.css                # CSS variables, custom scrollbars, grids, glassmorphism
│   ├── ThemeContext.tsx         # Dark/Light theme toggle & persistence
│   ├── data/
│   │   └── portfolioData.ts     # Centralized editable data source (Profile, Skills, Projects, Milestones)
│   └── components/
│       ├── CustomCursor.tsx     # Smooth desktop-only cursor (disabled on touch & reduced-motion)
│       ├── Navbar.tsx           # Sticky nav with SS monogram, scroll spy, mobile drawer & theme toggle
│       ├── Hero.tsx             # Typography-first hero, floating tech pills, status dot, exactly 2 CTAs
│       ├── About.tsx            # "More Than Just Code" bento grid (Learner, Solver, Builder, Beyond Tech)
│       ├── Skills.tsx           # "My Technical Toolkit" with category filters & learning badges
│       ├── SystemAI.tsx         # "Exploring Systems. Understanding AI.", Security-101 terminal & OS journey
│       ├── Projects.tsx         # Bento grid with custom AgriTech, Fitness, & Terminal CSS/SVG previews
│       ├── ProjectModal.tsx     # Deep-dive interactive modal for selected projects
│       ├── Education.tsx        # Vertical academic timeline (Newton School of Tech & Class XII)
│       ├── Achievements.tsx     # Featured SIH 2026 First Round Qualified & learning progression
│       ├── GithubSection.tsx    # GitHub profile card, Security-101 link, authentic activity grid
│       ├── Contact.tsx          # Contact channels, one-click email copy, validated form with mailto fallback
│       └── Footer.tsx           # Social links, dynamic year, and back-to-top button
```

---

## ✏️ Easy Customization

All personal details, project descriptions, skills, and links are cleanly separated in:
👉 `src/data/portfolioData.ts`

- **LinkedIn URL**: Replace `PORTFOLIO_DATA.personal.linkedInUrl` with your actual profile link when ready.
- **New Projects**: Add new objects to `PORTFOLIO_DATA.projects`.
- **New Skills**: Add new items to `PORTFOLIO_DATA.skills` with `'Learning'`, `'Exploring'`, or `'Foundational'` status.
