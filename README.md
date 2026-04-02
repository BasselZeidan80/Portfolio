# 🧪 Bassel Ahmed Zeidan — Portfolio

A production-grade, fully animated personal portfolio built with **React 18**, **Tailwind CSS**, and **Framer Motion**.  
Designed to act as an interactive CV — showcasing QA Automation expertise, Frontend Engineering skills, and real project experience.

---

## ✨ Features

- ⚡ **Vite** — blazing fast dev server and build
- 🎨 **Tailwind CSS** — utility-first styling with a fully custom design system
- 🎞 **Framer Motion** — scroll-triggered reveals, staggered animations, layout transitions
- 🔤 **React Type Animation** — typewriter effect in the hero
- 🔢 **React CountUp** — animated stat counters
- 🖱 **Custom Cursor** — animated dot + trailing ring, enlarges on hover
- 🌌 **Particle Canvas** — pure canvas particle network background
- 🗂 **Project Filter Tabs** — animated filter with Framer Motion `AnimatePresence`
- 📱 **Fully Responsive** — mobile-first, hamburger menu on small screens
- ♿ **Accessible** — semantic HTML, aria-labels, keyboard-friendly
- 🧭 **react-scroll** — smooth section navigation with active link highlighting

---

## 🗂 Project Structure

```
portfolio/
├── index.html                  # HTML entry point (fonts, FA icons)
├── vite.config.js              # Vite config with @ alias
├── tailwind.config.js          # Custom design tokens (colors, fonts, animations)
├── postcss.config.js           # PostCSS pipeline
├── package.json
├── .eslintrc.json
│
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Root component — wires all sections together
    ├── index.css               # Global styles + Tailwind directives
    │
    ├── data/
    │   └── portfolio.js        # ⭐ ALL content lives here — edit to customize
    │
    ├── utils/
    │   └── index.js            # cn() helper + colorMap for dynamic Tailwind classes
    │
    ├── hooks/
    │   └── index.js            # useCursor hook + re-exports useInView
    │
    └── components/
        ├── layout/
        │   ├── Navbar.jsx      # Sticky nav, active link, mobile drawer
        │   └── Footer.jsx      # Footer strip
        │
        ├── ui/
        │   ├── Button.jsx      # Animated button — variant: primary | outline | ghost
        │   ├── SectionHeader.jsx  # Reusable section tag + heading block
        │   ├── ParticleCanvas.jsx # Canvas particle network background
        │   └── CustomCursor.jsx   # Custom cursor dot + ring
        │
        └── sections/
            ├── Hero.jsx           # Hero with typewriter, CountUp stats, CTAs
            ├── About.jsx          # Bio, info grid, floating card
            ├── Skills.jsx         # 3-column skill category cards
            ├── Experience.jsx     # Animated vertical timeline
            ├── Projects.jsx       # Filterable project card grid
            ├── Certifications.jsx # Cert cards grid
            └── Contact.jsx        # Social/contact links
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Install & Run

```bash
# Clone or download the project
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## ✏️ How to Customize

**All content is centralized in one file:**

```
src/data/portfolio.js
```

You never need to touch any component file to update your personal info, skills, experience, or projects.

### Personal Info

```js
// src/data/portfolio.js
export const personal = {
  name:      'Your Name',
  email:     'you@example.com',
  github:    'https://github.com/yourusername',
  linkedin:  'https://linkedin.com/in/yourprofile',
  // ...
}
```

### Add a Skill Category

```js
export const skillCategories = [
  {
    id:     'security',       // unique ID
    icon:   '🔒',
    name:   'Security Testing',
    desc:   'Short description shown under the title.',
    color:  'cyan',           // 'cyan' | 'purple' | 'green' | 'gold'
    skills: ['Burp Suite', 'OWASP ZAP', 'Nmap'],
  },
  // ...
]
```

### Add a Project

```js
export const projects = [
  {
    id:       'my-project',   // unique ID
    icon:     '🚀',
    name:     'My Project',
    type:     'QA Automation',  // used by the filter tabs
    color:    'cyan',
    desc:     'Short project description.',
    tags:     ['Playwright', 'Node.js'],
    period:   '2025',
    featured: true,           // optional — shows "Featured" ribbon
    github:   'https://github.com/...',  // optional — shows GitHub icon
  },
  // ...
]
```

