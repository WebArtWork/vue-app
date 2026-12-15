// @vitest-environment node
import { renderSSRHead } from '@unhead/vue/server';
import { renderToString } from 'vue/server-renderer';
import { createApp } from './main';

/** Renders a path the way vite-ssg does at build time. */
async function render(path: string) {
	const { app, router, head } = await createApp(path);

	await router.push(path);
	await router.isReady();

	const html = await renderToString(app);
	const { headTags } = await renderSSRHead(head!);

	return { html, headTags };
}

describe('pre-render', () => {
	it.each(['/', '/core', '/translate', '/prime'])(
		'renders %s with its meta and one h1',
		async path => {
			const { html, headTags } = await render(path);

			expect(headTags).toMatch(/<title>[^<]+ \| Vue packages<\/title>/);
			expect(headTags).toContain(
				`<link rel="canonical" href="https://vue-app.webart.work${path === '/' ? '' : `${path}/`}">`,
			);
			expect(html.match(/<h1/g)).toHaveLength(1);
			expect(html).toContain('<header');
		},
	);

	it('renders unknown paths as the not-found page without a canonical link', async () => {
		const { html, headTags } = await render('/missing/page');

		expect(headTags).toContain('<meta name="robots" content="noindex, follow">');
		expect(headTags).not.toContain('rel="canonical"');
		expect(html).toContain('404');
	});

	it('puts the site JSON-LD on the home page', async () => {
		const { headTags } = await render('/');

		expect(headTags).toContain('"@type":"WebSite"');
	});
});
