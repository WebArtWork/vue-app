import { packageBySlug, packageCards, packages } from './packages.data';

describe('package registry', () => {
	it('has one card per package with npm and README links', () => {
		const cards = packageCards();

		expect(cards).toHaveLength(packages.length);
		for (const card of cards) {
			expect(card.npm).toBe(`https://www.npmjs.com/package/@wawjs/${card.name}`);
			expect(card.readme).toMatch(/^https:\/\/github\.com\/WebArtWork\/.+#readme$/);
		}
	});

	it('finds a package by its route', () => {
		expect(packageBySlug('core')?.name).toBe('vue-core');
		expect(packageBySlug('missing')).toBeUndefined();
	});
});
