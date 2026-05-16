import { expect, test } from '@playwright/test';
import { HomePage } from '../../src/ui/pages/home.page.js';

test.describe('Automation in Testing contact form', () => {
  test('shows validation when submitting the form empty', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.contactSubmit().click();
    await expect(home.contactSection()).toContainText(/may not be blank/i);
  });

  test('accepts a valid contact submission', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.contactName().fill('Codex Tester');
    await home.contactEmail().fill('codex@example.com');
    await home.contactPhone().fill('11999999999');
    await home.contactSubject().fill('Testing contact flow');
    await home.contactMessage().fill('This is a valid submission from an automated test.');
    await home.contactSubmit().click();

    await expect(home.contactSection()).toContainText(/thanks for getting in touch/i);
    await expect(home.contactSection()).toContainText(/testing contact flow/i);
  });

  test('rejects invalid email addresses', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.contactName().fill('Codex Tester');
    await home.contactEmail().fill('not-an-email');
    await home.contactPhone().fill('11999999999');
    await home.contactSubject().fill('Testing contact flow');
    await home.contactMessage().fill('This is a valid submission from an automated test.');
    await home.contactSubmit().click();

    await expect(home.contactSection()).toContainText(/well-formed email address/i);
  });

  test('supports keyboard entry on the contact name field', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.contactName().pressSequentially('Keyboard User');
    await expect(home.contactName()).toHaveValue('Keyboard User');
  });
});
