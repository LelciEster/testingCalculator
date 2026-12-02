import { describe, expect, it } from 'vitest';
import { add } from './add.js';

describe('add', () => {
	it('5 + 7 = 12', () => {
		expect(add(5, 7)).toBe(12);
	});

	it('8 + 9 is not 22', () => {
		expect(add(8, 9)).not.toBe(22);
	});

	it('8 + 9 = 17', () => {
		expect(add(8, 9)).toBe(17);
	});

	it('works with negative numbers', () => {
		expect(add(-3, 3)).toBe(0);
	});

	it('works with decimals', () => {
		expect(add(0.1, 0.2)).toBeCloseTo(0.3);
	});
});