> **Filter tabs** are auto-generated from the `type` values in the projects array.  
> To add a new filter category, just use a new `type` string in any project — the filter button appears automatically.

### Add an Experience Entry

```js
export const experience = [
  {
    id:       'new-company',
    role:     'Lead QA Engineer',
    company:  'Company Name',
    location: 'Cairo, Egypt',
    period:   'Jan 2026 — Present',
    color:    'cyan',    // controls dot + tag colors
    points:   [
      'First bullet point',
      'Second bullet point',
    ],
    tags: ['Playwright', 'CI/CD'],
  },
  // ...
]
```

---

## 🎨 Design System

All design tokens live in `tailwind.config.js`:

| Token         | Value       | Usage                          |
|---------------|-------------|-------------------------------|
| `bg`          | `#060810`   | Page background                |
| `bg2`         | `#0a0e1a`   | Alternate section background   |
| `bg3`         | `#0f1526`   | Card background                |
| `cyan`        | `#00e5ff`   | Primary accent                 |
| `green`       | `#39ff6e`   | Secondary accent               |
| `purple`      | `#8b5cf6`   | Tertiary accent                |
| `gold`        | `#fbbf24`   | Quaternary accent              |
| `muted`       | `#64748b`   | Body text / labels             |
| `border`      | `rgba(0,229,255,0.12)` | Default border color |

### Fonts (loaded from Google Fonts)
| Variable      | Font             | Usage              |
|---------------|------------------|--------------------|
| `font-syne`   | Syne 800         | Headings / hero    |
| `font-mono`   | Space Mono       | Labels / tags / nav |
| `font-body`   | DM Sans          | Body text          |

### Custom Animations (Tailwind)
| Class              | Effect                        |
|--------------------|-------------------------------|
| `animate-fade-up`  | Fade in + slide up            |
| `animate-fade-left`| Fade in + slide from right    |
| `animate-float`    | Gentle vertical float loop    |
| `animate-glow-pulse` | Box-shadow pulse            |
| `animate-scan`     | Scanline sweep               |

---

## 🧩 Reusable Components

### `<Button>`
```jsx
import Button from '@/components/ui/Button'

// Primary (filled cyan)
<Button variant="primary" icon="fas fa-rocket">Launch</Button>

// Outline
<Button variant="outline" href="#contact">Contact</Button>

// External link
<Button href="https://github.com" external variant="ghost" icon="fab fa-github">
  GitHub
</Button>
```

**Props:**
| Prop       | Type     | Default     | Description                        |
|------------|----------|-------------|------------------------------------|
| `variant`  | string   | `'primary'` | `'primary'` `'outline'` `'ghost'`  |
| `href`     | string   | —           | Renders as `<a>` instead of button |
| `external` | boolean  | `false`     | Adds `target="_blank"`             |
| `icon`     | string   | —           | FontAwesome class e.g. `fas fa-check` |
| `onClick`  | function | —           | Click handler                      |

---

### `<SectionHeader>`
```jsx
import SectionHeader from '@/components/ui/SectionHeader'

<SectionHeader
  tag="Section Label"
  title={<>Main <span className="text-cyan">Title</span></>}
  align="left"  // or "center"
/>
```

---

## 🌐 Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

### GitHub Pages
```bash
# In vite.config.js, add: base: '/your-repo-name/'
npm run build
# Push dist/ to gh-pages branch
```

---

## 📦 Dependencies

| Package                    | Purpose                              |
|----------------------------|--------------------------------------|
| `react` / `react-dom`      | Core UI framework                    |
| `framer-motion`            | Animations & transitions             |
| `react-intersection-observer` | Scroll-triggered reveals          |
| `react-scroll`             | Smooth section scrolling + active links |
| `react-type-animation`     | Typewriter effect in Hero            |
| `react-countup`            | Animated number counters             |
| `clsx`                     | Conditional className merging        |
| `tailwindcss`              | Utility-first CSS framework          |
| `vite` + `@vitejs/plugin-react` | Build tooling                   |

---

## 📄 License

MIT — free to use, modify, and deploy for personal or commercial portfolios.

---

*Built with ❤️ · Designed to impress · Easy to own.*
