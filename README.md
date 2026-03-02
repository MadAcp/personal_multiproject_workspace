# Zenith — Project Management Dashboard

A lightweight, fully client-side project management dashboard built with **React 19** and **Tailwind CSS**. Manage workspaces, track tasks, allocate budgets, and switch themes — all with zero backend. All data persists in the browser via `localStorage`.

---

## Table of Contents

- [Features](#features)
- [Tech Stack & External Modules](#tech-stack--external-modules)
- [Installation & Running](#installation--running)
- [Available Scripts](#available-scripts)
- [File Structure](#file-structure)
- [Constants](#constants)
- [Custom Hooks](#custom-hooks)
- [CSS Architecture](#css-architecture)
- [Components Reference](#components-reference)
  - [UI Components](#ui-components)
  - [Layout Components](#layout-components)
  - [View Components](#view-components)
- [Data Shapes](#data-shapes)
- [How to Make Changes](#how-to-make-changes)

---

## Features

- **Dashboard** — Overview stats (total projects, active tasks, budget) and recent project cards
- **Projects Table** — Expandable rows showing task breakdown and budget roll-up per project
- **Create Project** — Form with inline task builder and a live budget summary panel
- **Settings** — Light/dark theme toggle, 6 accent colour presets, data export/import/reset
- **Responsive** — Collapsible sidebar on desktop; slide-in overlay menu on mobile
- **Persistent** — All state saved to `localStorage`; survives page refresh with no backend

---

## Tech Stack & External Modules

| Package | Version | Purpose |
|---|---|---|
| `react` | ^19.2.4 | UI library |
| `react-dom` | ^19.2.4 | DOM renderer |
| `react-scripts` | 5.0.1 | CRA build toolchain (webpack, Babel, ESLint, Jest) |
| `lucide-react` | ^0.575.0 | Tree-shakeable SVG icon components |
| `@testing-library/react` | ^16.3.2 | Component testing utilities |
| `@testing-library/jest-dom` | ^6.9.1 | Custom Jest matchers for the DOM |
| `@testing-library/user-event` | ^13.5.0 | Simulates real user interactions in tests |
| `web-vitals` | ^2.1.4 | Core Web Vitals measurement |

**Tailwind CSS** is loaded via CDN in `public/index.html` (v2.2.19) — no PostCSS build step is required:

```html
<link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet" />
```

> ⚠️ **CDN Tailwind limitation:** the full stylesheet (~3 MB uncompressed) is loaded on every page load and unused classes cannot be purged. For production, migrate to the Tailwind CLI or PostCSS plugin (see [How to Make Changes](#how-to-make-changes)).

---

## Installation & Running

**Prerequisites:** Node.js ≥ 18 and npm ≥ 9.

```bash
# 1. Clone the repository
git clone <repo-url>
cd my-workspace

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app opens automatically at `http://localhost:3000`. Hot reload is enabled — edits appear instantly without losing application state.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Runs the app in development mode at `http://localhost:3000` |
| `npm run build` | Produces an optimised production bundle in `/build` |
| `npm test` | Launches Jest in interactive watch mode |
| `npm run eject` | Permanently exposes the CRA webpack/Babel config (irreversible) |

---

## File Structure

```
my-workspace/
├── public/
│   └── index.html              # HTML shell; Tailwind CDN link lives here
├── src/
│   ├── App.js                  # Root component — state, routing, project CRUD
│   ├── App.css                 # Unused CRA default — safe to delete
│   ├── index.js                # ReactDOM entry point
│   ├── index.css               # Global CSS: variables consumers, .btn-primary, .sidebar-transition
│   │
│   ├── constants/
│   │   └── index.js            # DEFAULT_SETTINGS, CATEGORIES
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js  # Persistent state hook (drop-in useState replacement)
│   │
│   └── components/
│       ├── ui/                 # Stateless, reusable primitive components
│       │   ├── Card.jsx
│       │   ├── Badge.jsx
│       │   └── ListIcon.jsx
│       │
│       ├── layout/             # App shell: sidebar, navigation, headers
│       │   ├── Sidebar.jsx
│       │   ├── NavItem.jsx
│       │   ├── NavGroup.jsx
│       │   ├── MobileHeader.jsx
│       │   └── AppHeader.jsx
│       │
│       └── views/              # Full-page views rendered by App.js routing
│           ├── DashboardView.jsx
│           ├── ProjectsView.jsx
│           ├── CreateProjectView.jsx
│           └── SettingsView.jsx
├── package.json
└── README.md
```

---

## Constants

**File:** `src/constants/index.js`

### `DEFAULT_SETTINGS`

Written to `localStorage` on first run. Only affects new visitors or users who have cleared their data.

```js
{
  theme: 'light',         // 'light' | 'dark'
  accentColor: '#4318ff', // Any valid hex colour string
  currency: 'USD',        // Reserved — not yet wired to number formatting
  notifications: true,    // Reserved — not yet implemented
  defaultTag: 'Work'      // Pre-selected category tag on the Create form
}
```

### `CATEGORIES`

The ordered list of project category tags used across the app (form dropdown, badge colours, filtering).

```js
['Work', 'Personal', 'Side Hustle', 'Health', 'Finance']
```

---

## Custom Hooks

### `useLocalStorage(key, initialValue)`

**File:** `src/hooks/useLocalStorage.js`

A drop-in replacement for `useState` that reads from and writes to `localStorage` automatically.

| Parameter | Type | Description |
|---|---|---|
| `key` | `string` | The `localStorage` key to read/write |
| `initialValue` | `any` | Value used when the key does not yet exist in storage |

**Returns:** `[value, setValue]` — identical API to `useState`.

```js
const [projects, setProjects] = useLocalStorage('zenith_projects', []);
```

**How it works:**
- State is initialised synchronously from `localStorage` inside the `useState` lazy initialiser (no flash of default content)
- A `useEffect` writes back to `localStorage` on every state change
- Parse/stringify errors are caught silently; falls back to `initialValue`

**Storage keys used by the app:**

| Key | Stores |
|---|---|
| `zenith_projects` | `Project[]` — all project objects |
| `zenith_settings` | `Settings` — the full settings object |

---

## CSS Architecture

Styling is layered across three sources, applied in this order of precedence:

### 1. Tailwind CSS (CDN) — utility classes

Applied directly in JSX `className` props throughout all components. No `tailwind.config.js` is present; the complete Tailwind v2 stylesheet is loaded from the CDN in `public/index.html`.

### 2. CSS Custom Properties (design tokens) — theming

Defined as inline `style` props on the root `<div>` in `App.js` and consumed everywhere with `var(--name)`. Changing the theme is a single React re-render that replaces all variable values simultaneously.

| Variable | Light | Dark | Usage |
|---|---|---|---|
| `--accent` | *(user selected)* | *(user selected)* | Buttons, active states, progress bars |
| `--bg-main` | `#f4f7fe` | `#0b1437` | Page background |
| `--bg-card` | `#ffffff` | `#111c44` | Card and sidebar backgrounds |
| `--text-main` | `#2b3674` | `#ffffff` | Headings and body text |
| `--text-muted` | `#707eae` | `#a3b1cc` | Labels, placeholders, secondary text |
| `--border` | `#e0e5f2` | `#1b254b` | All borders and dividers |

### 3. `src/index.css` — global named classes

| Class / Selector | Description |
|---|---|
| `body` | Resets margin, sets system font stack, applies `--bg-main` and `--text-main`, smooth colour transition |
| `.dark-theme` | Applied to the root wrapper in dark mode; ensures the full viewport background is covered |
| `.sidebar-transition` | Animates `width` and `transform` on sidebar collapse/expand |
| `.btn-primary` | Primary CTA button style — background uses `--accent`, white text |
| `.btn-primary:hover` | Slight opacity reduction on hover |
| `input, select` | Global form element reset: transparent background, themed border, inherits text colour |

> **Rule:** `index.css` is for global rules only. Component-specific styles belong in the component file as Tailwind classes or inline styles.

---

## Components Reference

### UI Components

#### `Card` — `src/components/ui/Card.jsx`

Themed container with a rounded border and subtle shadow. Used as the building block for every content panel.

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `node` | — | Content rendered inside the card |
| `className` | `string` | `""` | Additional Tailwind classes merged onto the card wrapper |

```jsx
<Card className="flex items-center gap-4">
  ...
</Card>
```

---

#### `Badge` — `src/components/ui/Badge.jsx`

Small pill label for project category tags.

| Prop | Type | Description |
|---|---|---|
| `children` | `string` | Tag text; drives the colour lookup |

Built-in colour map:

| Value | Colour |
|---|---|
| `Work` | Blue |
| `Personal` | Green |
| `Side Hustle` | Purple |
| *(anything else)* | Grey (default) |

---

#### `ListIcon` — `src/components/ui/ListIcon.jsx`

Inline SVG list icon. Exists because the `List` export from the installed version of `lucide-react` was unavailable.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number` | `24` | Width and height in pixels |

---

### Layout Components

#### `Sidebar` — `src/components/layout/Sidebar.jsx`

Left-hand navigation panel. Composes `NavItem` and `NavGroup`. On desktop it collapses to an icon-only strip; on mobile it overlays the full viewport.

| Prop | Type | Description |
|---|---|---|
| `sidebarOpen` | `boolean` | Expanded (`w-72`) vs. collapsed (`w-20`) |
| `setSidebarOpen` | `function` | Toggles `sidebarOpen` |
| `mobileMenuOpen` | `boolean` | Whether the mobile overlay is visible |
| `currentPath` | `string` | Active route; passed to nav items for active styling |
| `navigate` | `function(path)` | Changes the active route |

---

#### `NavItem` — `src/components/layout/NavItem.jsx`

A single navigation button.

| Prop | Type | Description |
|---|---|---|
| `icon` | `node` | Lucide icon element (omit for sub-items) |
| `label` | `string` | Text label (hidden when sidebar is collapsed) |
| `active` | `boolean` | Applies accent-coloured background |
| `isSubItem` | `boolean` | Adds left padding for indented child items |
| `expanded` | `boolean` | Whether the sidebar is in expanded mode |
| `onClick` | `function` | Click handler |

---

#### `NavGroup` — `src/components/layout/NavGroup.jsx`

A collapsible section that wraps one or more `NavItem` children.

| Prop | Type | Description |
|---|---|---|
| `icon` | `node` | Icon for the group header button |
| `label` | `string` | Group header text |
| `children` | `node` | `NavItem` elements shown when the group is open |
| `expanded` | `boolean` | Whether the sidebar is in expanded mode |
| `active` | `boolean` | True when any child route is currently active; initialises the group open |

---

#### `MobileHeader` — `src/components/layout/MobileHeader.jsx`

Fixed top bar, visible only on screens narrower than `lg` (< 1024 px). Contains the Zenith logo and the hamburger/close toggle.

| Prop | Type | Description |
|---|---|---|
| `mobileMenuOpen` | `boolean` | Controls which icon (hamburger vs. X) is shown |
| `setMobileMenuOpen` | `function` | Toggles the mobile sidebar overlay |

---

#### `AppHeader` — `src/components/layout/AppHeader.jsx`

Top header inside the main content area. Shows the current page title, the light/dark toggle, and the "New Project" button.

| Prop | Type | Description |
|---|---|---|
| `currentPath` | `string` | Rendered as the page title (capitalised, hyphens replaced with spaces) |
| `settings` | `object` | Read for `settings.theme` to pick the correct toggle icon |
| `toggleTheme` | `function` | Flips between `'light'` and `'dark'` |
| `navigate` | `function(path)` | Called by the "New Project" button with `'create'` |

---

### View Components

Views are full-page components swapped in by `App.js` based on the value of `currentPath`. Private sub-components are co-located in the same file — they are not exported and should not be imported elsewhere.

#### `DashboardView` — `src/components/views/DashboardView.jsx`

**Route:** `'dashboard'`

| Prop | Type | Description |
|---|---|---|
| `stats` | `{ totalProjects, activeTasks, totalBudget }` | Pre-computed by `useMemo` in `App.js` |
| `projects` | `Project[]` | All projects (first 6 shown in the grid) |
| `navigate` | `function(path)` | Used by the empty-state "Get Started" button |

Private sub-components:
- **`StatCard`** `({ iconBg, iconColor, icon, label, value })` — one of the three KPI tiles at the top
- **`ProjectCard`** `({ project })` — a single project preview card in the Recent Workspaces grid

---

#### `ProjectsView` — `src/components/views/ProjectsView.jsx`

**Route:** `'projects'`

| Prop | Type | Description |
|---|---|---|
| `projects` | `Project[]` | All projects to list in the table |
| `onDelete` | `function(id)` | Deletes a project by `id` |
| `onUpdate` | `function(id, updated)` | Merges a partial update into a project (edit button not yet wired) |

Private sub-components:
- **`ProjectRow`** `({ project, isExpanded, onToggle, onDelete })` — one table row with collapse toggle and action buttons
- **`ProjectExpandedRow`** `({ project })` — the collapsible detail panel spanning all columns (task list + budget roll-up)
- **`TaskItem`** `({ task })` — a single read-only task line inside the expanded row

---

#### `CreateProjectView` — `src/components/views/CreateProjectView.jsx`

**Route:** `'create'`

| Prop | Type | Description |
|---|---|---|
| `onAdd` | `function(project)` | Called with the completed project object on successful submit |
| `onCancel` | `function` | Navigates away without saving (goes to `'dashboard'`) |

Private sub-components:
- **`TaskInput`** `({ task, index, onUpdate, onRemove })` — one editable task row (name, cost, active toggle, delete)

---

#### `SettingsView` — `src/components/views/SettingsView.jsx`

**Route:** `'settings'`

| Prop | Type | Description |
|---|---|---|
| `settings` | `object` | The current settings object from `useLocalStorage` |
| `setSettings` | `function` | Replaces the entire settings object (automatically persisted) |

---

## Data Shapes

### Project

```js
{
  id: 1712345678901,                    // number — Date.now() at creation
  createdAt: "2024-04-05T12:34:56.789Z",// ISO 8601 string
  name: "Website Redesign",             // string
  tag: "Work",                          // one of CATEGORIES
  budget: "10000",                      // string (from form input)
  description: "...",                   // string
  tasks: [                              // Task[]
    { name: "Initial Planning", cost: "500", active: true }
  ]
}
```

### Task

```js
{
  name: "Design Mockups", // string
  cost: "1500",           // string (from form input)
  active: true            // boolean — true = active/in-progress, false = complete/inactive
}
```

### Settings

```js
{
  theme: "light",         // "light" | "dark"
  accentColor: "#4318ff", // hex colour string
  currency: "USD",        // string
  notifications: true,    // boolean
  defaultTag: "Work"      // string — one of CATEGORIES
}
```

---

## How to Make Changes

### Add a new page / route

1. Create `src/components/views/MyView.jsx` and export a default component.
2. Import it in `src/App.js`.
3. Add a conditional render block:
   ```jsx
   {currentPath === 'my-view' && <MyView />}
   ```
4. Add a `NavItem` entry in `src/components/layout/Sidebar.jsx`:
   ```jsx
   <NavItem
     icon={<MyIcon size={22} />}
     label="My Page"
     active={currentPath === 'my-view'}
     expanded={sidebarOpen}
     onClick={() => navigate('my-view')}
   />
   ```

### Add a new project category

1. Append the string to `CATEGORIES` in `src/constants/index.js`.
2. Add a colour entry to the `colors` map in `src/components/ui/Badge.jsx`:
   ```js
   Finance: 'bg-yellow-100 text-yellow-700',
   ```

### Change the accent colour palette

Edit the colour array in `src/components/views/SettingsView.jsx`:

```jsx
{['#4318ff', '#0070f3', '#7928ca', '#ff0080', '#f5a623', '#27ae60'].map(color => ...)}
```

Add, remove, or replace hex values. The selected colour is applied immediately via the `--accent` CSS variable on the root element.

### Change the default theme or settings

Edit `DEFAULT_SETTINGS` in `src/constants/index.js`. This only affects first-time visitors — returning users load their saved settings from `localStorage`.

### Add a global CSS utility

Add the rule to `src/index.css` and use CSS variables so it adapts to both themes automatically:

```css
.my-class {
  border-color: var(--border);
  color: var(--text-muted);
}
```

### Use a new Lucide icon

All icons are tree-shakeable. Import only what you need:

```js
import { Rocket } from 'lucide-react';
```

Browse all available icons at [lucide.dev/icons](https://lucide.dev/icons/).

### Upgrade Tailwind from CDN to a proper build step

The CDN approach loads every Tailwind class (~3 MB) regardless of what the app uses. To enable class purging:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init
```

In `tailwind.config.js`:
```js
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [],
};
```

In `src/index.css` (top):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Remove the CDN `<link>` from `public/index.html`.

### Extend the project data shape

The project object is assembled in `App.js` (`addProject`) and read throughout the view components. To add a new field:

1. Add it to the form state in `CreateProjectView.jsx`.
2. Collect it in `handleSubmit` when calling `onAdd(...)`.
3. Display it wherever needed in `ProjectsView.jsx` or `DashboardView.jsx`.

Existing `localStorage` entries will not have the new field — handle this with a fallback (`project.newField ?? defaultValue`) anywhere you read it.
