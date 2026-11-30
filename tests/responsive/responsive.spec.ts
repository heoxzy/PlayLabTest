import { test, expect } from '../../src/fixtures/test.fixture';
import { createValidRegistration, nonExistingUserQuery } from '../../src/data/test-data';

const mobileViewport = { width: 390, height: 844 };

test('RSP-02 | conteúdo específico de mobile fica disponível em viewport de 390px', async ({ playLab, page }) => {
  await page.setViewportSize(mobileViewport);
  await playLab.open();

  await expect(page.getByText('Mobile Only', { exact: true })).toBeVisible();
  await expect(page.getByText('Visible at ≤ 480px', { exact: true })).toBeVisible();
  await expect(page.getByText('Desktop Only', { exact: true })).toBeHidden();
  await expect(page.getByText('Always Visible', { exact: true })).toBeVisible();
  await expect(page.getByText('Breakpoint: Mobile', { exact: false })).toBeVisible();

  const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
  const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(documentWidth).toBeLessThanOrEqual(viewportWidth + 1);
});

test.describe('Responsivo — gerenciamento de usuários', () => {
  test.beforeEach(async ({ playLab, page }) => {
    await page.setViewportSize(mobileViewport);
    await playLab.open();
    await playLab.openUsers();
  });

  test('USR-01 | tabela e cabeçalhos permanecem visíveis no mobile', async ({ playLab }) => {
    await expect(playLab.userTable).toBeVisible();
    for (const header of ['ID', 'Name', 'Email', 'Role', 'Status', 'Actions']) {
      await expect(playLab.userTable.getByRole('columnheader', { name: new RegExp(header, 'i') })).toBeVisible();
    }

    const rows = playLab.userRows();
    if (await rows.count() === 0) {
      await expect(playLab.emptyEntriesSummary()).toBeVisible();
    } else {
      await expect(rows.first()).toBeVisible();
    }
  });

  test('USR-03 | localiza um usuário existente em viewport mobile', async ({ playLab }, testInfo) => {
    const rows = playLab.userRows();
    const initialCount = await rows.count();
    test.skip(initialCount === 0, 'A tabela não possui usuários seed na instância atual; cenário requer ao menos um registro existente.');

    const name = await playLab.firstVisibleUserName();
    await playLab.userSearch.scrollIntoViewIfNeeded();
    await playLab.searchUser(name);
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText(name);
    await testInfo.attach('usuario-pesquisado.txt', { body: name, contentType: 'text/plain' });
  });

  test('USR-04 | pesquisa inexistente apresenta zero resultados no mobile', async ({ playLab }) => {
    await playLab.userSearch.scrollIntoViewIfNeeded();
    await playLab.searchUser(nonExistingUserQuery);
    await expect(playLab.userRows()).toHaveCount(0);
    await expect(playLab.emptyEntriesSummary()).toBeVisible();
  });

  test('USR-05 | ordenação por Name permanece acionável no mobile', async ({ playLab }) => {
    await playLab.nameSortHeader().scrollIntoViewIfNeeded();
    const namesBefore = await playLab.toggleNameSort();
    test.skip(namesBefore.length < 2, 'Ordenação precisa de ao menos dois registros visíveis.');
    await expect(playLab.nameSortHeader()).toBeVisible();
    await expect.poll(async () => playLab.visibleUserNames()).not.toEqual(namesBefore);
  });
});

test.describe('Responsivo — formulário de registro', () => {
  test('FRM-01 | envia registro válido em viewport mobile', async ({ playLab, page }) => {
    await page.setViewportSize(mobileViewport);
    await playLab.open();
    await playLab.openRegistrationForm();
    await playLab.fillRegistration(createValidRegistration());
    await playLab.submitRegistration();
    await playLab.expectRegistrationSuccess();
  });
});
