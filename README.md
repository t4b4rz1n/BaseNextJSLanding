# Base Landing Next.js

A modern base template for creating landing pages with Next.js 16, Tailwind CSS 4, and DaisyUI.

## Features

- **Next.js 16** - App Router + Turbopack
- **Tailwind CSS 4** + **DaisyUI 5**
- **Theme Switching** - Light/Dark mode
- **API Client** - Axios with hooks
- **Framer Motion** - Animations
- **RTL Support** - Ready for Persian/Arabic
- **SEO** - Sitemap, robots.txt, metadata

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   ├── loading.tsx     # Loading state
│   ├── error.tsx       # Error boundary
│   ├── not-found.tsx   # 404 page
│   ├── sitemap.ts      # SEO sitemap
│   ├── robots.ts       # SEO robots
│   └── globals.css     # Theme colors
├── components/
│   ├── layout/         # Header, Footer
│   └── ui/             # ThemeToggle
├── hooks/              # useApi
├── lib/api/            # Axios client
├── providers/          # ThemeProvider
├── types/              # TypeScript types
└── constants/          # App constants
```

## Customization

**Colors:** Edit `src/app/globals.css` (--color-light-_ / --color-dark-_)

**RTL:** Change `dir="ltr"` to `dir="rtl"` and `lang="en"` to `lang="fa"` in layout.tsx

**API:** Set `NEXT_PUBLIC_API_URL` in .env.local

## Scripts

```bash
npm run dev      # Development
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint
```
