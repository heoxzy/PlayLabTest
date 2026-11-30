import { test, expect } from '../../src/fixtures/test.fixture';
import { createValidRegistration, nonExistingUserQuery } from '../../src/data/test-data';

test('A11Y-01 | controle de painel expõe nome acessível e estado expandido', async ({ playLab, page }) => {
  await playLab.open();
  const toggle = page.getByRole('button', { name: 'Toggle Panel' });
  await toggle.scrollIntoViewIfNeeded();
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', /true|false/);

  const before = await toggle.getAttribute('aria-expanded');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', before === 'true' ? 'false' : 'true');
});

test.describe('Acessibilidade — gerenciamento de usuários', () => {
  test.beforeEach(async ({ playLab }) => {
    await playLab.open();
    await playLab.openUsers();
  });

  test('USR-01 | tabela expõe cabeçalhos acessíveis', async ({ playLab }) => {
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

  test('USR-03 | campo de busca tem nome acessível e localiza usuário', async ({ playLab }, testInfo) => {
    const rows = playLab.userRows();
    const initialCount = await rows.count();
    test.skip(initialCount === 0, 'A tabela não possui usuários seed na instância atual; cenário requer ao menos um registro existente.');

    await expect(playLab.userSearch).toBeVisible();
    await expect(playLab.userSearch).toHaveAttribute('placeholder', /Search users/i);

    const name = await playLab.firstVisibleUserName();
    await playLab.searchUser(name);
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText(name);
    await testInfo.attach('usuario-pesquisado.txt', { body: name, contentType: 'text/plain' });
  });

  test('USR-04 | busca inexistente comunica zero resultados', async ({ playLab }) => {
    await playLab.searchUser(nonExistingUserQuery);
    await expect(playLab.userRows()).toHaveCount(0);
    await expect(playLab.emptyEntriesSummary()).toBeVisible();
  });

  test('USR-05 | ordenação por Name atualiza aria-sort ou rótulo', async ({ playLab }) => {
    await expect(playLab.nameSortHeader()).toBeVisible();
    const namesBefore = await playLab.toggleNameSort();
    test.skip(namesBefore.length < 2, 'Ordenação precisa de ao menos dois registros visíveis.');
    await expect.poll(async () => playLab.visibleUserNames()).not.toEqual(namesBefore);
  });
});

test.describe('Acessibilidade — formulário de registro', () => {
  test('FRM-01 | campos têm labels e o envio válido é anunciado', async ({ playLab, page }) => {
    await playLab.open();
    await playLab.openRegistrationForm();

    await expect(page.getByTestId('input-fullname')).toBeVisible();
    await expect(page.getByTestId('input-email')).toBeVisible();
    await expect(page.getByRole('checkbox', { name: /Terms & Conditions/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Register', exact: true })).toBeVisible();

    await playLab.fillRegistration(createValidRegistration());
    await playLab.submitRegistration();
    await playLab.expectRegistrationSuccess();
  });
});
