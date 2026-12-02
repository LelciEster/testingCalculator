import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Calculator from './Calculator.svelte';

async function calculate(first, second) {
	await page.getByLabelText('First number').fill(first);
	await page.getByLabelText('Second number').fill(second);
	await page.getByRole('button', { name: 'Calculate' }).click();
}

describe('Calculator.svelte', () => {
	it('shows 12 for 5 + 7', async () => {
		render(Calculator);
		await calculate('5', '7');
		await expect.element(page.getByTestId('result')).toHaveTextContent('Result: 12');
	});

	it('does not show 22 for 8 + 9', async () => {
		render(Calculator);
		await calculate('8', '9');
		await expect.element(page.getByTestId('result')).toHaveTextContent('Result: 17');
		await expect.element(page.getByTestId('result')).not.toHaveTextContent('Result: 22');
	});

	it('shows no result before the button is clicked', async () => {
		render(Calculator);
		await expect.element(page.getByTestId('result')).not.toBeInTheDocument();
	});
});
