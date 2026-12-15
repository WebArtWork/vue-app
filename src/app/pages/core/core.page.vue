<script setup lang="ts">
import {
	emitter,
	store,
	useEmitter,
	useHydrated,
	useOs,
	usePageMeta,
	useThemeMode,
} from '@wawjs/vue-core';
import { useTranslate } from '@wawjs/vue-translate';
import { onMounted, ref } from 'vue';
import { packageBySlug } from '../../feature/packages/packages.data';
import type { PackageCard } from '../../feature/packages/packages.interface';
import AppButton from '../../shared/app-button/app-button.vue';
import DemoSection from '../../shared/demo-section/demo-section.vue';
import PageHeader from '../../shared/page-header/page-header.vue';

const pkg = packageBySlug('core') as PackageCard;
const NAME_KEY = 'demo.name';

const { t } = useTranslate();
const hydrated = useHydrated();
const { mode, setMode } = useThemeMode();
const os = useOs();
const name = ref('');
const saved = ref<string | null>(null);
const sent = ref(0);
const received = ref(0);

usePageMeta(() => ({
	title: '@wawjs/vue-core',
	description: t(pkg.description),
	canonical: `/${pkg.slug}`,
}));

// The saved value exists only in the browser; reading it after mounting keeps the pre-rendered HTML valid.
onMounted(() => {
	saved.value = store.get(NAME_KEY);
	name.value = saved.value ?? '';
});

useEmitter<number>('demo.ping', count => {
	received.value = count;
});

function save() {
	if (name.value.trim()) store.set(NAME_KEY, name.value.trim());
	else store.remove(NAME_KEY);

	saved.value = store.get(NAME_KEY);
}

function emit() {
	sent.value += 1;
	emitter.emit('demo.ping', sent.value);
}

const storeCode = `
import { store } from '@wawjs/vue-core';

store.set('demo.name', name); // saved as waStoredemo.name
store.get('demo.name'); // null during pre-rendering and when storage is blocked
`;

const themeCode = `
import { useThemeMode } from '@wawjs/vue-core';

const { mode, setMode } = useThemeMode();
setMode(mode.value === 'dark' ? 'light' : 'dark'); // sets <html data-mode> and saves it
`;

const osCode = `
import { useOs } from '@wawjs/vue-core';

const os = useOs(); // 'unknown' until mounted, then the detected system
`;

const emitterCode = `
import { emitter, useEmitter } from '@wawjs/vue-core';

useEmitter<number>('demo.ping', count => (received.value = count));
emitter.emit('demo.ping', sent.value + 1);
`;

const metaCode = `
import { provideMetaDefaults, usePageMeta } from '@wawjs/vue-core';

provideMetaDefaults({ siteUrl: 'https://example.com', titleSuffix: ' | Example' }); // app.vue
usePageMeta(() => ({ title: 'Core', canonical: '/core' })); // a page, a getter follows the language
`;
</script>

<!-- Live demos of @wawjs/vue-core. -->
<template>
	<div class="grid gap-6">
		<PageHeader :pkg="pkg" :description="t(pkg.description)" />

		<DemoSection
			:title="t('Store')"
			:description="
				t(
					'Saves to localStorage with the waStore prefix. During pre-rendering and in blocked storage it stores nothing instead of throwing.',
				)
			"
			:code="storeCode"
		>
			<label class="grid w-full gap-1 sm:w-auto">
				<span class="text-sm font-medium">{{ t('Your name') }}</span>
				<input
					v-model="name"
					type="text"
					autocomplete="given-name"
					class="theme-focus min-h-11 rounded-(--radius) border border-(--c-border) bg-(--c-bg-tertiary) px-3 text-(--c-text-strong)"
				/>
			</label>
			<AppButton class="self-end" @click="save">{{ t('Save') }}</AppButton>
			<p class="m-0 w-full">
				{{ t('Saved value: {value}', { value: saved ?? t('nothing yet') }) }}
			</p>
		</DemoSection>

		<DemoSection
			:title="t('Theme mode')"
			:description="
				t(
					'Light and dark mode on <html data-mode>. The inline script in index.html applies the saved mode before first paint.',
				)
			"
			:code="themeCode"
		>
			<AppButton :aria-pressed="hydrated && mode === 'light'" @click="setMode('light')">
				{{ t('Light') }}
			</AppButton>
			<AppButton :aria-pressed="hydrated && mode === 'dark'" @click="setMode('dark')">
				{{ t('Dark') }}
			</AppButton>
		</DemoSection>

		<DemoSection
			:title="t('OS detection')"
			:description="
				t(
					'Detects the operating system and the kind of device from client hints and the user agent.',
				)
			"
			:code="osCode"
		>
			<dl class="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
				<dt class="font-medium">{{ t('System') }}</dt>
				<dd class="m-0">{{ os.label }} {{ os.version }}</dd>
				<dt class="font-medium">{{ t('Device') }}</dt>
				<dd class="m-0">{{ os.device || os.formFactor }}</dd>
			</dl>
		</DemoSection>

		<DemoSection
			:title="t('Emitter')"
			:description="
				t(
					'A small synchronous event bus. useEmitter listens until the component is unmounted.',
				)
			"
			:code="emitterCode"
		>
			<AppButton @click="emit">{{ t('Emit') }}</AppButton>
			<p class="m-0">{{ t('Received: {count}', { count: received }) }}</p>
		</DemoSection>

		<DemoSection
			:title="t('Page meta')"
			:description="
				t(
					'Title, description, canonical link and Open Graph tags through @unhead/vue, written into the HTML of every page when vite-ssg pre-renders it.',
				)
			"
			:code="metaCode"
		>
			<p class="m-0">
				{{ t('Open the page source: this page was pre-rendered with these tags.') }}
			</p>
		</DemoSection>
	</div>
</template>
