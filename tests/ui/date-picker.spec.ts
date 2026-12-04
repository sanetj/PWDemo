import { test, expect } from '../../fixtures/test';
import { DATE_PICKER_TEST_DATA } from '../../test-data/form-data';

test.describe('Date Pickers', () => {
  test.beforeEach(async ({ automationPracticePage }) => {
    await automationPracticePage.goto();
  });

  test('TAP-013 - Verify Date Picker 1 accepts a date in mm/dd/yyyy format', async ({
    automationPracticePage,
  }) => {
    const { datePickerSection } = automationPracticePage;

    await test.step('Open Date Picker 1 and select day 15 from the calendar', async () => {
      await expect(datePickerSection.datePicker1Input).toBeVisible();
      await expect(datePickerSection.datePicker1Input).toBeEnabled();
      await datePickerSection.selectDateInPicker1Day(DATE_PICKER_TEST_DATA.picker1Day);
    });

    await test.step('Verify Date Picker 1 displays date in mm/dd/yyyy format', async () => {
      await expect(datePickerSection.datePicker1Input).toHaveValue(
        DATE_PICKER_TEST_DATA.picker1Pattern
      );
    });
  });

  test('TAP-014 - Verify Date Picker 2 accepts a date in dd/mm/yyyy format', async ({
    automationPracticePage,
  }) => {
    const { datePickerSection } = automationPracticePage;

    await test.step('Open Date Picker 2 and select day 20 from the calendar', async () => {
      await expect(datePickerSection.datePicker2Input).toBeVisible();
      await expect(datePickerSection.datePicker2Input).toBeEnabled();
      await datePickerSection.selectDateInPicker2Day(DATE_PICKER_TEST_DATA.picker2Day);
    });

    await test.step('Verify Date Picker 2 displays date in dd/mm/yyyy format', async () => {
      await expect(datePickerSection.datePicker2Input).toHaveValue(
        DATE_PICKER_TEST_DATA.picker2Pattern
      );
    });
  });

  test('TAP-015 - Verify Date Picker 3 start and end dates can be set', async ({
    automationPracticePage,
  }) => {
    const { datePickerSection } = automationPracticePage;
    const { validRange } = DATE_PICKER_TEST_DATA;

    await test.step('Set valid start and end dates', async () => {
      await expect(datePickerSection.startDateInput).toBeVisible();
      await expect(datePickerSection.endDateInput).toBeVisible();
      await datePickerSection.setDateRange(validRange.start, validRange.end);
    });

    await test.step('Verify both start and end dates are retained', async () => {
      await expect(datePickerSection.startDateInput).toHaveValue(validRange.start);
      await expect(datePickerSection.endDateInput).toHaveValue(validRange.end);
    });
  });

  test('TAP-016 - Verify invalid date format is rejected or handled', async ({
    automationPracticePage,
  }) => {
    const { datePickerSection } = automationPracticePage;
    const { invalidRange } = DATE_PICKER_TEST_DATA;

    await test.step('Verify native date input rejects non-date text entry', async () => {
      await datePickerSection.typeRawStartDate(invalidRange.rawInvalidText);
      await expect(datePickerSection.startDateInput).toHaveValue('');
    });

    await test.step('Verify submitting an invalid date range (end before start) shows validation error', async () => {
      await datePickerSection.setDateRange(
        invalidRange.startAfterEnd,
        invalidRange.endBeforeStart
      );
      await datePickerSection.submitDateRange();
      await expect(datePickerSection.rangeResult).toHaveText(invalidRange.expectedError);
    });
  });

  test('TAP-017 - Verify date range submission works', async ({ automationPracticePage }) => {
    const { datePickerSection } = automationPracticePage;
    const { validRange } = DATE_PICKER_TEST_DATA;

    await test.step('Enter a valid 10-day date range', async () => {
      await datePickerSection.setDateRange(validRange.start, validRange.end);
    });

    await test.step('Submit the date range and verify calculated result', async () => {
      await datePickerSection.submitDateRange();
      await expect(datePickerSection.rangeResult).toHaveText(validRange.expectedMessage);
    });
  });
});
