import { Locator, Page } from '@playwright/test';

export class FileUploadSection {
  readonly singleFileInput: Locator;
  readonly uploadSingleFileButton: Locator;
  readonly singleFileStatus: Locator;
  readonly multipleFilesInput: Locator;
  readonly uploadMultipleFilesButton: Locator;
  readonly multipleFilesStatus: Locator;

  constructor(page: Page) {
    this.singleFileInput = page.locator('#singleFileInput');
    this.uploadSingleFileButton = page.getByRole('button', { name: 'Upload Single File' });
    this.singleFileStatus = page.locator('#singleFileStatus');
    this.multipleFilesInput = page.locator('#multipleFilesInput');
    this.uploadMultipleFilesButton = page.getByRole('button', { name: 'Upload Multiple Files' });
    this.multipleFilesStatus = page.locator('#multipleFilesStatus');
  }

  async selectSingleFile(filePath: string): Promise<void> {
    await this.singleFileInput.setInputFiles(filePath);
  }

  async uploadSingleFile(filePath: string): Promise<void> {
    await this.selectSingleFile(filePath);
    await this.uploadSingleFileButton.click();
  }

  async selectMultipleFiles(filePaths: string[]): Promise<void> {
    await this.multipleFilesInput.setInputFiles(filePaths);
  }

  async getSelectedSingleFileName(): Promise<string | null> {
    return this.singleFileInput.evaluate(
      (el: HTMLInputElement) => el.files?.[0]?.name ?? null
    );
  }

  async getSelectedMultipleFileNames(): Promise<string[]> {
    return this.multipleFilesInput.evaluate((el: HTMLInputElement) =>
      Array.from(el.files ?? []).map((file) => file.name)
    );
  }
}
