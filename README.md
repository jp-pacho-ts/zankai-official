# ZANKAI website (Next.js)

The ZANKAI studio site, moved from static HTML into Next.js 15 (App Router) with the design unchanged.
With animations off, every page renders pixel-for-pixel the same as the original static version.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerender as static HTML)
npm run start
```

## Where things are

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Home (`/`) |
| `app/work`, `app/services`, `app/about`, `app/contact` | The four inner pages |
| `components/*Body.tsx` | Each page's markup, converted from the original HTML |
| `app/styles/home.css` | Home page styles |
| `app/styles/site.css` | Shared styles for the inner pages (header, menu, footer, hero, buttons) |
| `app/styles/<page>.css` | Page-specific styles |
| `components/Fx.tsx` | Client component that starts the animation code after the page renders |
| `lib/home.js`, `lib/site.js` | Home behaviour, and shared behaviour for inner pages: menu, page curtain, Lenis smooth scroll, GSAP reveals, cursor |
| `lib/liquid.js` | The liquid glass WebGL hero |
| `lib/work.js`, `lib/contact.js`, … | Page-specific behaviour (demos, contact brief builder) |
| `public/fonts`, `public/img` | Self-hosted Montserrat and the logos |

## Notes

- **Stack:** Next.js 15, React 19, TypeScript, GSAP 3 + ScrollTrigger, Lenis, raw WebGL. No CSS framework.
- **Links between pages are plain `<a>` tags,** so each page loads fresh and the black curtain transition plays,
  exactly like the original. If you later want client-side navigation with `next/link`, the animation code in `lib/`
  will need cleanup on route change (kill ScrollTriggers, Lenis and the WebGL loop).
- **The animation code is the original code, ported as-is** and run once per page from `useEffect`. It works with the DOM
  directly, so it is a good candidate for refactoring into React components over time.
- **`reactStrictMode` is off** so the animations do not start twice in development.
- **Contact details:** add your email, Messenger or Instagram in `lib/contact.js` (the `CONTACT` object). They appear on
  the Contact page once filled in.
- **Receiving briefs:** create a free form at formspree.io and set `NEXT_PUBLIC_FORM_ENDPOINT` to its URL (see
  `.env.example`). Both the home and Contact forms then send briefs to your inbox. Without it they copy the brief to the
  clipboard. The value is baked in at build time, so rebuild after changing it.
- **Site address:** set `NEXT_PUBLIC_SITE_URL` to the live domain so the sitemap, robots.txt and share previews use
  it (Vercel fills this in automatically).
- **Tests:** `npm test` runs the brief sender tests.
- `package.json` pins PostCSS to a patched version through `overrides`. Next 15 ships an older copy with a security
  advisory; remove the override after upgrading Next.

## Deploy

Push to GitHub and import the repo in Vercel, or run `npm run build` and deploy on any Node host.
