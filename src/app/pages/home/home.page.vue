<script setup lang="ts">
import { useJsonLd, usePageMeta } from '@wawjs/vue-core';
import { useTranslate } from '@wawjs/vue-translate';
import { environment } from '../../../environments/environment';
import { packageCards } from '../../feature/packages/packages.data';

const { t } = useTranslate();
const cards = packageCards();

usePageMeta(() => ({
	title: t('Demos of every @wawjs Vue package'),
	description: t('Every @wawjs/vue-* package with a live demo: what a Vue 3 app gets from npm.'),
	canonical: '/',
}));
useJsonLd({
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: environment.siteName,
	url: environment.siteUrl,
});
</script>

<!-- The package list with versions and links. -->
<template>
	<div class="grid gap-6">
		<header class="grid gap-2">
			<p class="m-0 text-sm font-semibold tracking-wide uppercase">Web Art Work</p>
			<h1 class="m-0 text-3xl font-semibold text-(--c-text-strong) sm:text-4xl">
				{{ t('Vue packages') }}
			</h1>
			<p class="m-0 max-w-3xl">
				{{
					t(
						'Every @wawjs/vue-* package with a live demo. This site is built from the published versions and pre-rendered, so it shows what a Vue 3 app gets from npm.',
					)
				}}
			</p>
		</header>
		<ul class="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
			<li
				v-for="card in cards"
				:key="card.slug"
				class="grid content-start gap-3 rounded-(--radius-card) border border-(--c-border) bg-(--c-bg-secondary) p-4 shadow-(--shadow-sm)"
			>
				<div class="flex flex-wrap items-baseline justify-between gap-2">
					<h2 class="m-0 text-lg font-semibold break-all text-(--c-text-strong)">
						<RouterLink :to="`/${card.slug}`" class="theme-focus no-underline">
							@wawjs/{{ card.name }}
						</RouterLink>
					</h2>
					<span
						v-if="card.version"
						class="rounded-full border border-(--c-border) px-2 py-0.5 text-sm"
					>
						{{ card.version }}
					</span>
				</div>
				<p class="m-0">{{ t(card.description) }}</p>
				<div class="flex flex-wrap gap-4 text-sm font-medium">
					<RouterLink :to="`/${card.slug}`" class="underline">{{ t('Demo') }}</RouterLink>
					<a :href="card.readme" target="_blank" rel="noopener" class="underline"
						>README</a
					>
					<a :href="card.npm" target="_blank" rel="noopener" class="underline">npm</a>
				</div>
			</li>
		</ul>
	</div>
</template>
