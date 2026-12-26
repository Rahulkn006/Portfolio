# Rahul K N Portfolio

A single-page React, TypeScript, Vite, and Tailwind CSS portfolio.

## Local development

```sh
npm install
npm run dev
```

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

The production output is `dist/`. The site uses in-page anchors and has no client-side route paths, so it does not need a Vercel rewrite or environment variables.

## Add personal links

- Set `linkedinUrl` in `src/config/profile.ts` to the real LinkedIn profile URL. The link stays hidden while this value is `null`.
- Add the latest PDF as `public/Rahul-KN-Resume.pdf`. The contact section checks that this path returns a PDF before showing the download link.
- Email and GitHub are set in the same profile config.

## Vercel

Import the repository in Vercel and use the Vite defaults: `npm run build` as the build command and `dist` as the output directory. No environment variables are currently used. Deployment needs an authenticated Vercel session and project access; do not place credentials in this repository.
