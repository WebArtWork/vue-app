<script setup lang="ts">
import { provideMetaDefaults, releaseStartup } from '@wawjs/vue-core';
import { useHead } from '@unhead/vue';
import { useTranslate } from '@wawjs/vue-translate';
import { watch } from 'vue';
import { metaDefaults } from './app.config';
import TopbarLayout from './layouts/topbar/topbar.layout.vue';

provideMetaDefaults(metaDefaults);
// Set here, not in index.html: the server head of @unhead/vue replaces the template viewport with its default.
useHead({
	meta: [
		{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
	],
});

const { ready } = useTranslate();

// Hides the startup screen once the saved language is applied, so the text never changes in view.
watch(ready, isReady => {
	if (isReady) releaseStartup();
});
</script>

<template>
	<TopbarLayout />
	<main
		class="mx-auto w-full max-w-5xl px-4 pt-6 pb-[calc(3rem+env(safe-area-inset-bottom))] sm:px-6"
	>
		<RouterView />
	</main>
</template>
