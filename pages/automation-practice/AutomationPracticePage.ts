import { Locator, Page } from '@playwright/test';
import { DataEntryForm } from './components/DataEntryForm';
import { DatePickerSection } from './components/DatePickerSection';
import { FileUploadSection } from './components/FileUploadSection';

export class AutomationPracticePage {
  readonly page: Page;
  readonly dataEntryForm: DataEntryForm;
  readonly datePickerSection: DatePickerSection;
  readonly fileUploadSection: FileUploadSection;
  readonly mainHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dataEntryForm = new DataEntryForm(page);
    this.datePickerSection = new DatePickerSection(page);
    this.fileUploadSection = new FileUploadSection(page);
    this.mainHeading = page.getByRole('heading', { name: 'Automation Testing Practice' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  sectionHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true });
  }
}
