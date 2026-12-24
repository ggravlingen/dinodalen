const {test, expect} = require('./spel');

const ord = (s, w) => s.page.evaluate(w => { trainBag[S.mode] = [WORDS[S.mode].find(o => o.w === w)]; go('train') }, w);
const bokstav = (s, c, k = 0) => s.tryck(`[data-t=ltr][data-c="${c}"]:not([data-done])`, k);
const stavat = s => s.page.$$eval('.wag .ltr:not(.no):not(.dim)', e => e.map(x => x.textContent).join(''));

for (const mode of ['L', 'S'])
  test(`alla ord får plats och går att stava, ${mode}`, async ({spel}) => {
    await spel.starta(mode);
    const p = spel.page, W = p.viewportSize().width;
    for (const w of await p.evaluate(m => WORDS[m].map(o => o.w), mode)) {
      expect(mode === 'L' ? w.length >= 3 && w.length <= 4 : w.length >= 5 && w.length <= 8, w).toBe(true);
      await ord(spel, w);
      await spel.vänta(1300); // tåget rullar in
      const golv = await p.$eval('#panel', e => e.getBoundingClientRect().y);
      for (const r of await p.$$eval('[data-t=ltr] .in', e => e.map(x => x.getBoundingClientRect().toJSON()))) {
        expect(r.width, w).toBeGreaterThanOrEqual(44);
        expect(r.left, w).toBeGreaterThanOrEqual(0); expect(r.right, w).toBeLessThanOrEqual(W); expect(r.bottom, w).toBeLessThanOrEqual(golv);
      }
      const vagn = await p.$$eval('.wag rect', e => e.map(x => x.getBoundingClientRect().right));
      expect(Math.max(...vagn), w).toBeLessThanOrEqual(W + 1);
      for (const c of w) { await bokstav(spel, c); await spel.vänta(120) }
      await expect.poll(() => stavat(spel)).toBe(w);
    }
  });

test('fel bokstav, dubbla bokstäver och nytt ord', {tag: '@ute'}, async ({spel}) => {
  await spel.starta('S');
  await ord(spel, 'ÄPPLE');
  await spel.vänta(300);
  await bokstav(spel, 'L');
  await expect(spel.page.locator('[data-c="Ä"] .in')).toHaveClass(/hint/);
  expect(await stavat(spel)).toBe('');
  // tre snabba tryck på samma bokstav räknas som ett
  await spel.page.evaluate(() => { const e = document.querySelector('[data-c="Ä"]'); for (let i = 0; i < 3; i++) e.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true})) });
  await bokstav(spel, 'P', 1); await bokstav(spel, 'P'); await bokstav(spel, 'L'); await bokstav(spel, 'E');
  await expect.poll(() => stavat(spel)).toBe('ÄPPLE');
  await spel.svara(5, {felFörst: true});
  await spel.belöning();
  await spel.page.click('#re', {force: true});
  await expect.poll(() => spel.page.evaluate(() => scenes.train.k)).toBe(0);
  expect(await spel.page.evaluate(() => scenes.train.w)).not.toBe('ÄPPLE');
});

test('alla ord kommer innan något upprepas', async ({spel}) => {
  await spel.öppna();
  for (const m of ['L', 'S']) {
    const a = await spel.page.evaluate(m => { trainBag[m] = []; return Array.from({length: WORDS[m].length * 10}, () => nextWord(m).w) }, m);
    const n = await spel.page.evaluate(m => WORDS[m].length, m);
    for (let i = 0; i < a.length; i += n) expect(new Set(a.slice(i, i + n)).size).toBe(n);
    expect(a.some((w, i) => i && w === a[i - 1])).toBe(false);
  }
});
