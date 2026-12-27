// Varje bana spelas till belöningen i båda svårighetsgraderna.
const {test, expect} = require('./spel');

const LÖS = {
  async nest(s) {
    const n = await s.page.locator('[data-t=egg]').count();
    for (let i = 0; i < n; i++) { await s.tryck('[data-t=egg]', i); await s.vänta(100) }
    await s.svara(n, {felFörst: true});
  },
  async forest(s) {
    await expect(async () => { await s.tryck('[data-t=leaf]'); expect(await s.page.locator('#re').count()).toBe(1) }).toPass({intervals: [150]});
  },
  async volcano(s) {
    await s.tryck('[data-t=volcano]');
    await expect(s.page.locator('.ch')).toHaveCount(3);
    await s.svara(await s.page.locator('[data-t=rock]').count(), {felFörst: true});
  },
  async lake(s) {
    await expect(async () => { await s.tryck('[data-t=baby]'); expect(await s.page.locator('#re').count()).toBe(1) }).toPass({intervals: [250]});
  },
  async apple(s) {
    const {plus, a, b} = await s.page.evaluate(() => scenes.apple);
    for (let i = 0; i < b + 3; i++) { await s.tryck(plus ? '[data-t=tree]' : '#apples [data-t=apple]'); await s.vänta(200) }
    const svar = plus ? a + b : a - b;
    await expect(s.page.locator('.ch')).toHaveCount(3);
    await expect(s.page.locator('#apples [data-t=apple]')).toHaveCount(svar);
    await s.svara(svar, {felFörst: true});
  },
  async share(s) {
    const {d, n, per} = await s.page.evaluate(() => scenes.share);
    // tryck tills dinon har så många blad: medan Bippo räknar klart ska tryck ignoreras
    const tills = (sel, k, dino, antal) => expect(async () => {
      if (await s.page.evaluate(j => scenes.share.has[j], dino) !== antal) await s.tryck(sel, k);
      expect(await s.page.evaluate(j => scenes.share.has[j], dino)).toBe(antal);
    }).toPass({intervals: [150], timeout: 40_000});
    // först alla blad till samma dino, sedan delas de rättvist
    for (let i = 1; i <= n; i++) await tills('[data-t=pal]', 0, 0, i);
    await s.page.waitForFunction(() => !busy);
    await expect(s.page.locator('.ch')).toHaveCount(0);
    for (let i = n - 1; i >= per; i--) await tills('[data-t=back]', 0, 0, i);
    for (let j = 1; j < d; j++) for (let i = 1; i <= per; i++) await tills('[data-t=pal]', j, j, i);
    await s.svara(per, {felFörst: true});
  },
  async fossils(s) {
    for (let i = 0; i < 6; i++) { await s.tryck('[data-t=m10]'); await s.vänta(200) }
    await expect(async () => { await s.tryck('[data-t=m1]'); expect(await s.page.locator('#re').count()).toBe(1) }).toPass({intervals: [250]});
  },
  async cave(s) {
    await s.tryck('[data-t=sleepy]');
    const n = await s.page.locator('[data-t=ff]').count();
    for (let i = 0; i < n; i++) { await s.tryck('[data-t=ff]', i); await s.vänta(150) }
  },
  async build(s) {
    const p = s.page, n = await p.evaluate(() => scenes.build.n);
    const mitt = sel => p.$eval(sel, e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] });
    for (let k = 0; k < n; k++) {
      const färg = await p.evaluate(() => { const b = scenes.build; return b.p[b.k % b.p.length] });
      const från = await mitt(`[data-t=brick][data-i="${färg}"] .in`), till = await mitt('#ghosts .gh.nx');
      await p.mouse.move(...från); await p.mouse.down(); await p.mouse.move(...till, {steps: 6}); await p.mouse.up();
      await expect.poll(() => p.evaluate(() => scenes.build.k)).toBe(k + 1);
      await s.vänta(250);
    }
  },
  async train(s) {
    const w = await s.page.evaluate(() => scenes.train.w);
    for (const c of w) { await s.tryck(`[data-t=ltr][data-c="${c}"]:not([data-done])`); await s.vänta(150) }
    await s.svara(w.length, {felFörst: true});
  },
};

// det som händer när banan är klar
const BELÖNING = {
  nest: '.win .kid', forest: '.zdance', volcano: '.sdog', lake: '.win .sea', apple: '.win .ap', share: '.win .berry',
  fossils: '.win .happy .skel', cave: '.win .disko', build: '.smk', train: '.go',
};

for (const [mode, namn] of [['L', 'Lillen'], ['S', 'Stora']])
  for (const id of Object.keys(LÖS))
    test(`${id} går att klara, ${namn}`, id === 'nest' && mode === 'L' ? {tag: '@ute'} : {}, async ({spel}) => {
      await spel.starta(mode);
      await spel.plats(id);
      await spel.vänta(300);
      await LÖS[id](spel);
      await spel.belöning();
      expect(await spel.page.evaluate(() => S.last)).toBe(id);
      // spela igen: en stor knapp i rutan bredvid Bippo, inte i ett hörn
      const m = await spel.page.evaluate(() => {
        const r = s => document.querySelector(s).getBoundingClientRect(), k = r('#re'), p = r('#panel'), b = r('#robo');
        return {höjd: k.height, bredd: k.width, iRutan: k.top >= p.top && k.bottom <= p.bottom && k.right <= innerWidth && k.left >= b.right};
      });
      expect(m.höjd).toBeGreaterThan(90); expect(m.bredd).toBeGreaterThan(180); expect(m.iRutan).toBe(true);
      // banans egen belöning ska synas på skärmen, och vara borta när man går vidare
      await expect.poll(() => spel.page.evaluate(sel => {
        const st = document.querySelector('#stage').getBoundingClientRect();
        return [...document.querySelectorAll(sel)].some(e => {
          const b = e.getBoundingClientRect(), x = Math.min(b.right, st.right) - Math.max(b.left, st.left), y = Math.min(b.bottom, st.bottom) - Math.max(b.top, st.top);
          return x > 12 && y > 12 && !e.closest('[opacity="0"]');
        });
      }, BELÖNING[id]), {timeout: 15_000}).toBe(true);
      await spel.tyst();
      await spel.page.click('#home');
      await expect.poll(() => spel.scen()).toBe('map');
      expect(await spel.page.locator(BELÖNING[id]).count()).toBe(0);
    });

test('alla platser på kartan testas', async ({spel}) => {
  await spel.öppna();
  expect((await spel.page.evaluate(() => PLACES.map(p => p.id))).sort()).toEqual(Object.keys(LÖS).sort());
});
