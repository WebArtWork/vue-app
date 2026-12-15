import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ua from './ua.json';

/** Every string passed to t() or to <T text> in the app. */
function sourceTexts(): Set<string> {
	const texts = new Set<string>();
	const visit = (dir: string) => {
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			const path = join(dir, entry.name);

			if (entry.isDirectory()) visit(path);
			else if (/\.(ts|vue)$/.test(entry.name) && !entry.name.includes('.spec.')) {
				const source = readFileSync(path, 'utf8');

				for (const match of source.matchAll(/\bt\(\s*'((?:[^'\\]|\\.)*)'/g))
					texts.add(match[1]!);
				for (const match of source.matchAll(/<T text="([^"]+)"/g)) texts.add(match[1]!);
			}
		}
	};

	visit('src/app');

	return texts;
}

describe('translations', () => {
	it('has a Ukrainian text for every string the pages translate', () => {
		const dictionary: Record<string, string> = ua;
		const missing = [...sourceTexts()].filter(text => !dictionary[text]);

		expect(missing).toEqual([]);
	});

	it('never uses the em dash', () => {
		expect(JSON.stringify(ua)).not.toContain('\u2014');
	});
});
