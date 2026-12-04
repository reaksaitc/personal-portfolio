# Portfolio — local preparation

This working copy was obtained from Din-Rasy's `portfolio_V2` template. Its original identity, styling, copyright notice, and interactive features remain in place during Phase 0. Template reuse permission still needs confirmation; no template license was found locally.

Read the [Phase 0 inspection and preparation report](docs/phase-0-preparation.md) for architecture, validation results, known issues, backup details, and the completed independent local Git setup.

From PowerShell in `D:\personal_portfolio`:

```powershell
npm.cmd ci --cache .npm-cache
npm.cmd run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000. Stop the server with **Ctrl+C** in its terminal. If asked `Terminate batch job (Y/N)?`, enter `Y`. The `.cmd` suffix avoids the machine's PowerShell script execution restriction without changing execution policy.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1
```

Run `start` only after a successful build, and stop any other server using port 3000 first. Use `--port 3001` after `--` when a different port is needed. No environment variables or external services are required for the current application. The contact form prepares drafts only.

No repository creation, pushing, hosting configuration, or deployment is part of Phase 0. The original scaffold instructions below are preserved for provenance; their deployment suggestions are outside the current scope. The current entry point is `src/app/page.tsx`, and the application uses system fonts rather than `next/font`.

## Original template README (preserved)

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
# portfolio_V2
