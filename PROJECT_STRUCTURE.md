# Bufftech Solutions Project Structure

This project is a single-page React landing website built with Vite. It has no backend, no routing library, and no UI framework. The site is organized around React components, a central content file, reusable hooks, inline SVG icons, and one global stylesheet.

## Application Flow

When you run `npm run dev`, Vite starts the development server and loads the app in this order:

```text
index.html
└── /src/main.jsx
    ├── imports global CSS from src/styles/index.css
    └── mounts <App /> into #root
        └── renders the page sections as React components
```

## Root-Level Files

### `package.json`

Defines the project metadata, npm scripts, dependencies, and dev dependencies.

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.
- `react` and `react-dom` power the UI.
- `vite` and `@vitejs/plugin-react` provide the build tooling and React support.

### `package-lock.json`

Locks the exact dependency versions installed by npm. This helps keep installs consistent across machines.

### `vite.config.js`

Configures Vite to use the React plugin:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

### `index.html`

The HTML shell for the React app.

It sets:

- Page language
- Responsive viewport
- Meta description
- Page title
- Inter font loading
- The `<div id="root"></div>` mount point
- The script entry: `/src/main.jsx`

### `.gitignore`

Prevents generated or local-only files from being committed, including:

- `node_modules/`
- `dist/`
- `.DS_Store`
- `*.local`

## `src/` Directory

The `src/` folder contains all application source code.

```text
src/
├── App.jsx
├── main.jsx
├── assets/
│   └── official logo.svg
├── components/
│   ├── About.jsx
│   ├── AnchorLink.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Services.jsx
│   └── ValueProposition.jsx
├── data/
│   └── content.js
├── hooks/
│   ├── useMobileNav.js
│   └── useSmoothScroll.js
├── icons/
│   └── index.jsx
└── styles/
    └── index.css
```

## Entry Files

### `src/main.jsx`

This is the React entry point.

It imports:

- `StrictMode` from React
- `createRoot` from React DOM
- The root `App` component
- The global stylesheet

It then renders `<App />` into the `#root` element from `index.html`.

### `src/App.jsx`

This is the top-level page composition component.

It renders the site in this order:

```text
Header
main
├── Hero
├── Services
├── ValueProposition
└── About
Footer
```

This file controls the main page structure but does not hold much content itself.

## Content

### `src/data/content.js`

This is the main source of truth for the website text and configuration.

It exports:

- `SITE`: company name, tagline, phone number, WhatsApp link, and location.
- `NAV_LINKS`: header navigation links.
- `HERO`: hero headline, subheadline, and CTA buttons.
- `SERVICES`: service section title, subtitle, service groups, and service items.
- `VALUE_PROPOSITION`: the "Why Bufftech Solutions" cards.
- `ABOUT`: about section copy and stats.
- `FOOTER`: footer description, WhatsApp CTA label, and copyright.

Most copy changes should happen in this file instead of directly inside components.

## Components

### `src/components/Header.jsx`

Renders the sticky site header.

It includes:

- Logo or brand area
- Desktop navigation
- "Get Free Quote" CTA button
- Mobile hamburger button
- Mobile navigation drawer

It uses:

- `NAV_LINKS` and `SITE` from `content.js`
- `useMobileNav` for mobile menu behavior
- `AnchorLink` for smooth scrolling links

### `src/components/Hero.jsx`

Renders the hero section.

It includes:

- Headline: "Smart Security. Stronger Business."
- Subheadline
- "Explore Services" primary button
- "Talk to an Expert" outline button

All text comes from the `HERO` object in `content.js`.

### `src/components/Services.jsx`

Renders the services section with two major service groups:

- Smart Security & Surveillance
- Enterprise IT Solutions

It contains two internal helper components:

- `ServiceCard`: renders one service group.
- `ServiceItem`: renders one individual service row with an icon, title, and description.

The section maps over `SERVICES.groups` from `content.js`, so adding or editing services is data-driven.

### `src/components/ValueProposition.jsx`

Renders the "Why Bufftech Solutions" section.

It maps over `VALUE_PROPOSITION.items` and creates four value cards:

- Expert Team
- Proven Solutions
- Fast Response
- Measurable Results

Each card uses an icon from `src/icons/index.jsx`.

### `src/components/About.jsx`

Renders the About Us section.

It includes:

- Section label
- Section title
- Company description
- Stats grid

The current stats are:

