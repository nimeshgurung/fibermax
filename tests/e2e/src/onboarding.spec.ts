import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { mockOnboardingApi, typedDay } from './onboarding-api.mock';

async function typeMyDay(page: Page) {
  await page.goto('/');
  await expect(page).toHaveURL(/\/onboarding\/ask$/);
  await page.getByRole('button', { name: 'Type instead' }).click();
  await page.getByRole('textbox', { name: 'What you eat on a normal day' }).fill(typedDay);
  await page.getByRole('button', { name: 'Count my fibre' }).click();
}

async function chooseKeenAndStart(page: Page) {
  await expect(page).toHaveURL(/\/onboarding\/pace$/);
  await page.getByRole('radio', { name: /^Keen: 3 a week/ }).click();
  await expect(page.getByText('Keen! I like it.')).toBeVisible();
  await page.getByRole('button', { name: 'Start my plan' }).click();
  await expect(page).toHaveURL(/\/today$/);
}

test('types a normal day and starts a plan', async ({ page }) => {
  const api = await mockOnboardingApi(page);
  await typeMyDay(page);

  await expect(page).toHaveURL(/\/onboarding\/tally$/);
  await expect(page.getByLabel('Porridge, 4 grams')).toBeVisible();
  await expect(page.getByLabel('Ham sandwich, 4 grams')).toBeVisible();
  await expect(page.getByLabel('Lentil soup, 7 grams')).toBeVisible();
  await expect(page.getByLabel('15 grams')).toBeVisible();
  await expect(page.getByText('Lentils at tea! I like you already.')).toBeVisible();
  await expect(page.getByText('Most people manage about 16 g. The goal is 30 g.')).toBeVisible();
  expect(api.tally).toEqual([{ said: typedDay }]);

  await page.getByRole('button', { name: 'Find easy wins' }).click();
  await expect(page).toHaveURL(/\/onboarding\/tweaks$/);
  await expect(page.getByText('Flax on porridge')).toBeVisible();
  await expect(page.getByText('An apple at four')).toBeVisible();
  await expect(page.getByText('on a normal day, plus these two')).toBeVisible();
  expect(api.tweaks).toEqual([expect.objectContaining({ goalGrams: 30 })]);

  await page.getByRole('button', { name: 'Keep' }).nth(1).click();
  await expect(page.getByText('on a normal day, plus this one')).toBeVisible();
  await expect(page.getByLabel('18 grams')).toBeVisible();

  await page.getByRole('button', { name: 'Sounds good' }).click();
  await chooseKeenAndStart(page);
});

test('recovers with the example day when counting fails', async ({ page }) => {
  const api = await mockOnboardingApi(page, { tally: 'fail' });
  await typeMyDay(page);

  await expect(page.getByText('Sorry, I lost count for a moment.', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  await page.getByRole('button', { name: 'Use an example' }).click();

  await expect(page).toHaveURL(/\/onboarding\/tally$/);
  await expect(page.getByLabel('Pasta with tomato sauce, 4 grams')).toBeVisible();
  await expect(page.getByLabel('13 grams')).toBeVisible();
  await page.getByRole('button', { name: 'Find easy wins' }).click();

  await expect(page.getByText('Beans in the pasta sauce')).toBeVisible();
  expect(api.tweaks).toHaveLength(0);
  await page.getByRole('button', { name: 'Sounds good' }).click();
  await chooseKeenAndStart(page);
});

test('tries the tally again after a failure', async ({ page }) => {
  const api = await mockOnboardingApi(page, { tally: 'fail-once' });
  await typeMyDay(page);

  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page).toHaveURL(/\/onboarding\/tally$/);
  await expect(page.getByLabel('Lentil soup, 7 grams')).toBeVisible();
  expect(api.tally).toHaveLength(2);
});

test('recovers with example tweaks when finding tweaks fails', async ({ page }) => {
  await mockOnboardingApi(page, { tweaks: 'fail' });
  await typeMyDay(page);
  await page.getByRole('button', { name: 'Find easy wins' }).click();

  await expect(page.getByText('My ideas went a bit fuzzy.', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Use an example' }).click();
  await expect(page.getByText('Flax on porridge')).toBeVisible();
  await expect(page.getByText('Beans in the pasta sauce')).toBeVisible();
  await page.getByRole('button', { name: 'Sounds good' }).click();
  await chooseKeenAndStart(page);
});

test('skips onboarding from the first step', async ({ page }) => {
  await mockOnboardingApi(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Skip' }).click();
  await expect(page).toHaveURL(/\/today$/);
});
