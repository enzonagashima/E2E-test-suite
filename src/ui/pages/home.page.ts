import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
  constructor(readonly page: Page) {}

  heroTitle() {
    return this.page.getByRole('heading', { name: /welcome to shady meadows b&b/i });
  }

  bookingSection() {
    return this.page.locator('#booking');
  }

  roomsSection() {
    return this.page.locator('#rooms');
  }

  contactSection() {
    return this.page.locator('#contact');
  }

  contactHeading() {
    return this.page.getByRole('heading', { name: /send us a message/i });
  }

  roomCards() {
    return this.roomsSection().locator('.room-card');
  }

  roomCard(index: number) {
    return this.roomCards().nth(index);
  }

  navLink(name: string | RegExp) {
    return this.page.getByRole('link', { name });
  }

  bookNowLink(index: number) {
    return this.roomCard(index).getByRole('link', { name: /^book now$/i });
  }

  checkInInput() {
    return this.bookingSection().locator('input').first();
  }

  checkOutInput() {
    return this.bookingSection().locator('input').nth(1);
  }

  checkAvailabilityButton() {
    return this.bookingSection().getByRole('button', { name: /check availability/i });
  }

  contactName() {
    return this.page.getByTestId('ContactName');
  }

  contactEmail() {
    return this.page.getByTestId('ContactEmail');
  }

  contactPhone() {
    return this.page.getByTestId('ContactPhone');
  }

  contactSubject() {
    return this.page.getByTestId('ContactSubject');
  }

  contactMessage() {
    return this.page.getByTestId('ContactDescription');
  }

  contactSubmit() {
    return this.contactSection().getByRole('button', { name: /^submit$/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async expectLoaded() {
    await expect(this.heroTitle()).toBeVisible();
    await expect(this.roomsSection()).toBeVisible();
    await expect(this.contactSection()).toBeVisible();
  }
}
