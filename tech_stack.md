# Nexora Web - Technology Stack

This document provides a detailed breakdown of the technology stack, libraries, and tools used in the **Nexora Web** project.

---

## 🚀 Core Architecture & Framework

| Technology | Version | Description |
| :--- | :--- | :--- |
| **[Next.js](https://nextjs.org/)** | `16.1.6` | React Framework for production. Utilizes the modern **App Router** (`/app`) for routing, optimized SEO, and server/client component rendering. |
| **[React](https://react.dev/)** | `19.2.3` | UI Library powering the interactive frontend. Leverages React 19's features (Hooks, concurrency, performance enhancements). |
| **[TypeScript](https://www.typescriptlang.org/)** | `^5.0.0` | Strongly typed programming language building on top of JavaScript for editor tooling, type safety, and maintainable components. |

---

## 🎨 Styling & Design System

| Technology | Version | Description |
| :--- | :--- | :--- |
| **[Tailwind CSS v4](https://tailwindcss.com/)** | `^4.0.0` | Utility-first CSS framework for rapid and highly customizable UI design. Integrated via PostCSS. |
| **[@tailwindcss/postcss](https://www.npmjs.com/package/@tailwindcss/postcss)** | `^4.0.0` | PostCSS plugin mapping utility styles to build custom styling configurations without verbose CSS. |
| **PostCSS** | - | Processed via `postcss.config.mjs` for optimizing, autoprefixing, and bundling CSS variables and stylesheets. |

---

## ✨ Animation & Interactive UI Components

| Technology | Version | Description |
| :--- | :--- | :--- |
| **[Framer Motion](https://www.framer.com/motion/)** | `^12.34.3` | Animation library for React. Used for page transitions, entrance animations, and micro-interactions. |
| **[Three.js](https://threejs.org/)** | `^0.183.1` | 3D graphics engine used to render complex visualizations or canvas-based interactive graphics. |
| **[React Parallax Tilt](https://github.com/mkassela/react-parallax-tilt)** | `^1.7.319` | Light weight tilting effect library, used for adding interactive, 3D-depth card hover effects. |
| **[Lucide React](https://lucide.dev/)** | `^0.575.0` | Standard set of vector SVG icons configured as React components for visual consistency. |

---

## 🛠️ Development Tools & Code Quality

| Technology | Version | Description |
| :--- | :--- | :--- |
| **[ESLint](https://eslint.org/)** | `^9.0.0` | Static analysis tool to quickly identify and report patterns/bugs found in ECMAScript/TypeScript code. |
| **eslint-config-next** | `16.1.6` | Next.js-recommended ESLint rules, checking for Core Web Vitals and best practices. |
| **npm** | - | Package manager for dependency installation and running developer scripts. |

---

## 📁 Project Directory Layout

```text
nexora-web/
├── app/                      # Next.js App Router (Pages, layouts, global styles)
│   ├── about/                # About Page route
│   ├── blog/                 # Blog Page route
│   ├── contact/              # Contact Page route
│   ├── cookies/              # Cookies Policy page
│   ├── privacy/              # Privacy Policy page
│   ├── products/             # Products details page
│   ├── terms/                # Terms of Service page
│   ├── globals.css           # Custom theme colors and utility classes
│   ├── layout.tsx            # Global layout wrapper
│   └── page.tsx              # Homepage component loading sections
│
├── components/               # Reusable presentation and interaction components
│   ├── About.tsx             # About section
│   ├── Contact.tsx           # Contact form and layout
│   ├── CustomSelect.tsx      # Customized form dropdown elements
│   ├── FAQ.tsx               # Interactive FAQ accordion
│   ├── Footer.tsx            # Bottom site navigation and credits
│   ├── Hero.tsx              # Interactive dynamic header section
│   ├── Navbar.tsx            # Responsive sticky main navigation
│   ├── Process.tsx           # Nexora services implementation process
│   ├── ProductCarousel.tsx   # Visual sliding product cards
│   ├── Services.tsx          # Comprehensive listing of digital services
│   ├── Solutions.tsx         # Tailored software solutions
│   ├── ThemeContext.tsx      # State management for Hybrid / Light / Dark themes
│   ├── WhyChooseUs.tsx       # Key value propositions
│   └── LightPillar/          # Unique graphical lighting component folders
│
└── config files              # next.config.ts, tsconfig.json, eslint.config.mjs, etc.
```

---

## ⚙️ Available Scripts

Execute these scripts from the project root using your preferred package manager (e.g., `npm run <script>`):

* **`dev`**: Starts the development server locally on `http://localhost:3000`.
* **`build`**: Builds the optimized production build of the Next.js application.
* **`start`**: Runs the built production version of the Next.js application.
* **`lint`**: Performs ESLint static analysis checks.
