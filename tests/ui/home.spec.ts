import { expect, test } from '@playwright/test';
import { HomePage } from '../../src/ui/pages/home.page.js';

test.describe('Automation in Testing home page', () => {
  test('loads the hero and rooms section', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.expectLoaded();
  });

  test('renders room cards', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const cards = home.roomCards();
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThan(0);
    await expect(home.roomCard(0).getByRole('heading', { name: /single/i })).toBeVisible();
  });

  test('displays booking actions for each room', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await expect(home.bookNowLink(0)).toHaveAttribute('href', /\/reservation\/1/);
    await expect(home.bookNowLink(1)).toHaveAttribute('href', /\/reservation\/2/);
    await expect(home.bookNowLink(2)).toHaveAttribute('href', /\/reservation\/3/);
  });

  test('navigates to the contact section', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await page.locator('#navbarNav').getByRole('link', { name: /^contact$/i }).click();
    await expect(home.contactHeading()).toBeVisible();
  });

  test('shows the booking widget with default dates', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await expect(home.bookingSection()).toBeVisible();
    await expect(home.checkInInput()).toHaveValue(/\d{2}\/\d{2}\/\d{4}/);
    await expect(home.checkOutInput()).toHaveValue(/\d{2}\/\d{2}\/\d{4}/);
    await expect(home.checkAvailabilityButton()).toBeVisible();
  });

  test('has a visually stable hero section', async ({ page }) => {
    // O baseline foi gerado no Windows; fontes e antialiasing mudam entre sistemas.
    // Rode com --update-snapshots para gerar um baseline para o seu sistema.
    test.skip(process.platform !== 'win32', 'Baseline visual disponível apenas para Windows');
    const home = new HomePage(page);
    await home.goto();

    await expect(home.bookingSection()).toHaveScreenshot('home-booking.png', {
      maxDiffPixelRatio: 0.05,
    });
  });
});
