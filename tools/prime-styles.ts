import { Theme } from '@wawjs/css-prime-styled';
import BaseStyle from '@wawjs/vue-prime-core/base/style';
import ButtonStyle from '@wawjs/vue-prime/button/style';
import CheckboxStyle from '@wawjs/vue-prime/checkbox/style';
import ColumnStyle from '@wawjs/vue-prime/column/style';
import DataTableStyle from '@wawjs/vue-prime/datatable/style';
import InputTextStyle from '@wawjs/vue-prime/inputtext/style';
import ProgressBarStyle from '@wawjs/vue-prime/progressbar/style';
import SelectStyle from '@wawjs/vue-prime/select/style';
import ToastStyle from '@wawjs/vue-prime/toast/style';
import { primeTheme } from '../src/app/feature/prime/prime.theme';

interface PrimeStyle {
	getStyleSheet?: () => string;
	getCommonThemeStyleSheet?: () => string;
	getThemeStyleSheet?: () => string;
}

/** The style of every vue-prime component the pages use; add one here when a page uses a new component. */
// Their typings describe the style options, not these methods, so the list is cast once here.
const styles = [
	ButtonStyle,
	CheckboxStyle,
	ColumnStyle,
	DataTableStyle,
	InputTextStyle,
	ProgressBarStyle,
	SelectStyle,
	ToastStyle,
] as unknown as PrimeStyle[];

/**
 * The `<style>` tags vue-prime adds in the browser, rendered at build time. vue-prime injects its theme only after
 * mounting, so without them a pre-rendered page would show unstyled components until the scripts run. The browser
 * finds the tags by their `data-primevue-style-id` and reuses them.
 */
export function primeStyleTags(): string {
	Theme.setTheme(primeTheme);

	const base = BaseStyle as PrimeStyle;

	return [
		base.getStyleSheet?.(),
		base.getCommonThemeStyleSheet?.(),
		...styles.flatMap(style => [style.getStyleSheet?.(), style.getThemeStyleSheet?.()]),
	]
		.filter(Boolean)
		.join('');
}
