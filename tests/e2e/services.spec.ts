import { test, expect, type Page } from '@playwright/test';

/**
 * The six online services, every state, in demo mode (scenarios: lib/demo/fixtures.ts).
 * English UI so the assertions read clearly; Arabic layout is covered by pages.spec.ts.
 */
const badge = (page: Page) => page.getByTestId('demo-badge');
const submit = (page: Page, name: RegExp) => page.getByRole('button', { name }).click();

test.describe('availability', () => {
  test('validates before sending', async ({ page }) => {
    await page.goto('/en/availability');
    await submit(page, /check availability/i);
    await expect(page.getByText('Enter your landline number with the area code')).toBeVisible();
    await expect(page.getByLabel('Landline number')).toBeFocused();
    await expect(badge(page)).toHaveCount(0);
  });

  test('shows what is available, labelled as sample data', async ({ page }) => {
    await page.goto('/en/availability');
    await page.getByLabel('Landline number').fill('011 1234568');
    await submit(page, /check availability/i);
    await expect(page.getByText('Good news!')).toBeVisible();
    await expect(badge(page)).toBeVisible();
  });

  test('arrives from the homepage with ?phone= and runs straight away', async ({ page }) => {
    await page.goto('/en/availability?phone=0111234568');
    await expect(page.getByText('Good news!')).toBeVisible();
  });

  test('unknown number offers the area check', async ({ page }) => {
    await page.goto('/en/availability');
    await page.getByLabel('Landline number').fill('011 1230000');
    await submit(page, /check availability/i);
    await page.getByRole('button', { name: 'Check by area' }).click();
    await expect(page.getByLabel('Governorate')).toBeVisible();
  });

  test('by area', async ({ page }) => {
    await page.goto('/en/availability?by=area');
    await page.getByLabel('Governorate').selectOption({ index: 1 });
    await page.getByLabel('Area or neighbourhood').fill('Mezzeh');
    await submit(page, /check availability/i);
    await expect(page.getByText('Tarassul ADSL').first()).toBeVisible();
    await expect(badge(page)).toBeVisible();
  });
});

test.describe('bill inquiry', () => {
  test('paid / unpaid / not found / service error', async ({ page }) => {
    await page.goto('/en/e-services/bill');
    const phone = page.getByLabel('Landline number');

    await phone.fill('011 1234561');
    await submit(page, /check your bill/i);
    await expect(page.locator('.svc-status--paid')).toHaveText('Paid');
    await expect(badge(page)).toBeVisible();

    await phone.fill('011 1234565');
    await submit(page, /check your bill/i);
    await expect(page.locator('.svc-status--unpaid')).toBeVisible();

    await phone.fill('011 1230000');
    await submit(page, /check your bill/i);
    await expect(page.getByText('No bill found for this number')).toBeVisible();

    await phone.fill('011 1239999');
    await submit(page, /check your bill/i);
    await expect(page.getByText('The inquiry didn’t go through')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  });
});

test.describe('Tarassul ports', () => {
  test('free port and no port', async ({ page }) => {
    await page.goto('/en/e-services/tarassul-ports');
    await page.getByLabel('Landline number').fill('011 1234562');
    await submit(page, /check for a port/i);
    await expect(page.getByText('A port is free')).toBeVisible();
    await page.getByLabel('Landline number').fill('011 1234563');
    await submit(page, /check for a port/i);
    await expect(page.getByText('No port is free right now')).toBeVisible();
  });
});

test.describe('complaint → track', () => {
  test('lists every missing field, then sends and tracks the request', async ({ page }) => {
    await page.goto('/en/support/complaint');
    await submit(page, /send report/i);
    for (const msg of ['Choose the service', 'Enter your landline number', 'Enter your name', 'Add a number we can reach you on', 'Describe the problem']) {
      await expect(page.getByText(msg)).toBeVisible();
    }

    await page.getByLabel('Service', { exact: true }).selectOption('adsl');
    await page.getByLabel('Landline number concerned').fill('011 1234567');
    await page.getByLabel('Your name').fill('Sara');
    await page.getByLabel('Number to reach you on').fill('0991234567');
    await page.getByLabel('What happened?').fill('No internet since this morning, the router light is red.');
    await submit(page, /send report/i);

    await expect(page.getByText('We’ve received your request')).toBeVisible();
    await expect(badge(page)).toBeVisible();
    const reference = (await page.locator('.svc-reference .num').textContent())!.trim();
    expect(reference).toMatch(/^DEMO-/);

    await page.getByRole('link', { name: 'Track this request' }).click();
    await expect(page).toHaveURL(new RegExp(`ref=${reference}`));
    await expect(page.getByText('Being worked on').first()).toBeVisible();
  });

  test('keeps what was written when sending fails', async ({ page }) => {
    await page.goto('/en/support/complaint');
    await page.getByLabel('Service', { exact: true }).selectOption('landline');
    await page.getByLabel('Landline number concerned').fill('011 1239999');
    await page.getByLabel('Your name').fill('Sara');
    await page.getByLabel('Number to reach you on').fill('0991234567');
    await page.getByLabel('What happened?').fill('The line is completely silent.');
    await submit(page, /send report/i);
    await expect(page.getByText('Your request wasn’t sent')).toBeVisible();
    await expect(page.getByLabel('What happened?')).toHaveValue('The line is completely silent.');
  });

  test('unknown reference', async ({ page }) => {
    await page.goto('/en/support/track?ref=DEMO404-X');
    await expect(page.getByText('No request with that number')).toBeVisible();
  });
});

test.describe('account', () => {
  test('wrong password, sign in, sign out', async ({ page }) => {
    await page.goto('/en/account');
    await page.getByLabel('Username').fill('demo');
    await page.getByLabel('Password').fill('nope');
    await submit(page, /^sign in$/i);
    await expect(page.getByText('The username or password is wrong')).toBeVisible();

    await page.getByLabel('Password').fill('demo');
    await submit(page, /^sign in$/i);
    await expect(page.getByText('Welcome, Demo customer')).toBeVisible();
    await expect(badge(page)).toBeVisible();

    // the session survives a reload (httpOnly cookie read on the server)
    await page.reload();
    await expect(page.getByText('Welcome, Demo customer')).toBeVisible();
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === 'auth_token')?.httpOnly).toBe(true);

    await page.getByRole('button', { name: 'Sign out' }).click();
    await expect(page.getByRole('button', { name: /^sign in$/i })).toBeVisible();
  });
});

test('homepage coverage check hands over to the availability page', async ({ page }) => {
  await page.goto('/en');
  const field = page.getByPlaceholder('011 1234567').first();
  await field.scrollIntoViewIfNeeded();
  await field.fill('011 1234568');
  await field.press('Enter');
  await expect(page).toHaveURL(/\/en\/availability\?phone=/);
  await expect(page.getByText('Good news!')).toBeVisible();
});
