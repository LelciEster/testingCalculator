import { expect, test } from '@playwright/test';

async function calculate(page, first, second) {
	await page.goto('/');
	await page.getByLabel('First number').fill(first);
	await page.getByLabel('Second number').fill(second);
	await page.getByRole('button', { name: 'Calculate' }).click();
}

test('5 + 7 = 12', async ({ page }) => {
	await calculate(page, '5', '7');
	await expect(page.getByTestId('result')).toHaveText('Result: 12');
});

test('8 + 9 does not give 22', async ({ page }) => {
	await calculate(page, '8', '9');
	await expect(page.getByTestId('result')).toHaveText('Result: 17');
	await expect(page.getByTestId('result')).not.toHaveText('Result: 22');
});

test('shows no result before clicking Calculate', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByTestId('result')).toHaveCount(0);
});
