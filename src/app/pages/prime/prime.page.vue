<script setup lang="ts">
import { usePageMeta } from '@wawjs/vue-core';
import Button from '@wawjs/vue-prime/button';
import Checkbox from '@wawjs/vue-prime/checkbox';
import Column from '@wawjs/vue-prime/column';
import DataTable from '@wawjs/vue-prime/datatable';
import InputText from '@wawjs/vue-prime/inputtext';
import ProgressBar from '@wawjs/vue-prime/progressbar';
import Select from '@wawjs/vue-prime/select';
import Toast from '@wawjs/vue-prime/toast';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useTranslate } from '@wawjs/vue-translate';
import { computed, ref } from 'vue';
import { packageBySlug, packageCards } from '../../feature/packages/packages.data';
import type { PackageCard } from '../../feature/packages/packages.interface';
import DemoSection from '../../shared/demo-section/demo-section.vue';
import PageHeader from '../../shared/page-header/page-header.vue';

const pkg = packageBySlug('prime') as PackageCard;
const rows = packageCards().map(card => ({ name: `@wawjs/${card.name}`, version: card.version }));

const { t } = useTranslate();
const toast = useToast();
const name = ref('');
const city = ref<string | null>(null);
const agree = ref(false);
const cities = computed(() => [
	{ label: t('Kamianets-Podilskyi'), value: 'kamianets' },
	{ label: t('Kyiv'), value: 'kyiv' },
	{ label: t('Lviv'), value: 'lviv' },
]);
const progress = computed(() => (agree.value ? 100 : name.value ? 50 : 0));

usePageMeta(() => ({
	title: '@wawjs/vue-prime',
	description: t(pkg.description),
	canonical: `/${pkg.slug}`,
}));

function send() {
	toast.add({
		severity: 'success',
		summary: t('Sent'),
		detail: name.value ? t('Thank you, {name}!', { name: name.value }) : t('Thank you!'),
		life: 3000,
	});
}

const formCode = `
import Button from '@wawjs/vue-prime/button';
import InputText from '@wawjs/vue-prime/inputtext';
import Select from '@wawjs/vue-prime/select';

<InputText v-model="name" />
<Select v-model="city" :options="cities" option-label="label" option-value="value" />
<Button label="Send" @click="toast.add({ severity: 'success', summary: 'Sent' })" />
`;

const tableCode = `
import Column from '@wawjs/vue-prime/column';
import DataTable from '@wawjs/vue-prime/datatable';

<DataTable :value="rows" striped-rows>
	<Column field="name" header="Package" />
	<Column field="version" header="Version" />
</DataTable>
`;
</script>

<!-- A few @wawjs/vue-prime components, pre-rendered with their theme CSS and hydrated. -->
<template>
	<div class="grid gap-6">
		<PageHeader :pkg="pkg" :description="t(pkg.description)" />
		<p class="m-0 max-w-3xl text-sm">
			{{
				t(
					'This page uses the Aura theme, light and dark like the site. Until 3.0.0 is published it runs the latest published version.',
				)
			}}
		</p>
		<!-- The theme gives toasts 25rem; on phones they keep 1rem from each edge. -->
		<Toast position="bottom-center" class="w-[min(25rem,calc(100vw-2rem))]" />

		<DemoSection
			:title="t('Form controls')"
			:description="t('Text input, select, checkbox and button with a toast message.')"
			:code="formCode"
		>
			<label class="grid w-full gap-1 sm:w-auto">
				<span class="text-sm font-medium">{{ t('Your name') }}</span>
				<InputText v-model="name" autocomplete="given-name" />
			</label>
			<div class="grid w-full gap-1 sm:w-auto">
				<span id="prime-city" class="text-sm font-medium">{{ t('City') }}</span>
				<Select
					v-model="city"
					:options="cities"
					option-label="label"
					option-value="value"
					:placeholder="t('Choose a city')"
					aria-labelledby="prime-city"
					class="w-full sm:w-56"
				/>
			</div>
			<label class="flex min-h-11 w-full items-center gap-2">
				<Checkbox v-model="agree" binary />
				<span>{{ t('I agree') }}</span>
			</label>
			<Button :label="t('Send')" :disabled="!agree" @click="send" />
			<ProgressBar :value="progress" class="w-full" />
		</DemoSection>

		<DemoSection
			:title="t('Data table')"
			:description="t('The packages of this site and their installed versions.')"
			:code="tableCode"
		>
			<DataTable :value="rows" striped-rows class="w-full">
				<Column field="name" :header="t('Package')" />
				<Column field="version" :header="t('Version')" />
			</DataTable>
		</DemoSection>
	</div>
</template>
