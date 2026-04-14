# Ankit Pachauri — Portfolio (Next.js)

Production-ready personal portfolio for a Data Engineer transitioning into Data Science / AI Engineering.

## Tech

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons
- Dark/Light mode via `next-themes`
- Deployment: Vercel

## Getting started (local)

### 1) Install Node.js

Install **Node.js LTS** (includes `node`, `npm`, `npx`). Verify:

```bash
node -v
npm -v
```

### 2) Install dependencies

```bash
npm install
```

### 3) Run the dev server

```bash
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Copy the example file and adjust values:

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_SITE_URL`: used for sitemap/metadata base.

## Updating your content

Most content lives in:

- `src/data/portfolio.ts`

Resume download/preview file:

- `public/resume.pdf`

## Contact form

The form posts to `POST /api/contact`, which currently **logs to server console** and returns success (deployable without secrets).

To make it send emails in production, integrate an email provider (e.g., Resend/Nodemailer) inside:

- `src/app/api/contact/route.ts`

## Deploy (Vercel)

1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Set `NEXT_PUBLIC_SITE_URL` to your domain in Vercel project env vars.
4. Deploy.

## Folder structure

```
ankit-portfolio/
  public/
    resume.pdf
    icon.svg
  src/
    app/
      api/contact/route.ts
      layout.tsx
      page.tsx
      globals.css
      manifest.ts
      robots.ts
      sitemap.ts
    components/
      navbar.tsx
      theme-provider.tsx
      theme-toggle.tsx
      sections/
        about.tsx
        blog.tsx
        contact.tsx
        experience.tsx
        footer.tsx
        hero.tsx
        projects.tsx
        resume.tsx
        skills.tsx
        testimonials.tsx
      ui/
        badge.tsx
        button.tsx
        container.tsx
        reveal.tsx
        section-heading.tsx
    data/
      portfolio.ts
    lib/
      cn.ts
```

