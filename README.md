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
- **Contact details:** add your email, phone and chat links in Site settings (see "Editing content"). They appear on
  the Contact page and in the footer once filled in.
- **Receiving briefs:** create a free form at formspree.io and set `NEXT_PUBLIC_FORM_ENDPOINT` to its URL (see
  `.env.example`). Both the home and Contact forms then send briefs to your inbox. Without it they copy the brief to the
  clipboard. The value is baked in at build time, so rebuild after changing it.
- **Site address:** set `NEXT_PUBLIC_SITE_URL` to the live domain so the sitemap, robots.txt and share previews use
  it. Set it on Railway, otherwise they point at `localhost:3000`.
- **Tests:** `npm test` runs the brief sender tests.
- `package.json` pins PostCSS to a patched version through `overrides`. Next 15 ships an older copy with a security
  advisory; remove the override after upgrading Next.

## Editing content

Text, prices, projects, testimonials, partners, the FAQ and SEO titles live in `content/` as YAML files, edited through
[Keystatic](https://keystatic.com) at `/keystatic`. Pages read them at build time, so the site stays fully static.

- **Log in:** go to `https://<your-site>/keystatic` and choose "Log in with GitHub". Any GitHub account with write
  access to the repo can edit.
- **Edit:** pick an item on the left (Site settings, Home, Pricing packages, …), change it and press **Save**.
- **Publish:** each save is a commit to `main`. Railway redeploys automatically and the change is live in a few minutes.
- **Locally:** `npm run dev` and open `http://localhost:3000/keystatic`. Saves write straight to `content/`, with no
  login. Commit and push them like code.

Notes:
- Hero headlines need exactly 3 lines and the home process exactly 4 steps (the animations expect them).
- The three sample projects (`northline`, `lumen`, `admin`) keep their interactive demos. Any other project shows its
  screenshots in the laptop and phone frames. Upload a 16:10 desktop shot first and, optionally, a tall phone shot.
- Testimonials stay hidden until you add one. Partners are past clients; the section shows an
  invitation to be the first until you add one.

**One-time GitHub setup** (already done if the four `KEYSTATIC_*` variables are set in Railway):
1. Locally, set `storage` in `keystatic.config.ts` to `{ kind: 'github', repo: 'jp-pacho-ts/zankai-official' }` for
   development too, run `npm run dev` and open `http://127.0.0.1:3000/keystatic/setup`. Paste the live address into
   "Deployed App URL" (typing it crashes the page), choose "Create GitHub App", confirm on GitHub, then install the app on this repo. Keystatic writes the four variables to `.env`. Undo the config change afterwards.
2. If the live address changes later, add its callback URL in the GitHub App's settings: `https://<your-site>/api/keystatic/github/oauth/callback`.
3. Copy the four variables from `.env` into Railway > your service > Variables and redeploy. `npm run build`
   fails without them, because the live editor needs them.

## Deploy

Hosted on Railway, deployed from this GitHub repo: Railway runs `npm run build`, then `npm start` (which listens on
Railway's `PORT`). Keep "deploy on push" on for `main`, because the CMS publishes by committing to `main`.
