# AGENTS.md

Personal website for Jasper Mayone: Next.js 15 (App Router), Bun, TypeScript, Tailwind CSS 4.x, React 19, deployed on Vercel. It is statically generated with no database. All content is defined in code.

## Commands

Run Next.js commands with `bunx --bun`. Without it Next.js does not use the Bun runtime, and `npm run dev` uses npm.

```bash
bunx --bun next dev          # dev server on http://localhost:3000
bunx --bun next build        # production build
bunx --bun next start        # production server
bunx --bun next lint         # ESLint (alias: bun run lint)
bun run lint:fix             # auto-fix ESLint issues
bun run format               # Prettier
bun run format:check         # check formatting without changes
bun run analyze              # build with bundle analyzer (ANALYZE=true)
bun run postbuild            # next-sitemap, runs after build
bun run prepare              # install Husky git hooks
```

There is no test suite. When you add one, put its commands here.

Git hooks: the pre-commit hook (`.husky/pre-commit`) runs `bunx lint-staged` (ESLint and Prettier on staged files). Prettier sorts Tailwind classes with `prettier-plugin-tailwindcss`.

## Single source of truth: `/src/lib/defs.ts`

All site data lives in `/src/lib/defs.ts`: `siteUrl`, `primaryEmail`, `age` (computed from the birthdate), `pages`, `links`, `posts`, projects, concerts, tools and so on. Do not hardcode these values in components. Types for all of it are in `/src/lib/types.ts`. To add a data type, define the interface in `types.ts`, export the array from `defs.ts`, then import it.

Fields on a `links` entry:

- `slashToLink: true` makes a `/to/<slug>` redirect. `next.config.ts` builds the redirects from `defs.ts` and adds `utm_source=jaspermayone.com&utm_medium=referral`.
- `linkrelme: true` puts the link in the HTML `<link rel="me">` tags.
- `atproto: true` supports ATProto/Bluesky IndieAuth.

A page also needs an entry in `pages` (`{ text, slug, showInNav, order }`) to appear in the navigation.

## Redirects

For an external link with UTM tracking, add it to `links` in `defs.ts` with `slashToLink: true`. For a plain redirect (internal or external), add it to the `someOtherRedirects` array in `next.config.ts`.

The confetti redirects send visitors to `/?socraticaW25=true`, `?wit=true`, `?pwl=true`, `?pd=true` or `?mlh=true` (for example `/ss`). `ConfettiWrapper` reads these query parameters.

## Live location and music

`/api/location` (`src/lib/location.ts`) and `/api/now-playing` (`src/lib/spotify.ts`) are the only live data on the site. `/api/location/map` draws the stored location as a Mapbox image for the GitHub profile README (`jaspermayone/jaspermayone`). The location is one JSON record in a private Vercel Blob. Never store or return exact coordinates or the town inside a `homeAreas` entry. Setup and variables are in `README.md`.

## View transitions

Use `Link` and `useTransitionRouter` from `next-view-transitions` for internal navigation. Never use `next/link` or `useRouter` from `next/navigation`: they break the transitions. The root layout wraps the app in `<ViewTransitions>`. Transitions work only for same-origin navigation, and Firefox degrades to instant navigation.

A shared element needs two parts that must change together: `viewTransitionName: "<name>"` in the element's style prop, and a `::view-transition-old(<name>)` / `::view-transition-new(<name>)` rule with its `animation-duration` in `/src/styles/globals.css`. The current names are `masthead` (the nav, the name and the squiggle, which stay in place between pages), `profile-image`, and `photo` and `photo-viewer` on `/photos`.

## Styling gotchas

- Tailwind 4.x: `globals.css` uses `@import "tailwindcss"`, not `@tailwind base/components/utilities`. The PostCSS plugin is `@tailwindcss/postcss`.
- The custom color names are spelled on purpose: `bg-greeen` (not `bg-green`) and `text-pinkk` (not `text-pink`). They are defined in `tailwind.config.ts`.
- Fonts are `font-cute-notes` and `font-balgin`, loaded with `localFont` in `/src/app/layout.tsx` from `/public/fonts/`. A new font needs the `localFont` entry, its `variable` on the `<body>` className, and a `fontFamily` entry in the Tailwind config.
- Use `cn()` from `@/lib/utils` to merge class names.
- Dark mode is `darkMode: "class"`, managed by `next-themes` (`ThemeProvider` and `ThemeUpdater` in the root layout).
- Path aliases: `@/*` is `/src/*`, and `@public/*` is `/public/*`. Remote images must match `remotePatterns` in `next.config.ts` (only `jasper.cv` is allowed).

## Build configuration

`next.config.ts` injects these at build time with `git log`: `APP_VERSION` (from `package.json`), `COMMIT_HASH` (7 characters), `FULL_COMMIT_HASH` and `COMMIT_DATE`. The footer shows the commit (`/src/components/helpers/commitHash.tsx`).