- `10+` Years Experience
- `100+` Projects Delivered
- `24/7` Support Available
- `100%` Client Focused

### `src/components/Footer.jsx`

Renders the footer and contact area.

It includes:

- Company name
- Tagline
- Footer description
- Phone link
- Location
- WhatsApp CTA button
- Copyright

It uses phone, location, and WhatsApp configuration from `SITE`.

### `src/components/AnchorLink.jsx`

A reusable link component for in-page anchor navigation.

It wraps a normal `<a>` tag and uses `useSmoothScroll` so links like `#services`, `#about`, and `#contact` scroll smoothly and account for the sticky header height.

It also accepts an optional `onNavigate` callback, which is used by the mobile nav to close the drawer after a link is clicked.

## Hooks

### `src/hooks/useMobileNav.js`

Controls mobile navigation state and behavior.

It handles:

- Opening and closing the mobile menu
- Toggling the menu from the hamburger button
- Locking body scroll while the mobile menu is open
- Closing the menu when `Escape` is pressed
- Closing the menu automatically when the viewport reaches desktop width
- Returning focus to the menu toggle after closing with `Escape`

### `src/hooks/useSmoothScroll.js`

Handles smooth scrolling to page sections.

It:

- Reads the CSS `--header-height` value
- Calculates an offset so sections are not hidden behind the sticky header
- Smooth-scrolls to anchors like `#services`, `#about`, and `#contact`
- Scrolls to the top when the link target is `#`

## Icons

### `src/icons/index.jsx`

Contains accessible inline SVG icon components.

Examples include:

- CCTV
- Lock
- Intercom
- Shield
- Consulting
- Cloud
- Microsoft 365
- Identity
- Server
- Phone
- Location
- WhatsApp

It also contains an `ICON_MAP` object that connects string keys from `content.js` to React icon components.

For example, a service item can specify:

```js
icon: "cloud"
```

Then `ServiceIcon` finds and renders the matching cloud SVG component.

## Styles

### `src/styles/index.css`

This file controls the full visual design of the site.

It includes:

- CSS custom properties for brand colors, spacing, typography, radii, and transitions
- Base reset styles
- Shared utility classes like `.container`, `.btn`, `.section-title`, and `.section-label`
- Header and navigation styles
- Hero styles
- Services layout
- Value proposition grid
- About section layout
- Footer styles
- Responsive breakpoints

The design uses:

- Primary color: `#023a7f`
- White backgrounds
- Light gray section backgrounds
- Subtle borders
- Clean typography
- Generous whitespace

## Assets

### `src/assets/official logo.svg`

Contains the official Bufftech Solutions logo asset.

This file can be imported into React components, used as an image source, or referenced as a favicon depending on the final implementation.

## Generated and Ignored Folders

### `node_modules/`

Contains installed npm packages. This folder is generated by `npm install` and should not be edited manually.

### `dist/`

Created by `npm run build`. This is the production-ready output that can be deployed.

### `.git/`

Stores Git history and repository metadata.

## How Data Flows

```text
content.js
├── Header
├── Hero
├── Services
├── ValueProposition
├── About
└── Footer

icons/index.jsx
├── Services
├── ValueProposition
└── Footer

hooks/useMobileNav.js
└── Header

hooks/useSmoothScroll.js
└── AnchorLink

styles/index.css
└── all components
```

## Common Edits

| Task | File to edit |
| --- | --- |
| Change company phone number | `src/data/content.js` |
| Change WhatsApp link | `src/data/content.js` |
| Change service copy | `src/data/content.js` |
| Add a service item | `src/data/content.js` and possibly `src/icons/index.jsx` |
| Change colors or spacing | `src/styles/index.css` |
| Change page order | `src/App.jsx` |
| Change header behavior | `src/components/Header.jsx` or `src/hooks/useMobileNav.js` |
| Change smooth scrolling behavior | `src/hooks/useSmoothScroll.js` |
| Add a new section | Add a component in `src/components/`, then import it in `src/App.jsx` |

## Summary

The project is separated into clear responsibilities:

- `content.js` controls what the site says.
- `components/` controls the visible page structure.
- `hooks/` controls reusable interaction behavior.
- `icons/` controls inline SVG icon components.
- `styles/index.css` controls how everything looks.
- `assets/` stores brand assets like the official logo.

This keeps the landing page easy to maintain, extend, and redesign.
