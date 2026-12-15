import Aura from '@wawjs/css-prime-themes/aura';

/**
 * The vue-prime theme of this site. Dark mode follows `<html data-mode>` like the rest of the site: an attribute
 * selector becomes `:root[data-mode='dark']` (an `html[...]` selector would wrap `:root` and never match). The theme
 * sits in the `primevue` cascade layer declared in index.html, so Tailwind utilities still win over it. Shared by
 * the app (app.config.ts) and the pre-render step (tools/prime-styles.ts), so both produce the same CSS.
 */
export const primeTheme = {
	preset: Aura,
	options: {
		darkModeSelector: "[data-mode='dark']",
		cssLayer: { name: 'primevue', order: 'theme, base, primevue, components, utilities' },
	},
};
