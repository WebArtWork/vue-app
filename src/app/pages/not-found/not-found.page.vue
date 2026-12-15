<script setup lang="ts">
import { usePageMeta } from '@wawjs/vue-core';
import { useTranslate } from '@wawjs/vue-translate';

const { t } = useTranslate();

// Not indexed, so it has no canonical link.
usePageMeta(() => ({
	title: t('Page not found'),
	description: t('This page does not exist.'),
	robots: 'noindex, follow',
}));
</script>

<template>
	<div class="grid justify-items-start gap-3 py-10">
		<p class="m-0 text-5xl font-semibold text-(--c-text-strong)">404</p>
		<h1 class="m-0 text-2xl font-semibold text-(--c-text-strong)">{{ t('Page not found') }}</h1>
		<p class="m-0">{{ t('This page does not exist.') }}</p>
		<RouterLink
			to="/"
			class="theme-interactive theme-focus inline-flex min-h-11 items-center rounded-(--radius-btn) bg-(--c-primary) px-4 font-medium text-(--c-on-primary) no-underline"
		>
			{{ t('Back to the packages') }}
		</RouterLink>
	</div>
</template>
