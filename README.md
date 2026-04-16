# Secure Developer Portfolio

Security-hardened Next.js portfolio with static content only, typed translations, validated links, local-only images, and strict response headers.

## Project Structure

```text
app/
  layout.tsx
  page.tsx
components/
  layout/
  providers/
  sections/
  shared/
    project-card.tsx
    safe-image.tsx
    safe-link.tsx
data/
  site.ts
  translations.ts
  ui-translations.ts
lib/
  security.ts
public/
  portrait.png
  samarkand-university-logo.png
next.config.mjs
```

## Security Controls

- Static content only. No forms, no editable fields, no user-generated content pipeline.
- All visible UI copy comes from translation objects; default locale is Uzbek.
- No `dangerouslySetInnerHTML`, `eval`, or raw HTML rendering.
- External links are validated against an allowlist and rendered with `target="_blank"` plus `rel="noopener noreferrer"`.
- Images are restricted to vetted local assets under `public/`; remote images are disabled in Next config.
- Translation objects are deep-frozen at runtime to reduce accidental client-side mutation.
- Browser source maps are disabled in production.
- Security headers are set in `next.config.mjs`, including CSP, HSTS, `X-Frame-Options`, `nosniff`, and `Referrer-Policy`.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run build
```

## Deployment Hardening

- Force HTTPS at the hosting layer.
- Enable 2FA on GitHub and hosting accounts.
- Protect `main` and allow deployments only from `main`.
- If a CDN or reverse proxy is used, enable WAF and bot protection there.
