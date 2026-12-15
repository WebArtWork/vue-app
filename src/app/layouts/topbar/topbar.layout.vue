<script setup lang="ts">
import { useHydrated, useThemeMode } from '@wawjs/vue-core';
import { useTranslate } from '@wawjs/vue-translate';
import { computed } from 'vue';
import { packages } from '../../feature/packages/packages.data';

const { t, language, languages, setLanguage } = useTranslate();
const { mode, setMode } = useThemeMode();
const hydrated = useHydrated();
// The saved mode is known only in the browser; the pre-rendered button offers dark mode.
const next = computed(() => (hydrated.value && mode.value === 'dark' ? 'light' : 'dark'));

const linkClass =
	'theme-interactive theme-focus inline-flex min-h-11 items-center rounded-(--radius-btn) px-3 font-medium text-(--c-text-strong) hover:bg-(--c-bg-tertiary)';
const activeClass = 'bg-(--c-primary) text-(--c-on-primary) hover:bg-(--c-primary)';
const iconButtonClass =
	'theme-interactive theme-focus inline-flex min-h-11 min-w-11 items-center justify-center rounded-(--radius-btn) font-semibold text-(--c-text-strong) hover:bg-(--c-bg-tertiary) aria-pressed:bg-(--c-bg-tertiary)';
</script>

<!-- Brand, package navigation, language and theme switches. On phones the navigation gets its own row. -->
<template>
	<header
		class="sticky top-0 z-10 border-b border-(--c-border) bg-(--c-bg-secondary) pt-[env(safe-area-inset-top)]"
	>
		<div
			class="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2 sm:px-6"
		>
			<RouterLink
				to="/"
				class="theme-focus mr-2 flex min-h-11 items-center gap-2 rounded-(--radius-btn) font-semibold text-(--c-text-strong) no-underline"
			>
				<img src="/logo.png" alt="" width="28" height="28" />
				<span>{{ t('Vue packages') }}</span>
			</RouterLink>
			<nav
				:aria-label="t('Packages')"
				class="order-last flex w-full gap-1 sm:order-none sm:w-auto"
			>
				<RouterLink
					v-for="pkg in packages"
					:key="pkg.slug"
					:to="`/${pkg.slug}`"
					:class="linkClass"
					:active-class="activeClass"
				>
					{{ t(pkg.label) }}
				</RouterLink>
			</nav>
			<div class="ml-auto flex items-center gap-1">
				<button
					v-for="item in languages"
					:key="item.code"
					type="button"
					:lang="item.htmlLang ?? item.code"
					:aria-label="item.nativeName"
					:aria-pressed="item.code === language"
					:class="iconButtonClass"
					@click="setLanguage(item.code)"
				>
					{{ item.code.toUpperCase() }}
				</button>
				<button
					type="button"
					:aria-label="t(next === 'dark' ? 'Dark mode' : 'Light mode')"
					:class="iconButtonClass"
					@click="setMode(next)"
				>
					<span class="material-symbols-outlined" aria-hidden="true">
						{{ next === 'dark' ? 'dark_mode' : 'light_mode' }}
					</span>
				</button>
			</div>
		</div>
	</header>
</template>
