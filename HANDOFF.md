# Solvisse-CRM — Handoff Guide (Angular 20 · PrimeNG · Tailwind)!

This package is a **design system + reference screens** in HTML/CSS. It is
designed to translate directly to your stack. Here is the step-by-step guide.

---

## 1. What's included in the package

```
index.html              → Navigable Design System (foundations + components)
mobile.html             → Gallery of the 9 screens in mobile view (iPhone)
styles/
  tokens.css            → ★ SOURCE OF TRUTH: all design tokens (light/dark)
  base.css              → reset + typographic utilities
  components.css        → styles for each component (mapped to PrimeNG)
  app.css               → shell (sidebar, topbar, bottom-nav) + responsive rules
  ds-docs.css           → only for documentation page (do not port)
scripts/
  theme.js              → light/dark theme toggle (persistent)
  shell.js              → injects sidebar + mobile chrome (structure reference)
screens/                → 9 reference screens (HTML)
```

> **Golden rule:** `styles/tokens.css` is the contract. Everything else (PrimeNG and
> Tailwind) should **consume those tokens**, not redefine colors manually.

---

## 2. Base project configuration

```bash
ng new solvisse-crm --style=css --routing
cd solvisse-crm
npm i primeng @primeng/themes primeicons
npm i -D tailwindcss tailwindcss-primeui
npx tailwindcss init
```

### 2.1 Inter font
In the `index.html` of your Angular project:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### 2.2 Import the tokens
Copy `styles/tokens.css` to `src/styles/tokens.css` and in `src/styles.css`:
```css
@import "./styles/tokens.css";
@import "primeicons/primeicons.css";

body { font-family: var(--font-sans); background: var(--surface-page); color: var(--text-default); }
```

---

## 3. PrimeNG Theme (styled mode with tokens)

PrimeNG 19/20 uses **design tokens**. We create a preset that extends Aura and plugs
in our indigo palette + slate neutrals. The `darkModeSelector` points to the same attribute
that `theme.js` uses.

`src/theme/solvisse-crm-preset.ts`
```ts
import { definePreset } from '@primeng/themes';
import Aura from '@primeng/themes/aura';

export const SolvisseCRMPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50:'#eef1ff',100:'#e0e4ff',200:'#c6cdff',300:'#a3acfd',400:'#828bf8',
      500:'#6366f1',600:'#4f46e5',700:'#4338ca',800:'#3730a3',900:'#2e2a7f',950:'#1c1a4d'
    },
    colorScheme: {
      light: {
        primary: { color:'{primary.600}', contrastColor:'#fff',
                   hoverColor:'{primary.700}', activeColor:'{primary.800}' },
        surface: { 0:'#ffffff',50:'#f8fafc',100:'#f1f4f9',200:'#e2e8f0',300:'#cbd5e1',
                   400:'#94a3b8',500:'#64748b',600:'#475569',700:'#334155',800:'#1e293b',
                   900:'#0f172a',950:'#080d1a' }
      },
      dark: {
        primary: { color:'{primary.500}', contrastColor:'#fff',
                   hoverColor:'{primary.400}', activeColor:'{primary.300}' },
        surface: { 0:'#ffffff',50:'#f8fafc',100:'#f1f4f9',200:'#e2e8f0',300:'#cbd5e1',
                   400:'#94a3b8',500:'#64748b',600:'#475569',700:'#334155',800:'#1e293b',
                   900:'#0f172a',950:'#080d1a' }
      }
    }
  },
  // Modern system border radius (see tokens.css)
  components: {
    button: { borderRadius: '10px' },
    inputtext: { borderRadius: '10px' },
    card: { borderRadius: '14px' }
  }
});
```

`src/app/app.config.ts`
```ts
import { providePrimeNG } from 'primeng/config';
import { SolvisseCRMPreset } from '../theme/solvisse-crm-preset';

export const appConfig: ApplicationConfig = {
  providers: [
    providePrimeNG({
      theme: {
        preset: SolvisseCRMPreset,
        options: {
          darkModeSelector: '[data-theme="dark"]',   // ← igual que theme.js
          cssLayer: { name: 'primeng', order: 'tailwind-base, primeng, tailwind-utilities' }
        }
      }
    })
  ]
};
```

### 3.1 Theme toggle
Reuse the logic from `scripts/theme.js`: write `data-theme="dark"` to `<html>` and
persist in `localStorage`. PrimeNG and tokens react automatically.
```ts
toggleTheme() {
  const el = document.documentElement;
  const dark = el.getAttribute('data-theme') === 'dark';
  el.setAttribute('data-theme', dark ? 'light' : 'dark');
  localStorage.setItem('solvisse-crm-theme', dark ? 'light' : 'dark');
}
```

---

## 4. Tailwind CSS

