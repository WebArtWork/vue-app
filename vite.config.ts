import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';
import { environment } from './src/environments/environment';
import { primeStyleTags } from './tools/prime-styles';

/** Paths pre-rendered to `dist/<path>/index.html`; `/404` becomes `dist/404.html`. */
const indexedPaths: string[] = [];

export default defineConfig({
	plugins: [
		// Absolute URLs such as /logo.png are public files (publicDir), never module imports.
		vue({ template: { transformAssetUrls: { includeAbsolute: false } } }),
		tailwindcss(),
	],
	// App ITKP keeps public files in src/assets (section 3); they are copied to the site root.
	publicDir: 'src/assets',
	ssr: {
		// vue-prime and its theme ship ESM without "type": "module"; bundling them lets Node load the build.
		noExternal: [/^@wawjs\/(vue-prime|css-prime)/],
	},
	ssgOptions: {
		script: 'async',
		formatting: 'none',
		dirStyle: 'nested',
		// Inline <style> tags stay whole: beasties would drop the dark-mode rules (no data-mode at build time) and
		// the data-primevue-style-id markers vue-prime looks for before injecting its theme again.
		beastiesOptions: { reduceInlineStyles: false },
		// Every route without a parameter, and the catch-all route rendered once as the 404 page.
		includedRoutes: paths => [...paths.filter(path => !path.includes(':')), '/404'],
		onPageRendered: (route, html) => {
			if (route !== '/404' && !/name="robots" content="noindex/.test(html))
				indexedPaths.push(route);

			return route === '/prime'
				? html.replace('</head>', `${primeStyleTags()}</head>`)
				: html;
		},
		onFinished: () => {
			const dist = join(import.meta.dirname, 'dist');
			const urls = indexedPaths
				.sort()
				.map(
					path =>
						`\t<url><loc>${environment.siteUrl}${path === '/' ? '' : `${path}/`}</loc></url>`,
				);

			renameSync(join(dist, '404', 'index.html'), join(dist, '404.html'));
			writeFileSync(
				join(dist, 'sitemap.xml'),
				`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
			);
			writeFileSync(
				join(dist, 'robots.txt'),
				`User-agent: *\nAllow: /\n\nSitemap: ${environment.siteUrl}/sitemap.xml\n`,
			);
		},
	},
	test: {
		environment: 'jsdom',
		globals: true,
		include: ['src/**/*.spec.ts'],
		// vite-ssg reads import.meta.env, which only modules Vitest transforms have.
		server: { deps: { inline: ['vite-ssg', /@wawjs\/(vue-prime|css-prime)/] } },
	},
});
