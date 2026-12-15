<script setup lang="ts">
import CodeBlock from '../code-block/code-block.vue';

/** One demo on a package page: a heading, what it shows, the live part and the code behind it. */
defineProps<{ title: string; description: string; code: string }>();
</script>

<template>
	<section
		class="grid gap-3 rounded-(--radius-card) border border-(--c-border) bg-(--c-bg-secondary) p-4 shadow-(--shadow-sm) sm:p-5"
	>
		<h2 class="m-0 text-lg font-semibold text-(--c-text-strong)">{{ title }}</h2>
		<p class="m-0">{{ description }}</p>
		<div class="flex flex-wrap items-center gap-3"><slot /></div>
		<CodeBlock :code="code" />
	</section>
</template>
