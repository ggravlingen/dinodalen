// Gemensamt för alla tester. `spel` öppnar sidan och kontrollerar efteråt att inget
// JavaScript-fel har inträffat och att ingen replik saknar ljudfil.
// Spelets globala namn (S, cur, scenes, PLACES …) går att använda inne i page.evaluate().
const {test: base, expect} = require('@playwright/test');

class Spel {
  constructor(page) {
    this.page = page;
    this.fel = [];
    page.on('pageerror', e => this.fel.push(e.message));
    page.on('response', r => r.status() >= 400 && this.fel.push(`${r.status()} ${r.url()}`));
  }
  /** Öppnar startskärmen. mode: 'L' (Lillen) eller 'S' (Stora). */
  async öppna(mode = 'L', sparat = {}) {
    await this.page.addInitScript(s => {
      localStorage['dinodalen.v1'] ??= JSON.stringify(s);
      // klockan går att spola fram med spola(), och tiden finns kvar efter en omladdning
      const now = Date.now;
      Date.now = () => now.call(Date) + +(sessionStorage.spolat || 0);
      // räknar hur många repliker Bippo har börjat säga
      window.__prat = 0;
      document.addEventListener('DOMContentLoaded', () => {
        const r = document.querySelector('#robo');
        let var_ = false;
        new MutationObserver(() => {
          const t = r.classList.contains('talk');
          if (t && !var_) window.__prat++;
          var_ = t;
        }).observe(r, {attributes: true});
      });
    }, {mode, sound: true, seen: true, ...sparat});
    await this.page.goto('./');
  }
  async starta(mode, sparat) {
    await this.öppna(mode, sparat);
    await this.page.click('#go', {force: true});
    await expect.poll(() => this.scen()).toBe('map');
  }
  scen() { return this.page.evaluate(() => cur) }
  spola(min) { return this.page.evaluate(m => { sessionStorage.spolat = +(sessionStorage.spolat || 0) + m * 6e4 }, min) }
  vänta(ms) { return this.page.waitForTimeout(ms) }
  /** Väntar tills Bippo har varit tyst en stund. */
  async tyst() {
    await this.vänta(300);
    await this.page.waitForFunction(() => !document.querySelector('#robo.talk'), null, {timeout: 40_000});
  }
  /** Går till en plats genom att trycka på den på kartan. */
  async plats(id) {
    await this.page.evaluate(id => {
      const i = PLACES.findIndex(p => p.id === id);
      document.querySelectorAll('[data-t=place]')[i].dispatchEvent(new MouseEvent('click', {bubbles: true}));
    }, id);
    await expect.poll(() => this.scen()).toBe(id);
  }
  /** Trycker på träff nummer k. Går förbi animationer, som annars gör att tryck väntar i onödan. */
  tryck(sel, k = 0) {
    return this.page.evaluate(([s, k]) => {
      const e = document.querySelectorAll(s)[k];
      if (!e) return false;
      e.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}));
      return true;
    }, [sel, k]);
  }
  /** Svarsknapparna från vänster till höger. */
  siffror() { return this.page.$$eval('.ch', b => b.map(e => ({n: +e.dataset.n, grå: e.disabled && e.classList.contains('no')}))) }
  /** Svarar först fel (Bippo räknar då tillsammans med barnet) och sedan rätt. */
  async svara(rätt, {felFörst = false} = {}) {
    const p = this.page;
    await expect(p.locator('.ch')).toHaveCount(3);
    if (felFörst) {
      const före = await this.siffror();
      const fel = (await p.$$eval('.ch', b => b.map(e => +e.dataset.n))).find(n => n !== rätt);
      await p.click(`.ch[data-n="${fel}"]`, {force: true});
      await expect(p.locator('.ch.no')).toHaveCount(1);
      // efter räkningen ligger siffrorna kvar i samma ordning, och den gissade är grå och avstängd
      await p.waitForFunction(() => !busy, null, {timeout: 60_000});
      expect(await this.siffror()).toEqual(före.map(x => ({...x, grå: x.n === fel})));
    }
    await p.click(`.ch[data-n="${rätt}"]`, {force: true});
  }
  belöning() { return expect(this.page.locator('#re')).toBeVisible({timeout: 40_000}) }
  async svep(koder) {
    // fingersvep som i konami.js: touchstart och touchend
    await this.page.evaluate(koder => {
      const V = {U: [0, -90], D: [0, 90], L: [-90, 0], R: [90, 0]};
      const skicka = (typ, fält, x, y) => {
        const e = new Event(typ, {bubbles: true});
        e[fält] = [{clientX: x, clientY: y}];
        document.querySelector('#svg').dispatchEvent(e);
      };
      for (const k of koder) {
        skicka('touchstart', 'touches', 180, 260);
        skicka('touchend', 'changedTouches', 180 + V[k][0], 260 + V[k][1]);
      }
    }, [...koder]);
  }
  async pilar() {
    for (const k of ['Up', 'Up', 'Down', 'Down', 'Left', 'Right', 'Left', 'Right']) await this.page.keyboard.press('Arrow' + k);
  }
  retro() { return this.page.evaluate(() => document.documentElement.classList.contains('retro')) }
}

const test = base.extend({
  spel: async ({page}, use) => {
    const spel = new Spel(page);
    await use(spel);
    expect(spel.fel, 'fel på sidan').toEqual([]);
    // ett överhoppat test har aldrig öppnat sidan
    if (page.url() !== 'about:blank') expect(await page.evaluate(() => window.__missing), 'repliker utan ljudfil').toEqual([]);
  },
});
module.exports = {test, expect};
