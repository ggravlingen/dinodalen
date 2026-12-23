const fs = require('fs'), path = require('path');
const {test, expect} = require('./spel');

test('varje replik har en ljudfil, och inga filer är över', async ({spel}) => {
  await spel.öppna();
  const rot = path.join(__dirname, '..', 'voice'), man = JSON.parse(fs.readFileSync(path.join(rot, 'manifest.json'), 'utf8'));
  const repliker = await spel.page.evaluate(() => allPhrases());
  expect(repliker.filter(t => !man[t]), 'saknas i voice/manifest.json: spela in dem enligt README').toEqual([]);
  expect(Object.values(man).filter(f => !fs.existsSync(path.join(rot, f))), 'filer som saknas').toEqual([]);
  const använda = new Set(Object.values(man));
  expect(fs.readdirSync(rot).filter(f => f.endsWith('.mp3') && !använda.has(f)), 'filer som inte används längre').toEqual([]);
});

test('den uppdelade versionen startar utan bygge', async ({page}) => {
  test.skip(!!process.env.ADRESS, 'gäller bara lokalt');
  // index.html och js/ direkt från repot, som med python3 -m http.server
  const rot = path.join(__dirname, '..'), fel = [];
  page.on('pageerror', e => fel.push(e.message));
  await page.route('http://uppdelad.test/**', r => {
    const f = path.join(rot, decodeURIComponent(new URL(r.request().url()).pathname));
    return r.fulfill({path: f.endsWith(path.sep) ? path.join(f, 'index.html') : f});
  });
  await page.goto('http://uppdelad.test/');
  await page.click('#go', {force: true});
  await expect(page.locator('[data-t=place]')).toHaveCount(await page.evaluate(() => PLACES.length));
  expect(fel).toEqual([]);
});

test('versionsnumret är satt', {tag: '@ute'}, async ({spel}) => {
  await spel.öppna();
  const v = await spel.page.getAttribute('#ver', 'data-v');
  expect(v).toMatch(/^\d{4}\.\d{1,2}\.\d+$/);
  if (process.env.VERSION) expect(v).toBe(process.env.VERSION);
});

test('kartan går att scrolla och alla platser öppnas', {tag: '@ute'}, async ({spel}) => {
  await spel.starta('L');
  const ut = await spel.page.evaluate(() => {
    const st = document.querySelector('#stage');
    const ring = i => document.querySelectorAll('[data-t=place]')[i].querySelector('circle').getBoundingClientRect(), n = PLACES.length;
    st.scrollTop = 0; const topp = ring(n - 1).top - st.getBoundingClientRect().top;
    st.scrollTop = 1e5; const botten = st.getBoundingClientRect().bottom - ring(0).bottom;
    return {topp, botten};
  });
  // ringen pulserar några pixlar utanför kanten
  expect(ut.topp).toBeGreaterThan(-6); expect(ut.botten).toBeGreaterThan(-6);
  for (const id of await spel.page.evaluate(() => PLACES.map(p => p.id))) {
    await spel.plats(id);
    await spel.page.click('#home');
    await expect.poll(() => spel.scen()).toBe('map');
  }
});

test('konamikoden: svep och piltangenter på startskärm och karta, inte i en bana', async ({spel}) => {
  await spel.öppna();
  await spel.svep('UUDDLRRR'); expect(await spel.retro()).toBe(false);
  await spel.svep('UUDDLRLR'); expect(await spel.retro()).toBe(true);
  await spel.page.reload(); expect(await spel.retro()).toBe(false);
  await spel.page.click('#go', {force: true});
  await expect.poll(() => spel.scen()).toBe('map');
  await spel.plats('nest');
  await spel.pilar(); await spel.svep('UUDDLRLR'); expect(await spel.retro()).toBe(false);
  await spel.page.click('#home');
  await expect.poll(() => spel.scen()).toBe('map');
  await spel.pilar(); expect(await spel.retro()).toBe(true);
});

test('musiken: av från början, sänks när Bippo pratar, tystnar när sidan göms', async ({spel}) => {
  await spel.page.addInitScript(() => {
    let gömd = false;
    Object.defineProperty(document, 'hidden', {get: () => gömd});
    window.göm = v => { gömd = v; document.dispatchEvent(new Event('visibilitychange')) };
  });
  await spel.starta('L');
  const spelar = () => spel.page.evaluate(() => !!mus), volym = () => spel.page.evaluate(() => mus && mus.out.gain.value);
  const slå = v => spel.page.evaluate(v => document.querySelector(`[data-music="${v}"]`).click(), v);
  await spel.vänta(1000);
  expect(await spelar()).toBe(false);
  await spel.tyst();
  for (const v of [1, 0, 1, 1, 0, 1]) await slå(v);
  await expect.poll(volym).toBeGreaterThan(.7);
  await spel.page.evaluate(() => say(T.welcome));
  await expect.poll(volym).toBeLessThan(.4);
  await spel.tyst();
  await expect.poll(volym).toBeGreaterThan(.7);
  await spel.page.evaluate(() => göm(true)); await expect.poll(spelar).toBe(false);
  await spel.page.evaluate(() => göm(false)); await expect.poll(spelar).toBe(true);
  await slå(0); await expect.poll(spelar).toBe(false);
  expect(await spel.page.evaluate(() => JSON.parse(localStorage['dinodalen.v1']).music)).toBe(false);
});

test.describe('offline', () => {
  test.use({serviceWorkers: 'allow'});
  test.skip(({browserName}) => browserName === 'webkit' && process.platform !== 'darwin', 'WebKit i Playwright kan inte ladda om en sida offline');
  test('fungerar utan internet', {tag: '@ute'}, async ({spel, context}) => {
    const p = spel.page;
    await spel.öppna();
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.waitForFunction(async () => {
      const man = await (await fetch('voice/manifest.json')).json(), k = await caches.keys();
      return k.length && (await (await caches.open(k[0])).keys()).length >= new Set(Object.values(man)).size;
    }, null, {timeout: 90_000});
    await context.setOffline(true);
    await p.reload();
    await p.click('#go', {force: true});
    await expect.poll(() => spel.page.evaluate(() => window.__prat)).toBeGreaterThan(0);
    await spel.plats('nest');
    const n = await p.locator('[data-t=egg]').count();
    for (let i = 0; i < n; i++) { await spel.tryck('[data-t=egg]', i); await spel.vänta(100) }
    await spel.svara(n);
    await spel.belöning();
  });
});
