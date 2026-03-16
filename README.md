![TabPulse Design System](./hero.png)

> **View all elements:** Open [example.html](./example.html) in your browser to see a complete showcase of every component and utility.

[![License](https://img.shields.io/badge/license-CC--BY--NC--4.0-33cc66?style=flat-square)](./LICENSE)
[![Style](https://img.shields.io/badge/style-Dark%20DOS-33cc66?style=flat-square)](#)

A high-performance, Dark DOS-Terminal aesthetic CSS framework designed for developers who value sharp edges, high contrast, and monospace precision.

> I built is exactly how I like my web apps to look. I wanted a way to standardize this aesthetic for my own projects so I wouldn't have to rebuild it from scratch every time. I decided to make it public so other terminal-lovers could use it too."
> — **Jake**

---

## 🌟 Overview

TabPulse is a comprehensive UI toolkit that blends the utility-first speed of **Tailwind** with the pre-built component convenience of **Bootstrap**, all wrapped in a low-fidelity, retro-terminal visual style. It is optimized for high-density data dashboards, system monitors, and developer tools.

## ✨ Key Features

- **Terminal Aesthetic**: Strict 0px border-radius, monospace fonts, and custom blocky scrollbars.
- **12-Column Mesh**: A robust grid system (`tp-grid`) designed for complex layouts.
- **Interactive Suite**: Professional components including Modals, Tabs, Breadcrumbs, Toasts, and Toggle Switches.
- **Data Visualization**: High-contrast tables, stats bars, and terminal log boxes with built-in animations.
- **TypeScript First**: Full type safety with helpers for dynamic class generation.
- **Ultra Lightweight**: Zero dependencies, powered by modern CSS variables and PostCSS.

---

## 🚀 Quick Start

### 1. Installation

For now, you can use TabPulse by cloning this repository and linking the CSS directly.

```bash
# Clone the repo
git clone https://github.com/JakeM650/TabPulse.git
```

### 2. Import

Add the compiled CSS from the `dist/` folder to your project:

```html
<!-- In your HTML -->
<link rel="stylesheet" href="path/to/tabpulse/dist/tabpulse.min.css">
```

Or, if using a bundler (Webpack/Vite):

```typescript
import './path/to/tabpulse/dist/tabpulse.css';
```

---

## 📖 Documentation

The system is fully documented with practical examples:

- **[Documentation](./GETTING_STARTED.md)**: A complete guide to every class, utility, and component.
- **[Showcase](./example.html)**: Open this file in your browser to see every element in action.

---

## 🛠️ Development & Build

If you want to customize the system or build from source:

1. Install dependencies: `npm install`
2. Run the build pipeline: `npm run build`

The build process uses **PostCSS** to bundle modular styles and **TypeScript** to generate type definitions in the `dist/` folder.

---

## ⚖️ License & Ownership

- **Author**: [Jake](https://github.com/JakeM650)
- **License**: [Creative Commons Attribution-NonCommercial 4.0 International](./LICENSE).
- **Warranty**: Provided "AS IS", without warranty of any kind.

For commercial licensing inquiries, please contact the author via [GitHub](https://github.com/JakeM650).

---

Designed with ❤️ for Terminal Lovers.
