// Skriver ut alla repliker som spelet kan säga (från allPhrases() i js/platser.js).
// Kör en lokal server i repots rot först: python3 -m http.server 8765
// Sedan: node tools/dump_phrases.js > phrases.json
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('http://localhost:8765/index.html');
  console.log(JSON.stringify(await p.evaluate(() => allPhrases())));
  await b.close();
})();
