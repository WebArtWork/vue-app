<script setup lang="ts">
/** A block of example code. The code itself is never translated. */
defineProps<{ code: string; label?: string }>();
</script>

<template>
	<pre
		:aria-label="label"
		class="m-0 w-full overflow-x-auto rounded-(--radius) border border-(--c-border) bg-(--c-bg-tertiary) p-3 text-sm leading-relaxed text-(--c-text-strong)"
	><code>{{ code.trim() }}</code></pre>
</template>
