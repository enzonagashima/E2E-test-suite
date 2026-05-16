import { expect, test } from '@playwright/test';
import { HomePage } from '../../src/ui/pages/home.page.js';
import { ReservationPage } from '../../src/ui/pages/reservation.page.js';

test.describe('Reservation page', () => {
  test('loads the selected room details', async ({ page }) => {
    const reservation = new ReservationPage(page);
    await reservation.goto(1);
    await reservation.expectLoaded();
    await expect(reservation.roomHeading()).toContainText('Single Room');
  });

  test('shows a usable price summary', async ({ page }) => {
    const reservation = new ReservationPage(page);
    await reservation.goto(1);

    await expect(reservation.priceSummary()).toBeVisible();
    await expect(page.getByText(/total/i)).toBeVisible();
    await expect(page.getByText(/£140/i)).toBeVisible();
  });

  test('shows similar room links', async ({ page }) => {
    const reservation = new ReservationPage(page);
    await reservation.goto(1);

    await expect(reservation.similarRooms()).toBeVisible();
    await expect(reservation.similarRoomLinks()).toHaveCount(2);
  });

  test('navigates from the home page to a reservation page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.bookNowLink(0).click();
    await expect(page).toHaveURL(/\/reservation\/1\?checkin=/);
  });

  test('shows the browser error page for a malformed room parameter', async ({ page }) => {
    const reservation = new ReservationPage(page);
    await page.goto('/reservation/abc?checkin=2026-05-13&checkout=2026-05-14');

    await expect(page.getByText(/this page couldn.?t load/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /reload/i })).toBeVisible();
    await expect(reservation.bookingTitle()).toHaveCount(0);
  });
});
