export function createValidRegistration() {
  return {
    fullName: 'Fabio QA Automation',
    email: `qa.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.test`,
    password: 'Playwright#2026'
  };
}

/** @deprecated use createValidRegistration() para e-mail único por teste */
export const validRegistration = createValidRegistration();

export const nonExistingUserQuery = `no-user-${Date.now()}@example.invalid`;