Production builds remove `console.log` and keep `console.error` and `console.warn`. Source maps are off (`productionBrowserSourceMaps: false`, `experimental.serverSourceMaps: false`). `ANALYZE=true` enables `@next/bundle-analyzer`.

The sitemap is built by `next-sitemap` (`next-sitemap.config.js`) in `postbuild`. The script renames `sitemap.xml` to `sitemap_index.xml` and `sitemap-0.xml` to `sitemap.xml`, then fixes the references with `sed`. `robots.txt` comes from `/src/app/robots.ts`, not from next-sitemap.

Page titles use the template `%s | Jasper Mayone` from the root layout, so a page sets only its own title in `metadata`.

## Pages and posts

To add a page, create `/src/app/<page-name>/page.tsx` with a `metadata` export and add the page to `pages` in `defs.ts`.

### Adding a Blog Post

Run `bun run new-post <slug> [YYYY-MM-DD] [--draft]` to make steps 1 to 5 below. Then set the title and description in `defs.ts` and write the body in `content.tsx`.

1. Add an entry to the `posts` array in `/src/lib/defs.ts` (`slug`, `title`, `description`, `date` as `YYYY-MM-DD`, optional `tags`). Set `draft: true` to keep the post out of the index and the feed.
2. Write the body in `/src/app/blog/[slug]/content.tsx`. Export a component that takes `PostContentProps` and passes its `feed` prop to `Figure`, `ResultBlock` and `PostLink`. With `feed`, they render plain HTML for the feeds.
3. Add the component to `postContent` in `/src/lib/blog-content.ts`. The feeds put the full body of each post in `content:encoded` (RSS) and `content` (Atom), so DEV and other importers get the whole post. A published post without an entry fails the build.
4. Create `/src/app/blog/[slug]/page.tsx`. Export `generateMetadata()` that returns `postMetadata(slug)` (a function, so the hourly rebuild checks again if the post is live) and render the content component in `<PostLayout slug={slug}>`.
5. Copy `opengraph-image.tsx` from an existing post and change the slug. It calls `generatePostOGImage`, which makes the image from the title, description and date of the post.
6. Use `Figure` for a graphic with a caption. Keep a post's own graphics in the post's folder. DEV and most feed readers remove inline SVG, so in feed mode show an SVG diagram as a PNG: add a `route.ts` that calls `svgPngResponse` from `/src/lib/svg-png.ts` (see `/src/app/blog/find-the-link/flow-diagram/route.ts`).

The index (`/blog`), the blog feeds (`/blog/feed.xml` for Atom, `/blog/rss.xml` for RSS 2.0), the site feed (`/feed.xml`) and the OG image read the `posts` array.

### Scheduling a Blog Post

A post with a `date` after today (in `America/New_York`) is scheduled. Until its date it acts like a draft: it has a page with `noindex`, but it is not in the index, the feeds or comments. `isPostLive` in `/src/lib/blog.ts` makes this decision.

The blog pages and feeds revalidate each hour (`revalidate = 3600` in `/src/app/blog/layout.tsx` and the feed routes), so a scheduled post goes live on its date with no new deploy. Compute anything that depends on the date at render time, not at module level. The `blog-scheduled` workflow (`.github/workflows/blog-scheduled.yml`) runs `scripts/blog-announce.ts` each day at 14:00 UTC:

```mermaid
flowchart LR
  cron[Daily cron] --> due{Post dated today?}
  due -- no --> stop[Stop]
  due -- yes --> wait[Wait for the post in /blog/feed.xml and its page without noindex]
  wait --> indexnow[IndexNow]
  wait --> email[Email with Bluesky, X and Threads text]
  wait --> dev[DEV job imports it from the feed]
```

- Optional `social` on a post sets the text for Bluesky, X and Threads. The default is the title and the description.
- The email (sent over Gmail SMTP as the automate account, with its own app password) has one-tap compose links for Bluesky, X and Threads. Nothing posts by itself. When SMTP is not set up or the send fails, the job opens a GitHub issue with the same links.
- The job finds posts by `date === today`. A post that misses its run is not tried again the next day, and a run again sends a second email.
- To announce a post that missed its day, run the workflow by hand with its slug. Use `dry_run` to see the text first.
- Secrets: `SMTP_PASSWORD`, `BLOG_EMAIL_TO`. Variable: `SMTP_USER`.
- The build fails when a post that is not a draft has no entry in `blog-content.ts`, scheduled posts too (see `blog-feed.ts`).

## Other

- `.github/workflows/claude.yml` runs the Claude Code action when `@claude` appears in an issue, a PR or a comment.
- The Arcjet package (`@arcjet/next`) is in the dependencies.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