`tailwind.config.js`
```js
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // Expose tokens as Tailwind utilities
        primary:  'var(--primary)',
        surface:  { card:'var(--surface-card)', page:'var(--surface-page)', sunken:'var(--surface-sunken)' },
        border:   'var(--border-default)',
      },
      fontFamily: { sans: 'var(--font-sans)', mono: 'var(--font-mono)' },
      borderRadius: { sm:'8px', md:'10px', lg:'14px', xl:'18px' },
      boxShadow: { card:'var(--shadow-sm)', pop:'var(--shadow-lg)' }
    }
  },
  plugins: [require('tailwindcss-primeui')]
};
```
`src/styles.css` (layer order is important):
```css
@layer tailwind-base, primeng, tailwind-utilities;
@layer tailwind-base   { @tailwind base; }
@layer tailwind-utilities { @tailwind components; @tailwind utilities; }
```

---

## 5. Component Map (this system → PrimeNG)

| In this design system     | PrimeNG Component             | Notes |
|---------------------------|-------------------------------|-------|
| `.btn` + variants         | `p-button` (`severity`, `text`, `outlined`) | primary with subtle gradient + glow |
| `.input` / `.textarea`    | `pInputText` / `p-textarea`   | |
| `.select`                 | `p-select` (formerly dropdown) | |
| `.check` / `.switch`      | `p-checkbox`/`p-radiobutton` / `p-toggleswitch` | |
| `.tag` / `.badge` / `.chip`| `p-tag` / `p-badge` / `p-chip`| uses `severity` for color |
| `.avatar` / `.avatar-group`| `p-avatar` / `p-avatargroup`  | gradients in `av-1…6` |
| `.card`                   | `p-card` / `p-panel`          | |
| `.table`                  | `p-table`                     | sortable, selection, paginator |
| `.tabs`                   | `p-tabs` / `p-tabview`        | |
| `.segmented`              | `p-selectbutton`              | |
| `.menu`                   | `p-menu` / `p-tieredmenu`     | |
| `.breadcrumb`             | `p-breadcrumb`                | |
| `.modal`                  | `p-dialog`                    | sizes `.modal-sm/-lg` |
| confirmation              | `p-confirmdialog`             | |
| `.drawer`                 | `p-drawer` (formerly sidebar) | side panel |
| command palette (`.cmdk`) | `p-dialog` + `p-autocomplete` or `p-listbox` | ⌘K shortcut |
| `.toast`                  | `p-toast` (`MessageService`)  | |
| `.progress` / `.spinner`  | `p-progressbar` / `p-progressspinner` | |
| `.pager`                  | `p-paginator`                 | |
| `.datepicker`             | `p-datepicker` (formerly calendar)| with `selectionMode="range"` |
| `.dropzone` / `.file-item`| `p-fileupload`                | |
| `.wizard`                 | `p-steps` / `p-stepper`       | |
| `.accordion`              | `p-accordion`                 | |
| `.skeleton`               | `p-skeleton`                  | |
| `.tip[data-tip]`          | `pTooltip`                    | |

---

## 6. Layout and responsive (mobile)

The shell lives in `styles/app.css`. Key logic:

- **Desktop:** `.sidebar` fixed on left (252px) + sticky `.topbar`.
- **≤ 760px:** sidebar becomes **off-canvas drawer** (`p-drawer`), a
  **bottom tab bar** (`.mnav`) appears with the 5 main sections, topbar search
  is hidden, and all grids become 1 column.
- Tables: wrap with horizontal scroll (`p-table` already does this with `scrollable`),
  or use `p-table` responsive mode (`responsiveLayout`) to stack rows.

In Angular:
- Sidebar → `p-drawer [(visible)]` controlled by ☰ button on mobile; static on desktop.
- Bottom nav → custom `<solvisse-crm-bottom-nav>` component visible only at `< 760px`
  (use `@media` or Angular CDK `BreakpointObserver`).
- System breakpoint: **760px**.

---

## 7. Available tokens (summary)

All in `:root` and overridden in `[data-theme="dark"]`:

- **Color:** `--primary`, `--primary-hover/active/soft`, `--success/warning/danger/info`
  (+ `-soft`, `-text`, `-border`), neutrals `--slate-0…950`, scale `--indigo-50…950`.
- **Surfaces:** `--surface-page/card/raised/sunken/hover/active`, `--chrome-bg/border`.
- **Text:** `--text-strong/default/muted/subtle/inverse`.
- **Borders:** `--border-subtle/default/strong/focus`.
- **Typography:** `--font-sans/mono`, `--text-2xs…4xl`, weights `--fw-*`.
- **Spacing:** `--space-1…20` (base 4).
- **Radius:** `--radius-xs…2xl`, `--radius-full`.
- **Shadows:** `--shadow-xs…xl`, `--shadow-primary` (brand glow).
- **Layout:** `--sidebar-w`, `--topbar-h`.

---

## 8. Setup checklist

- [ ] Copy `tokens.css` and import it in `styles.css`.
- [ ] Load Inter + JetBrains Mono.
- [ ] Register `SolvisseCRMPreset` in `providePrimeNG` with `darkModeSelector`.
- [ ] Configure Tailwind (`darkMode: selector`, primeui plugin, layers).
- [ ] Implement theme toggle (write `data-theme` + `localStorage`).
- [ ] Build the shell: `p-drawer` (sidebar) + topbar + bottom-nav (<760px).
- [ ] Layout each route using the component map (section 5) and the screens in
      `screens/` as 1:1 visual reference.

