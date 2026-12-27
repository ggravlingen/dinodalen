// Uppdatering till en ny version. En egen liten server härmar GitHub Pages, som sparar ./ och
// index.html var för sig och därför kan ge olika versioner av dem strax efter en publicering.
const fs = require('fs'), http = require('http'), path = require('path');
const {test: bas, expect} = require('./spel');

const SAJT = path.join(__dirname, '..', '_site');
const TYP = {'.json': 'application/json', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json'};
const test = bas.extend({
  sajt: async ({}, use) => {
    const sida = fs.readFileSync(path.join(SAJT, 'index.html'), 'utf8');
    const läge = {rot: '2026.1.1', index: '2026.1.1', sidor: 0, nere: false, tappa: 0};
    const server = http.createServer((req, res) => {
      const p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/' || p === '/index.html') {
        if (läge.nere || (req.url.includes('?v=') && läge.tappa-- > 0)) return req.socket.destroy();
        if (!req.url.includes('?v=')) läge.sidor++;
        res.setHeader('content-type', 'text/html; charset=utf-8');
        return res.end(sida.replace(/(id="ver" data-v=")[^"]*/, '$1' + (p === '/' ? läge.rot : läge.index)));
      }
      const f = path.join(SAJT, path.normalize(p));
      if (!f.startsWith(SAJT) || !fs.existsSync(f)) { res.statusCode = 404; return res.end() }
      res.setHeader('content-type', TYP[path.extname(f)] || 'application/octet-stream');
      fs.createReadStream(f).pipe(res);
    });
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    läge.adress = `http://localhost:${server.address().port}/`;
    await use(läge);
    server.closeAllConnections(); server.close();
  },
  baseURL: async ({sajt}, use) => use(sajt.adress),
});
test.skip(!!process.env.ADRESS, 'gäller bara den lokala sidan');

const version = s => s.page.getAttribute('#ver', 'data-v').catch(() => null); // null medan sidan laddas om
const blir = (s, v) => expect.poll(() => version(s)).toBe(v);
const öppnaIgen = s => s.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

test.describe('utan service worker', () => {
  test.use({serviceWorkers: 'block'});

  test('får omladdningen den gamla sidan försöker spelet igen, utan loop', async ({spel, sajt}) => {
    // timern på en minut går på en halv sekund, och klockan spolas lika långt
    await spel.page.addInitScript(() => {
      const st = window.setTimeout;
      window.setTimeout = (f, ms, ...a) => ms > 6e4 && ms < 7e4 ? st(() => { if (window.stopp) return; sessionStorage.spolat = +(sessionStorage.spolat || 0) + ms; f() }, 500) : st(f, ms, ...a);
    });
    sajt.index = '2026.1.2'; // ./ ger fortfarande den gamla
    await spel.öppna();
    await expect.poll(() => sajt.sidor).toBeGreaterThanOrEqual(3);
    expect(await version(spel)).not.toBe('2026.1.2');
    sajt.rot = '2026.1.2';
    await blir(spel, '2026.1.2');
    const n = sajt.sidor;
    await spel.vänta(1500);
    expect(sajt.sidor, 'laddar inte om i onödan').toBe(n);
  });

  test('laddar högst om en gång i minuten', async ({spel, sajt}) => {
    sajt.index = '2026.1.2';
    await spel.öppna();
    await expect.poll(() => sajt.sidor).toBe(2);
    for (let i = 0; i < 4; i++) { await spel.vänta(400); await öppnaIgen(spel) }
    expect(sajt.sidor).toBe(2);
  });

  test('byter när appen öppnas igen på kartan, men inte mitt i en bana', async ({spel, sajt}) => {
    await spel.starta('L');
    await spel.plats('nest');
    sajt.rot = sajt.index = '2026.1.2';
    await öppnaIgen(spel);
    await spel.vänta(1200);
    expect(await version(spel)).toBe('2026.1.1');
    expect(await spel.scen()).toBe('nest');
    await spel.page.click('#home');
    await blir(spel, '2026.1.2');
    await spel.page.click('#go', {force: true});
    await expect.poll(() => spel.scen()).toBe('map');
    await spel.spola(2);
    sajt.rot = sajt.index = '2026.1.3';
    await öppnaIgen(spel);
    await blir(spel, '2026.1.3');
  });

  test('knappen i vuxenmenyn: senaste, ingen kontakt och ny version', async ({spel, sajt}) => {
    const p = spel.page, text = p.locator('#ver');
    await spel.öppna('S', {music: true});
    await p.click('#startadult');
    expect(await p.$eval('#adult .card', e => e.scrollHeight <= e.clientHeight), 'menyn får plats utan att scrolla').toBe(true);
    await p.click('#getver');
    await expect(text).toHaveText('Du har den senaste versionen, 2026.1.1.');
    sajt.nere = true;
    await p.click('#getver');
    await expect(text).toContainText('Det gick inte att nå servern');
    // nätet är tillbaka, men det första anropet tappas: spelet provar en gång till
    sajt.nere = false; sajt.tappa = 1; sajt.rot = sajt.index = '2026.1.2';
    await p.click('#getver');
    await blir(spel, '2026.1.2');
    expect(await p.evaluate(() => [S.mode, S.music])).toEqual(['S', true]);
  });
});

test.describe('med service worker', () => {
  test.use({serviceWorkers: 'allow'});
  test('omladdningen ger samma version som kollen såg, även när ./ är gammal', async ({spel, sajt}) => {
    const p = spel.page;
    await spel.öppna();
    await p.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout: 90_000});
    sajt.index = '2026.1.2';
    await p.click('#startadult'); await p.click('#getver');
    await blir(spel, '2026.1.2');
    // utan kontakt med servern startar spelet ändå, och kollen säger inte att allt är nytt
    sajt.nere = true;
    await p.click('#startadult'); await p.click('#getver');
    await expect(p.locator('#ver')).toContainText('Det gick inte att nå servern');
  });
});
