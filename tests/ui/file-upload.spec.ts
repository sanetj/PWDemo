import { test, expect } from '../../fixtures/test';
import { UPLOAD_TEST_DATA } from '../../test-data/form-data';

test.describe('File Upload', () => {
  test.beforeEach(async ({ automationPracticePage }) => {
    await automationPracticePage.goto();
  });

  test('TAP-018 - Verify single file upload control is visible', async ({
    automationPracticePage,
  }) => {
    const { fileUploadSection } = automationPracticePage;

    await test.step('Verify single file input is visible and enabled', async () => {
      await expect(fileUploadSection.singleFileInput).toBeVisible();
      await expect(fileUploadSection.singleFileInput).toBeEnabled();
    });

    await test.step('Verify single file input accepts a file selection', async () => {
      await fileUploadSection.selectSingleFile(UPLOAD_TEST_DATA.singleFile.path);
      const selectedFileName = await fileUploadSection.getSelectedSingleFileName();
      expect(selectedFileName).toBe(UPLOAD_TEST_DATA.singleFile.name);
    });
  });

  test('TAP-019 - Verify single file can be selected and uploaded', async ({
    automationPracticePage,
  }) => {
    const { fileUploadSection } = automationPracticePage;

    await test.step('Select and upload a valid file', async () => {
      await fileUploadSection.uploadSingleFile(UPLOAD_TEST_DATA.singleFile.path);
    });

    await test.step('Verify upload confirmation message', async () => {
      await expect(fileUploadSection.singleFileStatus).toContainText(
        `Single file selected: ${UPLOAD_TEST_DATA.singleFile.name}`
      );
      await expect(fileUploadSection.singleFileStatus).toContainText(
        `Type: ${UPLOAD_TEST_DATA.singleFile.mimeType}`
      );
    });
  });

  test('TAP-020 - Verify multiple file upload control is visible', async ({
    automationPracticePage,
  }) => {
    const { fileUploadSection } = automationPracticePage;

    await test.step('Verify multiple file input is visible, enabled, and has multiple attribute', async () => {
      await expect(fileUploadSection.multipleFilesInput).toBeVisible();
      await expect(fileUploadSection.multipleFilesInput).toBeEnabled();
      await expect(fileUploadSection.multipleFilesInput).toHaveAttribute('multiple', '');
    });

    await test.step('Verify multiple file input accepts multiple selected files', async () => {
      await fileUploadSection.selectMultipleFiles(
        UPLOAD_TEST_DATA.multipleFiles.map((file) => file.path)
      );
      const selectedNames = await fileUploadSection.getSelectedMultipleFileNames();
      expect(selectedNames).toEqual(UPLOAD_TEST_DATA.multipleFiles.map((file) => file.name));
    });
  });
});
