<div align="center">
  <img src="public/assets/branding/kasra-avatar.webp" alt="KasraDev avatar" width="148" />
  <h1>KasraDev — Interactive Portfolio</h1>
  <p><strong>A personal portfolio for Kasra (KasraDev), showcasing web design, development, and interactive web experiments.</strong></p>
  <p>
    <a href="https://kasradev.ir">Portfolio</a> ·
    <a href="https://github.com/KasraDev404">GitHub</a> ·
    <a href="https://t.me/KasraD3v">Telegram</a> ·
    <a href="https://www.linkedin.com/in/KasraD3v/">LinkedIn</a>
  </p>

  [![GitHub stars](https://img.shields.io/github/stars/KasraDev404/KasraPortfolio?style=flat&logo=github)](https://github.com/KasraDev404/KasraPortfolio/stargazers)
  [![Forks](https://img.shields.io/github/forks/KasraDev404/KasraPortfolio?style=flat&logo=github)](https://github.com/KasraDev404/KasraPortfolio/network/members)
  [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
  [![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
</div>

---

## About

This repository contains the source code for the **KasraDev** personal portfolio. It is built as an interactive, responsive experience rather than a static résumé page, with a 3D keyboard, motion-led sections, project showcases, and direct contact options.

| | |
|---|---|
| **Name** | Kasra / KasraDev |
| **GitHub** | [@KasraDev404](https://github.com/KasraDev404) |
| **Telegram** | [@KasraD3v](https://t.me/KasraD3v) |
| **Email** | [KasraD3v@gmail.com](mailto:KasraD3v@gmail.com) |
| **Portfolio URL** | [kasradev.ir](https://kasradev.ir) |

## Features

- **Interactive 3D keyboard** — keyboard keys represent the technologies and skills configured in the project; visitors can interact with the keys to explore them.
- **Motion and transitions** — animated reveals, hover states, and scrolling effects using GSAP and Motion.
- **Portfolio sections** — hero, experience, skills, projects, blog, and contact sections.
- **Telegram-first project enquiries** — the contact form validates a name, email, and project description, then opens a pre-filled message addressed to [@KasraD3v](https://t.me/KasraD3v). The visitor must press **Send** in Telegram; the website does not send messages automatically.
- **Optional realtime client features** — live cursors, online presence, and visitor chat can be enabled when a compatible WebSocket backend is configured.
- **Responsive layout** — designed to work across desktop, tablet, and mobile screens.
- **Light and dark themes** — theme switching is included.
- **SEO metadata** — page metadata and Person structured data are populated from the central site configuration.
- **Live repository stars** — the header reads `stargazers_count` from the GitHub repository configured in `src/data/config.ts`. The value is cached and refreshed on a five-minute interval.

> **Skills accuracy:** The keyboard is populated from `src/data/constants.ts`. Review that list and its descriptions before publishing so it reflects only technologies and skills you want to present publicly.

## Tech stack

| Area | Technologies |
|---|---|
| Framework | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS, Sass, Radix UI-based components |
| Motion | GSAP, Motion |
| 3D | Three.js, React Three Fiber, `@chibi3d/runtime` |
| Realtime client | Socket.IO Client |
| Validation | Zod |
| Content | MDX, `next-mdx-remote`, `gray-matter` |

## Getting started

### Requirements

- Node.js `>=20.9.0`
- pnpm `11.20.0` (the package manager version is pinned in `package.json`)

### Install and run

```bash
git clone https://github.com/KasraDev404/KasraPortfolio.git
cd KasraPortfolio
corepack enable
corepack prepare pnpm@11.20.0 --activate
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

The Telegram contact form does not require an API key or backend. It opens a pre-filled draft using the Telegram username in the site configuration.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_WS_URL` | No | WebSocket backend URL for live cursors, presence, and chat. Leave empty to disable realtime features. |
| `UMAMI_DOMAIN` | No | Full Umami script URL. |
| `UMAMI_SITE_ID` | No | Umami website ID for analytics. |
| `UMAMI_DEPLOY_SITE_ID` | No | Umami site ID used by the optional deployment-host collection endpoint. |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics measurement ID. |
| `NEXT_PUBLIC_PROMO_URL` | No | Optional promotional toast destination URL. |
| `NEXT_PUBLIC_PROMO_TEXT` | No | Optional promotional toast text. |
| `NEXT_PUBLIC_PROMO_TITLE` | No | Optional promotional toast title. |
| `NEXT_PUBLIC_PROMO_ICON` | No | Optional promotional toast icon. |
| `RESEND_API_KEY` | No | Legacy email API route only; it is not used by the Telegram contact form. |

## Personalization

Most public identity and external links are centralized in [`src/data/config.ts`](src/data/config.ts). This file controls the site title, description, author, email, canonical site URL, GitHub account/repository, and social links.

The GitHub star counter is configured as:

```ts
githubUsername: "KasraDev404",
githubRepo: "KasraPortfolio",
```

The server fetches the repository's public GitHub API endpoint:

```text
https://api.github.com/repos/KasraDev404/KasraPortfolio
```

The displayed number comes from the repository's actual `stargazers_count`, not a hard-coded value. It is cached for five minutes. Clicking the counter opens the same repository.

Other content to review before launch:

| File | Purpose |
|---|---|
| `src/data/constants.ts` | Keyboard skills and their descriptions |
| `src/data/projects.tsx` | Project cards and project information |
| `src/components/sections/experience.tsx` | Experience section content |
| `src/content/blogs/` | Blog posts |
| `public/assets/` | Images, avatars, icons, and other visual assets |

## Contact flow

The contact form collects a name, email address, and project/collaboration details. After validation, the site creates a Persian or English message and opens [@KasraD3v on Telegram](https://t.me/KasraD3v) with that text pre-filled. The visitor reviews the message and sends it from Telegram. If the browser blocks the new tab, a fallback link appears below the form.

This is a client-side handoff: the form does **not** silently send a Telegram message, store submissions, or require a Telegram bot token.

## Optional realtime features

The portfolio includes a client integration for live cursors, online presence, and visitor chat. These features require a compatible external WebSocket backend. Set `NEXT_PUBLIC_WS_URL` to that service's URL to enable the client connection. The backend itself is not included in this repository; without the variable, the rest of the portfolio remains usable.

## Quality checks

Run the available checks before publishing changes:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Deployment

The project can be deployed to [Vercel](https://vercel.com):

1. Push the repository to GitHub.
2. Import `KasraDev404/KasraPortfolio` in Vercel.
3. Add any optional environment variables needed for analytics or realtime features.
4. Deploy. Subsequent pushes to the connected branch can trigger deployments.

## Credits and license

This customized portfolio is based on the open-source 3D portfolio project by [Naresh Khatri](https://github.com/Naresh-Khatri/3d-portfolio). The original MIT license and its copyright notice are retained in [`LICENSE`](LICENSE). KasraDev branding and custom content in this repository are maintained separately from the original project attribution.
