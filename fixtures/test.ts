import { test as base, expect } from '@playwright/test';
import { AutomationPracticePage } from '../pages/automation-practice/AutomationPracticePage';

type Fixtures = {
  automationPracticePage: AutomationPracticePage;
};

export const test = base.extend<Fixtures>({
  automationPracticePage: async ({ page }, use) => {
    const automationPracticePage = new AutomationPracticePage(page);
    await use(automationPracticePage);
  },
});

export { expect };
