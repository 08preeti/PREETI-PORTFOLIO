# PANELVERSE Frontend

Interactive client interface for **PANELVERSE** — the creative developer portfolio for Preeti Chikkali.

## Technology Stack
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Motion & Interaction**: GSAP and Framer Motion
- **Icons**: Lucide React
- **API Client**: Axios

## Architecture & Directory Structure
```
frontend/
├── public/                 # Static assets, fonts, icons
├── src/
│   ├── app/                # Next.js App Router (layout, page, global css)
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/         # Reusable UI components
│   │   ├── layout/         # Header/Navbar, Footer
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   └── ui/             # Reusable primitives
│   ├── lib/                # API client, utility functions
│   │   ├── api.ts
│   │   └── utils.ts
│   └── types/              # Shared TypeScript definitions
│       └── index.ts
├── .env.example            # Environment variables template
├── next.config.mjs         # Next.js configuration
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts      # Custom Tailwind theme configuration
└── tsconfig.json
```

## Available Scripts

- `npm run dev`: Runs the development server at `http://localhost:3000`.
- `npm run build`: Compiles the optimized production build.
- `npm start`: Runs the built production application.
- `npm run lint`: Runs ESLint code quality checks.

## Environment Variables (.env.local)
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
- `NEXT_PUBLIC_API_URL`: Base URL of the backend API (defaults to `http://localhost:5000/api`)
- `NEXT_PUBLIC_SITE_URL`: Frontend URL (defaults to `http://localhost:3000`)
