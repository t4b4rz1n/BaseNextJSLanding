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

**Colors & Styling:** Customize Tailwind CSS variables in `src/app/globals.css` (look for `--color-light-*` and `--color-dark-*`).

**RTL Support:** To toggle RTL mode, change `dir="ltr"` to `dir="rtl"` and `lang="en"` to `lang="fa"` inside `src/app/layout.tsx`.

**Theme Switching:** Fully supports 5 pre-configured DaisyUI themes: `light`, `dark`, `cyberpunk`, `forest`, and `night`.

---

## Environment Variables

Copy `.env.example` to create a `.env.local` file:
```bash
cp .env.example .env.local
```

Configurable variables:
- `NEXT_PUBLIC_API_URL` - Base backend API URL (default: `http://localhost:8000`)
- `NEXT_PUBLIC_API_TIMEOUT` - Timeout in milliseconds for Axios calls (default: `30000`)

---

## Scripts

```bash
npm run dev      # Run local development server
npm run build    # Compile production standalone build
npm run start    # Start the production build server locally
npm run lint     # Run ESLint validation
```

---

## Docker Deployment

The template includes a highly optimized multi-stage `Dockerfile` leveraging Next.js standalone output to keep the final container size around ~100MB.

### 1. Build the Docker Image
```bash
docker build -t base-landing-nextjs .
```

### 2. Run the Container
```bash
docker run -p 3000:3000 base-landing-nextjs
```
The application will be accessible at `http://localhost:3000`.

