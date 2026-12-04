import { Locator, Page } from '@playwright/test';

export type Gender = 'Male' | 'Female';

export type DayName =
  | 'Sunday'
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday';

export interface ContactDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export class DataEntryForm {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly maleRadio: Locator;
  readonly femaleRadio: Locator;
  readonly countryDropdown: Locator;
  readonly colorsDropdown: Locator;
  readonly sortedListDropdown: Locator;

  constructor(private readonly page: Page) {
    this.nameInput = page.getByPlaceholder('Enter Name');
    this.emailInput = page.getByPlaceholder('Enter EMail');
    this.phoneInput = page.getByPlaceholder('Enter Phone');
    this.addressInput = page.getByLabel('Address:');
    this.maleRadio = page.getByRole('radio', { name: 'Male', exact: true });
    this.femaleRadio = page.getByRole('radio', { name: 'Female', exact: true });
    this.countryDropdown = page.getByLabel('Country:');
    this.colorsDropdown = page.getByLabel('Colors:');
    this.sortedListDropdown = page.getByLabel('Sorted List:');
  }

  dayCheckbox(day: DayName): Locator {
    return this.page.getByRole('checkbox', { name: day, exact: true });
  }

  selectedOption(dropdown: Locator): Locator {
    return dropdown.locator('option:checked');
  }

  async fillName(name: string): Promise<void> {
    await this.nameInput.fill(name);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPhone(phone: string): Promise<void> {
    await this.phoneInput.fill(phone);
  }

  async fillAddress(address: string): Promise<void> {
    await this.addressInput.fill(address);
  }

  async fillContactDetails(details: ContactDetails): Promise<void> {
    await this.fillName(details.name);
    await this.fillEmail(details.email);
    await this.fillPhone(details.phone);
    await this.fillAddress(details.address);
  }

  async selectGender(gender: Gender): Promise<void> {
    const radio = gender === 'Male' ? this.maleRadio : this.femaleRadio;
    await radio.check();
  }

  async selectDays(days: readonly DayName[]): Promise<void> {
    for (const day of days) {
      await this.dayCheckbox(day).check();
    }
  }

  async unselectDay(day: DayName): Promise<void> {
    await this.dayCheckbox(day).uncheck();
  }

  async selectCountry(countryLabel: string): Promise<void> {
    await this.countryDropdown.click();
    await this.countryDropdown.selectOption({ label: countryLabel });
  }

  async selectColor(colorLabel: string): Promise<void> {
    await this.colorsDropdown.click();
    await this.colorsDropdown.selectOption({ label: colorLabel });
  }

  async getSortedListOptionLabels(): Promise<string[]> {
    await this.sortedListDropdown.click();
    const texts = await this.sortedListDropdown.locator('option').allTextContents();
    return texts.map((text) => text.trim());
  }

  async selectSortedListOption(optionLabel: string): Promise<void> {
    await this.sortedListDropdown.selectOption({ label: optionLabel });
  }
}
