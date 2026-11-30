import { test, expect } from '../../src/fixtures/test.fixture';
import { nonExistingUserQuery } from '../../src/data/test-data';

test.describe('Gerenciamento de usuários', () => {
  test.beforeEach(async ({ playLab }) => {
    await playLab.open();
    await playLab.openUsers();
  });

  test('USR-01 | apresenta tabela e cabeçalhos esperados', async ({ playLab }) => {
    await expect(playLab.userTable).toBeVisible();
    for (const header of ['ID', 'Name', 'Email', 'Role', 'Status', 'Actions']) {
      await expect(playLab.userTable.getByRole('columnheader', { name: new RegExp(header, 'i') })).toBeVisible();
    }
    // A aplicação pode iniciar com conjunto vazio; nesse caso, o estado vazio também deve ser explícito.
    const rows = playLab.userRows();
    if (await rows.count() === 0) {
      await expect(playLab.emptyEntriesSummary()).toBeVisible();
    } else {
      await expect(rows.first()).toBeVisible();
    }
  });

  test('USR-03 | localiza um usuário existente pelo nome', async ({ playLab }, testInfo) => {
    const rows = playLab.userRows();
    const initialCount = await rows.count();
    test.skip(initialCount === 0, 'A tabela não possui usuários seed na instância atual; cenário requer ao menos um registro existente.');

    const name = await playLab.firstVisibleUserName();
    await playLab.searchUser(name);
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText(name);
    await testInfo.attach('usuario-pesquisado.txt', { body: name, contentType: 'text/plain' });
  });

  test('USR-04 | pesquisa inexistente apresenta zero resultados', async ({ playLab }) => {
    await playLab.searchUser(nonExistingUserQuery);
    await expect(playLab.userRows()).toHaveCount(0);
    await expect(playLab.emptyEntriesSummary()).toBeVisible();
  });

  test('USR-05 | permite acionar ordenação pela coluna Name', async ({ playLab }) => {
    const namesBefore = await playLab.toggleNameSort();
    test.skip(namesBefore.length < 2, 'Ordenação precisa de ao menos dois registros visíveis.');
    await expect(playLab.nameSortHeader()).toBeVisible();
    await expect.poll(async () => playLab.visibleUserNames()).not.toEqual(namesBefore);
  });

  test('USR-06 | navegar entre as páginas da tabela', async ({ page, playLab }) => {
    await expect(playLab.entriesSummary()).toContainText('Showing 1-5 of 15 entries');

    await page.getByRole('button', { name: '2', exact: true }).click();

    await expect(playLab.entriesSummary()).toContainText('Showing 6-10 of 15 entries');
    await expect(playLab.userRows()).toHaveCount(5);
    await expect(playLab.userRows().first()).toContainText('Fiona Apple');
  });

  test('USR-07 | valida a situação apresentada para um usuário', async ({ playLab }) => {
    test.skip((await playLab.userRows().count()) === 0, 'Não há usuário disponível para validar sua situação.');

    const aliceRow = playLab.userRows().filter({ hasText: 'Alice Johnson' });
    await expect(aliceRow).toBeVisible();
    await expect(aliceRow.locator('td').nth(5)).toContainText(/active|inactive|pending/i);
  });

  test('USR-08 | executa e valida uma ação disponível na tabela', async ({ playLab, page }) => {
    test.skip((await playLab.userRows().count()) === 0, 'Não há usuário disponível para executar uma ação.');

    await playLab.userTable.getByTestId('edit-1').click();

    const editDialog = page.getByRole('dialog');
    await expect(editDialog).toBeVisible();
    await expect(editDialog.getByText('Edit User', { exact: true })).toBeVisible();
    const nameInput = editDialog.getByRole('textbox').nth(0);
    await nameInput.fill('Alice QA');
    await editDialog.getByRole('button', { name: 'Confirm', exact: true }).click();

    const updatedRow = playLab.userRows().filter({ hasText: 'Alice QA' });
    await expect(updatedRow).toBeVisible();
    await expect(updatedRow).toContainText('alice@example.com');
  });
});
