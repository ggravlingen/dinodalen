const {test, expect} = require('./spel');

const natt = s => expect(s.page.locator('#app')).toHaveClass(/night/, {timeout: 20_000});
const intenatt = s => expect(s.page.locator('#app')).not.toHaveClass(/night/);
const sparat = s => s.page.evaluate(() => JSON.parse(localStorage['dinodalen.v1']));
const prat = s => s.page.evaluate(() => window.__prat);
const ställ = async (s, min) => { await s.page.click('#startadult'); await s.page.click(`[data-sleep="${min}"]`); await s.page.click('#adultclose') };
const börja = async (s, min) => { await s.öppna('L'); await ställ(s, min); await s.page.click('#go', {force: true}); await s.tyst() };
const håll = async (s, ms) => {
  const r = await s.page.locator('#adultbtn').boundingBox();
  await s.page.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
  await s.page.mouse.down(); await s.vänta(ms); await s.page.mouse.up();
};
const räkna = async (s, rätt) => {
  const [a, b] = (await s.page.$eval('#quizq', e => e.dataset.q)).match(/\d+/g).map(Number);
  for (const c of String(rätt ? a * b : a * b - 1)) await s.page.click(`[data-k="${c}"]`);
};

test('vuxenmenyn: tider, räknetal, nedräkning och av', async ({spel}) => {
  const p = spel.page, quiz = p.locator('#quiz'), meny = p.locator('#adult');
  await spel.öppna('L');
  for (const min of [5, 10, 15, 20, 30]) {
    await p.click('#startadult');
    if (min > 5) await räkna(spel, true); // menyn är skyddad medan timern går
    await p.click(`[data-sleep="${min}"]`);
    expect(Math.abs(await p.evaluate(() => S.sleepAt - Date.now()) - min * 6e4)).toBeLessThan(3000);
    await expect(p.locator(`[data-sleep="${min}"]`)).toHaveClass(/sel/);
    await p.click('#adultclose');
  }
  await p.click('#startadult');
  await expect(quiz).toBeVisible();
  await räkna(spel, false);
  await expect(quiz).toBeVisible(); await expect(meny).toBeHidden();
  await räkna(spel, true);
  await expect(meny).toBeVisible();
  expect(await p.$eval('#adult .card', e => e.scrollHeight <= e.clientHeight), 'menyn får plats utan att scrolla').toBe(true);
  await spel.spola(12);
  await expect(p.locator('#sleepinfo')).toContainText('18 min');
  await p.click('[data-sleep="0"]'); await p.click('#adultclose');
  await spel.spola(60); await spel.vänta(1500);
  await intenatt(spel);
  await p.click('#startadult');
  await expect(meny).toBeVisible();
});

test('somnar på startskärmen', async ({spel}) => {
  await spel.öppna('L'); await ställ(spel, 5); await spel.spola(6);
  await natt(spel);
});

test('förvarnar en gång och somnar på kartan', async ({spel}) => {
  await börja(spel, 10);
  await spel.spola(7.5); await spel.vänta(1500);
  expect((await sparat(spel)).warned).toBe(false);
  const n = await prat(spel);
  await spel.spola(.5);
  await expect.poll(() => prat(spel)).toBe(n + 1);
  await expect.poll(async () => (await sparat(spel)).warned).toBe(true);
  await spel.vänta(8000);
  expect(await prat(spel)).toBe(n + 1);
  await spel.spola(2);
  await natt(spel);
});

test('uppgiften och belöningen får bli klara först', async ({spel}) => {
  await börja(spel, 5);
  await spel.plats('nest');
  await spel.spola(5.1); await spel.vänta(1500);
  await intenatt(spel);
  const n = await spel.page.locator('[data-t=egg]').count();
  for (let i = 0; i < n; i++) { await spel.tryck('[data-t=egg]', i); await spel.vänta(150) }
  await spel.svara(n);
  await spel.belöning();
  await spel.vänta(1500);
  await intenatt(spel);
  await natt(spel);
});

test('somnar ändå efter två extra minuter', async ({spel}) => {
  await börja(spel, 5);
  await spel.plats('forest');
  await spel.spola(6.5); await spel.vänta(2000);
  await intenatt(spel);
  await spel.spola(.6);
  await natt(spel);
});

test('hemknappen och spela igen leder till natten', async ({spel}) => {
  await börja(spel, 5);
  await spel.plats('volcano');
  await spel.spola(5.2); await spel.vänta(1200);
  await intenatt(spel);
  await spel.page.click('#home');
  await natt(spel);
  await spel.page.evaluate(() => { wakeUp(); setSleep(5) });
  await intenatt(spel);
  await spel.page.evaluate(() => { go('forest'); celebrate(T.forestDone(3), 'forest') });
  await spel.belöning();
  await spel.spola(5.1);
  await spel.page.click('#re', {force: true});
  await natt(spel);
});

test('somnar när appen öppnas igen efteråt', async ({spel}) => {
  await börja(spel, 5);
  await spel.spola(6);
  await spel.page.reload();
  await natt(spel);
  await expect(spel.page.locator('#start')).toBeHidden();
});

test('låset håller, och bara rätt svar väcker', {tag: '@ute'}, async ({spel}) => {
  const p = spel.page, quiz = p.locator('#quiz');
  await börja(spel, 5);
  await spel.spola(6);
  await natt(spel);
  expect((await sparat(spel)).locked).toBe(true);
  await p.reload();
  await natt(spel);
  await expect(p.locator('#home')).toBeHidden();
  await expect(p.locator('#robo')).toBeHidden();
  await spel.tyst();
  const n = await prat(spel);
  await p.locator('#svg').click({position: {x: 150, y: 200}, force: true});
  await spel.tyst();
  expect(await prat(spel)).toBe(n + 1); // "Schh! Alla sover."
  await spel.pilar(); await spel.svep('UUDDLRLR');
  expect(await spel.retro()).toBe(false);
  await håll(spel, 900);
  await expect(quiz).toBeHidden();
  await håll(spel, 3300);
  await expect(quiz).toBeVisible();
  for (let i = 0; i < 3; i++) await räkna(spel, false);
  await expect(quiz).toBeHidden();
  await natt(spel);
  await håll(spel, 3300);
  await p.click('#quizclose');
  await natt(spel);
  await håll(spel, 3300);
  await p.click('[data-k="5"]'); await p.click('[data-k="x"]');
  await räkna(spel, true);
  await intenatt(spel);
  await expect.poll(() => spel.scen()).toBe('map');
  expect(await sparat(spel)).toMatchObject({locked: false, sleepAt: 0});
  await expect(p.locator('#robo')).toBeVisible();
  await spel.tyst();
  await spel.plats('nest');
  await spel.spola(60); await spel.vänta(1500);
  await intenatt(spel);
});
