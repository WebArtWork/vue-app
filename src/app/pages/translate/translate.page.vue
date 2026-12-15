<script setup lang="ts">
import { usePageMeta } from '@wawjs/vue-core';
import { T, useTranslate } from '@wawjs/vue-translate';
import { packageBySlug } from '../../feature/packages/packages.data';
import type { PackageCard } from '../../feature/packages/packages.interface';
import AppButton from '../../shared/app-button/app-button.vue';
import DemoSection from '../../shared/demo-section/demo-section.vue';
import PageHeader from '../../shared/page-header/page-header.vue';

const pkg = packageBySlug('translate') as PackageCard;
const { t, language, languages, setLanguage } = useTranslate();

usePageMeta(() => ({
	title: '@wawjs/vue-translate',
	description: t(pkg.description),
	canonical: `/${pkg.slug}`,
}));

const pluginCode = `
import { translatePlugin } from '@wawjs/vue-translate';

app.use(
	translatePlugin({
		languages: [
			{ code: 'ua', name: 'Ukrainian', nativeName: 'Українська', htmlLang: 'uk' },
			{ code: 'en', name: 'English', nativeName: 'English' },
		],
		defaultLanguage: 'ua',
		translations: { ua }, // bundled: the pre-rendered HTML is translated
		load: code => import(\`./i18n/\${code}.json\`).then(m => m.default),
	}),
);
`;

const useCode = `
const { t, language, languages, setLanguage } = useTranslate();

t('Hello, {name}!', { name: 'Olena' });
setLanguage('ua'); // loads ua.json if needed and saves the choice
`;

const componentCode = `
import { T } from '@wawjs/vue-translate';

<T text="Translations are keyed by the English text." />
`;
</script>

<!-- Live demos of @wawjs/vue-translate. -->
<template>
	<div class="grid gap-6">
		<PageHeader :pkg="pkg" :description="t(pkg.description)" />

		<DemoSection
			:title="t('Switch the language')"
			:description="
				t(
					'The choice is saved and restored on the next visit, right after hydration. The startup screen covers the page while that happens.',
				)
			"
			:code="useCode"
		>
			<AppButton
				v-for="item in languages"
				:key="item.code"
				:lang="item.htmlLang ?? item.code"
				:aria-pressed="item.code === language"
				@click="setLanguage(item.code)"
			>
				{{ item.nativeName }}
			</AppButton>
			<p class="m-0 w-full">{{ t('Hello, {name}!', { name: 'Olena' }) }}</p>
		</DemoSection>

		<DemoSection
			:title="t('The T component')"
			:description="t('Translates its text where a script is not handy.')"
			:code="componentCode"
		>
			<p class="m-0"><T text="Translations are keyed by the English text." /></p>
		</DemoSection>

		<DemoSection
			:title="t('Plugin')"
			:description="
				t(
					'Bundle the default language so the pre-rendered HTML is translated; other languages load when chosen.',
				)
			"
			:code="pluginCode"
		>
			<p class="m-0">
				{{ t('This site pre-renders English and loads Ukrainian on demand.') }}
			</p>
		</DemoSection>
	</div>
</template>
