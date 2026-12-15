# vue-app: agent guide

One Vue 3 site that demonstrates and tests every `@wawjs/vue-*` package and `@wawjs/vue-prime`: a page per
package. Live at `https://vue-app.webart.work`. The Vue counterpart of `ngx/ngx-app` and `react-app`.

Read first: `../../AGENTS.md` (workspace), `../AGENTS.md` (App ITKP rules), `../plans/react-vue.md`. The packages:
`../vue-packages/AGENTS.md`, `../vue-prime/AGENTS.md` and each package's `AI.md`.

## Kind

A **site** (App ITKP rules, section 1): every route is pre-rendered to static HTML at build time by vite-ssg and
hydrated in the browser, so the packages are tested the way apps use them. Never published to npm (`private: true`).

Stack: Vue 3 (`<script setup lang="ts">`), Vite, Vue Router, vite-ssg with `@unhead/vue`, TypeScript `strict`
(`vue-tsc`), Tailwind 4, Vitest.

## Packages come from npm

`package.json` depends on **published** versions, exact, never on a local path or `file:` link.

- After a release, bump the version here (`npm install @wawjs/vue-<name>@<version>`) and check its page.
- To try an unreleased change, install the pkg.pr.new build the package pull request links, check it, then restore
  the published version. Never commit a preview URL. Say in that pull request that the change was checked here.
- `tools/package-versions.mjs` writes the installed versions to `src/data/packages/versions.json` before `start` and
  `build`; the home page shows them. Commit the file when versions change.
- The Prime page runs `@wawjs/vue-prime` 4.5.5 until 3.0.0 is released; then install 3.0.0 and update its note.

## How pre-rendering works

`npm run build` runs `vite-ssg build` (options in `ssgOptions` of `vite.config.ts`):

1. vite-ssg builds the browser and server bundles, renders every route without a parameter into
   `dist/<path>/index.html` (`dirStyle: 'nested'`, so canonical URLs end with `/`), and `/404` through the catch-all
   route; `onFinished` moves it to `dist/404.html` and writes `sitemap.xml` (indexed pages only) and `robots.txt`.
2. `@unhead/vue` writes each page's title, meta, canonical link and JSON-LD (`usePageMeta`, `useJsonLd` of
   `@wawjs/vue-core`) into the HTML. Its server defaults replace the template's viewport tag, so `app.vue` sets it.
3. vue-prime injects its theme only in the browser. `onPageRendered` adds the same `<style>` tags to `/prime`
   (`tools/prime-styles.ts`, from `src/app/feature/prime/prime.theme.ts`), and the browser reuses them by their
   `data-primevue-style-id`. A page that uses a new vue-prime component adds its style to that list.
4. beasties inlines the critical CSS; `reduceInlineStyles: false` keeps the inline theme tags whole.
5. `src/main.ts` (`ViteSSG`) hydrates `#app`; `translatePlugin` applies the saved language after mounting while the
   startup screen covers the page.

Rules that keep hydration clean:

- Render the same thing on the server and in the first browser render. Browser-only values (storage, the user
  agent, the theme) are read in `onMounted` or behind `useHydrated()`.
- `index.html` declares the CSS layer order `theme, base, primevue, components, utilities`: Tailwind's preflight
  must not override the vue-prime theme, and Tailwind utilities win over both.
- vue-prime dark mode uses the attribute selector `[data-mode='dark']`; an `html[...]` selector never matches.
- Tailwind 4 does not run on Sass: `src/styles/tailwind.css` is its entry, `src/styles.scss` holds the globals and
  `src/styles/_theme.scss` the tokens.

## Layout

```text
src/app/
  app.vue                  meta defaults, viewport, startup release, top bar, router view
  app.routes.ts            lazy routes
  app.config.ts            languages, translate config, meta defaults, vue-prime options
  feature/packages/        the registry: packages.data.ts, packages.interface.ts
  feature/prime/           prime.theme.ts, shared by the app and the pre-render step
  layouts/topbar/          brand, package navigation, language and theme switches
  pages/<package>/         <package>.page.vue, the demo
  shared/                  app-button, code-block, demo-section, page-header
src/main.ts                ViteSSG entry: router, head, translate, vue-prime, toast service
src/i18n/<lang>.json       en (source, empty) and ua
src/assets/                public files (favicon, logo, fonts, CNAME)
tools/                     package-versions.mjs, prime-styles.ts
```

## Adding a package

1. `npm install @wawjs/<name>@<version>` and add it to `packages` in `src/app/feature/packages/packages.data.ts`.
2. Add `src/app/pages/<slug>/<slug>.page.vue` and its route in `app.routes.ts`; vite-ssg pre-renders it.
3. Translate every new string in `src/i18n/ua.json` (`i18n.spec.ts` fails otherwise). Strings that reach `t()`
   through a variable (package labels and descriptions) are not found by the spec: add them by hand.
4. `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build`; check the page at 375 px and desktop
   width (`npm run preview`, or the `vue-app` entry of the workspace `.claude/launch.json`).

## Changes

Through pull requests (the first commit went straight to `master`). Request a Copilot review when one is ready,
watch the Deploy workflow to the end. Merges to `master` deploy to GitHub Pages.
