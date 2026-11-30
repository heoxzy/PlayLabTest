import { test, expect } from '../../src/fixtures/test.fixture';
import { createValidRegistration } from '../../src/data/test-data';

test('FRM-01 | envia formulário de registro com dados válidos', async ({ playLab, page }) => {
  await playLab.open();
  await playLab.openRegistrationForm();

  const data = createValidRegistration();
  await playLab.fillRegistration(data);
  await playLab.submitRegistration();

  await playLab.expectRegistrationSuccess();
  await expect(page.getByText(/Registration successful!| Welcome aboard./i)).toBeVisible();
});
