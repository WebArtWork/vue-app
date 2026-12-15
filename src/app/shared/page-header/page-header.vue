<script setup lang="ts">
import type { PackageCard } from '../../feature/packages/packages.interface';

/** The heading of a package page: its npm name, version, description and links. */
defineProps<{ pkg: PackageCard; description: string }>();
</script>

<template>
	<header class="grid gap-2">
		<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
			<h1 class="m-0 text-2xl font-semibold break-all text-(--c-text-strong) sm:text-3xl">
				@wawjs/{{ pkg.name }}
			</h1>
			<span
				v-if="pkg.version"
				class="rounded-full border border-(--c-border) px-2 py-0.5 text-sm"
			>
				{{ pkg.version }}
			</span>
		</div>
		<p class="m-0 max-w-3xl">{{ description }}</p>
		<div class="flex flex-wrap gap-4 text-sm font-medium">
			<a :href="pkg.readme" target="_blank" rel="noopener" class="underline">README</a>
			<a :href="pkg.npm" target="_blank" rel="noopener" class="underline">npm</a>
		</div>
	</header>
</template>
