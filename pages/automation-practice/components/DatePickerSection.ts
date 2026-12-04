import { Locator, Page } from '@playwright/test';

export class DatePickerSection {
  readonly datePicker1Input: Locator;
  readonly datePicker2Input: Locator;
  readonly calendarPopup: Locator;
  readonly startDateInput: Locator;
  readonly endDateInput: Locator;
  readonly submitRangeButton: Locator;
  readonly rangeResult: Locator;

  constructor(page: Page) {
    this.datePicker1Input = page.locator('#datepicker');
    this.datePicker2Input = page.locator('#txtDate');
    this.calendarPopup = page.locator('#ui-datepicker-div');
    this.startDateInput = page.getByPlaceholder('Start Date');
    this.endDateInput = page.getByPlaceholder('End Date');
    this.submitRangeButton = page.locator('.date-picker-box').getByRole('button', { name: 'Submit' });
    this.rangeResult = page.locator('#result');
  }

  async selectDateInPicker1Day(day: string): Promise<void> {
    await this.datePicker1Input.click();
    await this.calendarPopup.waitFor({ state: 'visible' });
    await this.calendarPopup.getByRole('link', { name: day, exact: true }).click();
  }

  async selectDateInPicker2Day(day: string): Promise<void> {
    await this.datePicker2Input.click();
    await this.calendarPopup.waitFor({ state: 'visible' });
    await this.calendarPopup.getByRole('link', { name: day, exact: true }).click();
  }

  async setDateRange(startDate: string, endDate: string): Promise<void> {
    await this.startDateInput.fill(startDate);
    await this.endDateInput.fill(endDate);
  }

  async typeRawStartDate(value: string): Promise<void> {
    await this.startDateInput.click();
    await this.startDateInput.pressSequentially(value);
  }

  async submitDateRange(): Promise<void> {
    await this.submitRangeButton.click();
  }
}
