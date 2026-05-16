import { expect, Page } from '@playwright/test';

export class ReservationPage {
  constructor(readonly page: Page) {}

  roomHeading() {
    return this.page.getByRole('heading', { level: 1 });
  }

  bookingTitle() {
    return this.page.getByRole('heading', { name: /book this room/i });
  }

  reserveNowButton() {
    return this.page.getByRole('button', { name: /^reserve now$/i });
  }

  priceSummary() {
    return this.page.getByRole('heading', { name: /price summary/i });
  }

  totalPrice() {
    return this.page.getByText(/^total$/i).locator('..');
  }

  similarRooms() {
    return this.page.getByRole('heading', { name: /similar rooms you might like/i });
  }

  similarRoomLinks() {
    return this.page.getByText('View Details');
  }

  async goto(roomId = 1, checkin = '2026-05-13', checkout = '2026-05-14') {
    await this.page.goto(`/reservation/${roomId}?checkin=${checkin}&checkout=${checkout}`);
  }

  async expectLoaded() {
    await expect(this.roomHeading()).toBeVisible();
    await expect(this.bookingTitle()).toBeVisible();
    await expect(this.priceSummary()).toBeVisible();
  }
}
