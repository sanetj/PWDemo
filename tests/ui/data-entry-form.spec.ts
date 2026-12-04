import { test, expect } from '../../fixtures/test';
import { FORM_TEST_DATA } from '../../test-data/form-data';

test.describe('Data Entry Form', () => {
  test.beforeEach(async ({ automationPracticePage }) => {
    await automationPracticePage.goto();
  });

  test('TAP-003 - Verify Name field is visible and editable', async ({ automationPracticePage }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify Name field is visible and enabled', async () => {
      await expect(dataEntryForm.nameInput).toBeVisible();
      await expect(dataEntryForm.nameInput).toBeEnabled();
    });

    await test.step('Enter Name and verify entered value is retained', async () => {
      await dataEntryForm.fillName(FORM_TEST_DATA.singleFields.name);
      await expect(dataEntryForm.nameInput).toHaveValue(FORM_TEST_DATA.singleFields.name);
    });
  });

  test('TAP-004 - Verify Email field is visible and editable', async ({ automationPracticePage }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify Email field is visible and enabled', async () => {
      await expect(dataEntryForm.emailInput).toBeVisible();
      await expect(dataEntryForm.emailInput).toBeEnabled();
    });

    await test.step('Enter Email and verify entered value is retained', async () => {
      await dataEntryForm.fillEmail(FORM_TEST_DATA.singleFields.email);
      await expect(dataEntryForm.emailInput).toHaveValue(FORM_TEST_DATA.singleFields.email);
    });
  });

  test('TAP-005 - Verify Phone field is visible and editable', async ({ automationPracticePage }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify Phone field is visible and enabled', async () => {
      await expect(dataEntryForm.phoneInput).toBeVisible();
      await expect(dataEntryForm.phoneInput).toBeEnabled();
    });

    await test.step('Enter Phone and verify entered value is retained', async () => {
      await dataEntryForm.fillPhone(FORM_TEST_DATA.singleFields.phone);
      await expect(dataEntryForm.phoneInput).toHaveValue(FORM_TEST_DATA.singleFields.phone);
    });
  });

  test('TAP-006 - Verify Address field is visible and editable', async ({ automationPracticePage }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify Address field is visible and enabled', async () => {
      await expect(dataEntryForm.addressInput).toBeVisible();
      await expect(dataEntryForm.addressInput).toBeEnabled();
    });

    await test.step('Enter multiline address text', async () => {
      await dataEntryForm.fillAddress(FORM_TEST_DATA.singleFields.multilineAddress);
    });

    await test.step('Verify entered multiline address is retained', async () => {
      await expect(dataEntryForm.addressInput).toHaveValue(
        FORM_TEST_DATA.singleFields.multilineAddress
      );
    });
  });

  test('TAP-007 - Verify gender radio buttons work', async ({ automationPracticePage }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Select Male radio button and verify it is checked', async () => {
      await dataEntryForm.selectGender('Male');
      await expect(dataEntryForm.maleRadio).toBeChecked();
    });

    await test.step('Select Female radio button and verify Male is deselected', async () => {
      await dataEntryForm.selectGender('Female');
      await expect(dataEntryForm.femaleRadio).toBeChecked();
      await expect(dataEntryForm.maleRadio).not.toBeChecked();
    });
  });

  test('TAP-008 - Verify day checkboxes work', async ({ automationPracticePage }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify all seven day checkboxes are present', async () => {
      for (const day of FORM_TEST_DATA.allDays) {
        await expect(dataEntryForm.dayCheckbox(day)).toBeVisible();
      }
    });

    await test.step('Select Monday, Wednesday, and Friday checkboxes', async () => {
      await dataEntryForm.selectDays(FORM_TEST_DATA.selectedDays);
    });

    await test.step('Verify all selected days remain checked simultaneously', async () => {
      for (const day of FORM_TEST_DATA.selectedDays) {
        await expect(dataEntryForm.dayCheckbox(day)).toBeChecked();
      }
    });

    await test.step('Deselect Wednesday and verify Monday and Friday remain checked', async () => {
      await dataEntryForm.unselectDay(FORM_TEST_DATA.deselectedDay);
      await expect(dataEntryForm.dayCheckbox(FORM_TEST_DATA.deselectedDay)).not.toBeChecked();
      await expect(dataEntryForm.dayCheckbox('Monday')).toBeChecked();
      await expect(dataEntryForm.dayCheckbox('Friday')).toBeChecked();
    });
  });

  test('TAP-009 - Verify Country dropdown opens and allows selection', async ({
    automationPracticePage,
  }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify Country dropdown is visible and enabled', async () => {
      await expect(dataEntryForm.countryDropdown).toBeVisible();
      await expect(dataEntryForm.countryDropdown).toBeEnabled();
    });

    await test.step('Open Country dropdown and select India', async () => {
      await dataEntryForm.selectCountry(FORM_TEST_DATA.country.label);
    });

    await test.step('Verify India is selected and displayed in Country dropdown', async () => {
      await expect(dataEntryForm.countryDropdown).toHaveValue(FORM_TEST_DATA.country.value);
      await expect(dataEntryForm.selectedOption(dataEntryForm.countryDropdown)).toHaveText(
        FORM_TEST_DATA.country.label
      );
    });
  });

  test('TAP-010 - Verify Colors dropdown opens and allows selection', async ({
    automationPracticePage,
  }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify Colors dropdown is visible and enabled', async () => {
      await expect(dataEntryForm.colorsDropdown).toBeVisible();
      await expect(dataEntryForm.colorsDropdown).toBeEnabled();
    });

    await test.step('Open Colors dropdown and select Blue', async () => {
      await dataEntryForm.selectColor(FORM_TEST_DATA.color.label);
    });

    await test.step('Verify Blue is selected and displayed in Colors dropdown', async () => {
      await expect(dataEntryForm.colorsDropdown).toHaveValue(FORM_TEST_DATA.color.value);
      await expect(dataEntryForm.selectedOption(dataEntryForm.colorsDropdown)).toHaveText(
        FORM_TEST_DATA.color.label
      );
    });
  });

  test('TAP-011 - Verify Sorted List dropdown options are accessible', async ({
    automationPracticePage,
  }) => {
    const { dataEntryForm } = automationPracticePage;

    await test.step('Verify Sorted List dropdown is visible and enabled', async () => {
      await expect(dataEntryForm.sortedListDropdown).toBeVisible();
      await expect(dataEntryForm.sortedListDropdown).toBeEnabled();
    });

    await test.step('Verify options are sorted alphabetically', async () => {
      const optionTexts = await dataEntryForm.getSortedListOptionLabels();
      expect(optionTexts.length).toBeGreaterThan(0);

      const expectedSorted = [...optionTexts].sort((a, b) => a.localeCompare(b));
      expect(optionTexts).toEqual(expectedSorted);
    });

    await test.step('Select an option from Sorted List and verify selection', async () => {
      await dataEntryForm.selectSortedListOption(FORM_TEST_DATA.sortedListOption.label);
      await expect(dataEntryForm.sortedListDropdown).toHaveValue(
        FORM_TEST_DATA.sortedListOption.value
      );
      await expect(dataEntryForm.selectedOption(dataEntryForm.sortedListDropdown)).toHaveText(
        FORM_TEST_DATA.sortedListOption.label
      );
    });
  });

  test('TAP-012 - Verify form accepts valid text input lengths', async ({
    automationPracticePage,
  }) => {
    const { dataEntryForm } = automationPracticePage;
    const { validContactDetails } = FORM_TEST_DATA;

    await test.step('Enter valid text values into Data Entry Form fields', async () => {
      await dataEntryForm.fillContactDetails(validContactDetails);
    });

    await test.step('Verify all entered values are retained without truncation', async () => {
      await expect(dataEntryForm.nameInput).toHaveValue(validContactDetails.name);
      await expect(dataEntryForm.emailInput).toHaveValue(validContactDetails.email);
      await expect(dataEntryForm.phoneInput).toHaveValue(validContactDetails.phone);
      await expect(dataEntryForm.addressInput).toHaveValue(validContactDetails.address);
    });
  });
});
