# vue-app

Live demos of every `@wawjs/vue-*` package of [App ITKP](https://app.itkamianets.com) and of `@wawjs/vue-prime`:
[vue-app.webart.work](https://vue-app.webart.work).

The site is built from the published npm versions and pre-rendered with vite-ssg, so each page shows what a Vue 3
app gets from npm, with its SEO tags in the HTML.

```bash
npm install
npm start          # development server
npm test           # Vitest, including a server render of every page
npm run build      # pre-renders every page into dist/
npm run preview    # serves dist/
```

Packages: [vue-packages](https://github.com/WebArtWork/vue-packages), [vue-prime](https://github.com/WebArtWork/vue-prime).
Agents: [AGENTS.md](AGENTS.md). License: MIT.
