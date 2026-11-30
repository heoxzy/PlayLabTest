import { test, expect } from '../../src/fixtures/test.fixture';
import { createValidRegistration, nonExistingUserQuery } from '../../src/data/test-data';

test('DYN-01 | carrega opções assíncronas e permite selecionar uma categoria', async ({ playLab, page }) => {
  await playLab.open();
  await playLab.openDelayedDropdown();

  const loadButton = page.getByRole('button', { name: 'Load Options', exact: true });
  const category = page.getByLabel('Select Category');
  await expect(category).toBeVisible();
  await loadButton.click();

  await expect(category).toBeEnabled();
  await expect.poll(async () => category.locator('option').count()).toBeGreaterThan(1);

  const firstOption = category.locator('option').filter({ hasText: /.+/ }).nth(1);
  await expect(firstOption).toBeAttached();
  const optionLabel = (await firstOption.textContent())?.trim();
  expect(optionLabel).toBeTruthy();

  await category.selectOption({ label: optionLabel! });
  await expect(category.locator('option:checked')).toHaveText(optionLabel!);
});

test.describe('Dinâmico — gerenciamento de usuários', () => {
  test.beforeEach(async ({ playLab }) => {
    await playLab.open();
    await playLab.openUsers();
  });

  test('USR-01 | aguarda a tabela ficar observável com cabeçalhos', async ({ playLab }) => {
    await expect(playLab.userTable).toBeVisible();
    for (const header of ['ID', 'Name', 'Email', 'Role', 'Status', 'Actions']) {
      await expect(playLab.userTable.getByRole('columnheader', { name: new RegExp(header, 'i') })).toBeVisible();
    }

    const rows = playLab.userRows();
    await expect.poll(async () => rows.count()).toBeGreaterThanOrEqual(0);
    if (await rows.count() === 0) {
      await expect(playLab.emptyEntriesSummary()).toBeVisible();
    } else {
      await expect(rows.first()).toBeVisible();
    }
  });

  test('USR-03 | filtro atualiza as linhas após localizar usuário existente', async ({ playLab }, testInfo) => {
    const rows = playLab.userRows();
    const initialCount = await rows.count();
    test.skip(initialCount === 0, 'A tabela não possui usuários seed na instância atual; cenário requer ao menos um registro existente.');

    const name = await playLab.firstVisibleUserName();
    await playLab.searchUser(name);
    await expect.poll(async () => rows.count()).toBe(1);
    await expect(rows.first()).toContainText(name);
    await testInfo.attach('usuario-pesquisado.txt', { body: name, contentType: 'text/plain' });
  });

  test('USR-04 | filtro inexistente chega a zero linhas sem espera fixa', async ({ playLab }) => {
    await playLab.searchUser(nonExistingUserQuery);
    await expect.poll(async () => playLab.userRows().count()).toBe(0);
    await expect(playLab.emptyEntriesSummary()).toBeVisible();
  });

  test('USR-05 | ordenação altera estado observável da coluna Name', async ({ playLab }) => {
    const namesBefore = await playLab.toggleNameSort();
    test.skip(namesBefore.length < 2, 'Ordenação precisa de ao menos dois registros visíveis.');
    await expect(playLab.nameSortHeader()).toBeVisible();
    await expect.poll(async () => playLab.visibleUserNames()).not.toEqual(namesBefore);
  });
});

test.describe('Dinâmico — formulário de registro', () => {
  test('FRM-01 | aguarda o feedback de sucesso após envio válido', async ({ playLab, page }) => {
    await playLab.open();
    await playLab.openRegistrationForm();
    await playLab.fillRegistration(createValidRegistration());
    await playLab.submitRegistration();

    const success = page.getByTestId('form-success');
    await expect(success).toBeVisible();
    await expect(page.getByText(/Registration successful!| Welcome aboard./i)).toBeVisible();
  });
});
