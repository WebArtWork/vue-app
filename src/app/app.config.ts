import type { MetaDefaults } from '@wawjs/vue-core';
import type { Language, TranslateConfig, Translations } from '@wawjs/vue-translate';
import { environment } from '../environments/environment';
import { primeTheme } from './feature/prime/prime.theme';

export const languages: Language[] = [
	{ code: 'en', name: 'English', nativeName: 'English' },
	{ code: 'ua', name: 'Ukrainian', nativeName: 'Українська', htmlLang: 'uk' },
];

const dictionaries = import.meta.glob<Translations>('../i18n/*.json', { import: 'default' });

/**
 * English is the source text, so its dictionary is empty and bundled; the pre-rendered HTML is English. Other
 * languages load when they are chosen or restored.
 */
export const translateConfig: TranslateConfig = {
	languages,
	defaultLanguage: 'en',
	translations: { en: {} },
	load: async code => {
		const load = dictionaries[`../i18n/${code}.json`];

		if (!load) throw new Error(`No translations for ${code}`);

		return load();
	},
};

export const metaDefaults: MetaDefaults = {
	siteUrl: environment.siteUrl,
	titleSuffix: ` | ${environment.siteName}`,
	description: 'Every @wawjs/vue-* package with a live demo: what a Vue 3 app gets from npm.',
	image: '/logo.png',
	robots: 'index, follow',
};

/** Options of the vue-prime plugin. */
export const primeOptions = { theme: primeTheme };
