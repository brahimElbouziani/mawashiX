This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Admin panel

`/admin` lists each page opened: time, page, source, device, approximate location, time on page and contact clicks. It sets no visitor cookie and never stores IP addresses. Visitor codes change every day, and visits are deleted after 90 days.

To turn it on in Vercel:

1. In the project, open **Storage** and connect an **Upstash Redis** database. This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
2. In **Settings → Environment Variables**, add `ADMIN_PASSWORD` (12 characters minimum) and `ADMIN_SESSION_SECRET` (`openssl rand -hex 32`).
3. Redeploy.

Until this is done, the public site works normally and no visits are recorded.

The site is behind Cloudflare, so the country works by default. For the city, enable the **Add visitor location headers** managed transform in Cloudflare.

Locally, set `ANALYTICS_FILE=.data/visits.jsonl` in `.env.local` instead of a database.
