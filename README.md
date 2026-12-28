# SPEED STICK DESIGNS corporate site

Next.js (App Router), TypeScript, Tailwind CSS 4, Framer Motion.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

Copy `.env.example` to `.env.local` to set the public URL. Search engines are blocked until
`SITE_INDEXABLE=true`.

Content decisions and missing material: [docs/stage-1-2.md](docs/stage-1-2.md).

`src/app/[section]/page.tsx` serves holding pages for routes that are not built yet.
