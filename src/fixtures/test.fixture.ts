import { test as base } from '@playwright/test';
import { PlayLabPage } from '../pages/playlab.page';

type Fixtures = { playLab: PlayLabPage };

export const test = base.extend<Fixtures>({
  playLab: async ({ context, page }, use) => {
    const baseURL = process.env.BASE_URL ?? 'https://playwrightlab.github.io/';
    const { hostname } = new URL(baseURL);

    await context.addCookies([{
      name: 'playlab-consent',
      value: encodeURIComponent(JSON.stringify({ necessary: true, analytics: true, updated: new Date().toISOString() })),
      domain: hostname,
      path: '/',
      expires: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30,
      httpOnly: false,
      secure: baseURL.startsWith('https://'),
      sameSite: 'Lax'
    }]);

    const playLab = new PlayLabPage(page);
    await use(playLab);
  }
});

export { expect } from '@playwright/test';
