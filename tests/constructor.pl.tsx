import { test } from '@playwright/test';

import { expect } from '@playwright/test';

const bun = {
  _id: 'bun-1',
  name: 'Флюоресцентная булка R2-D3',
  type: 'bun',
  proteins: 8,
  fat: 4,
  carbohydrates: 42,
  calories: 424,
  price: 1255,
  image: 'https://example.test/bun.png',
  image_large: 'https://example.test/bun-large.png',
  image_mobile: 'https://example.test/bun-mobile.png',
};

test('guest is redirected to login when ordering a burger', async ({ page }) => {
  let ingredientsRequested = false;
  await page.route('**/ingredients', async (route) => {
    ingredientsRequested = true;
    await route.fulfill({ json: { success: true, data: [bun] } });
  });
  await page.route('**/auth/user', async (route) => {
    await route.fulfill({
      status: 401,
      json: { success: false, message: 'jwt expired' },
    });
  });

  await page.goto('/');
  await expect.poll(() => ingredientsRequested).toBe(true);
  await expect(page.getByText(bun.name)).toBeVisible();
  await page.getByRole('button', { name: 'Добавить' }).click();
  await page.getByRole('button', { name: 'Оформить заказ' }).click();

  await expect(page).toHaveURL(/\/login$/);
});
