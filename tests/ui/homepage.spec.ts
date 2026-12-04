import { test, expect } from '../../fixtures/test';
import { MAJOR_SECTION_HEADINGS } from '../../test-data/form-data';

test.describe('Automation Practice Homepage', () => {
  test.beforeEach(async ({ automationPracticePage }) => {
    await automationPracticePage.goto();
  });

  test('TAP-001 - Verify homepage loads successfully', async ({ automationPracticePage }) => {
    await test.step('Verify homepage URL and primary headings are visible', async () => {
      await expect(automationPracticePage.page).toHaveURL('/');
      await expect(automationPracticePage.mainHeading).toBeVisible();
      await expect(automationPracticePage.sectionHeading('Data Entry Form')).toBeVisible();
    });
  });

  test('TAP-002 - Verify all major sections are present', async ({ automationPracticePage }) => {
    await test.step('Verify every expected section heading is visible', async () => {
      for (const section of MAJOR_SECTION_HEADINGS) {
        await expect(automationPracticePage.sectionHeading(section)).toBeVisible();
      }
    });
  });
});
