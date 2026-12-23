# Dinodalen

Ett räknespel för barn runt 4–5 år. Hela spelet ligger i `index.html` (HTML, CSS, JavaScript och SVG-grafik utan byggsteg). Roboten Bippo läser upp allt med förinspelade ljudfiler i `voice/`.

## Arbetsflöde

- Pusha aldrig direkt till `main`. Gör varje ändring på en egen branch och öppna en pull request.
- När en PR mergas till `main` publicerar `.github/workflows/deploy.yml` sidan automatiskt på GitHub Pages: https://ggravlingen.github.io/dinodalen/
- Bara `index.html`, `manifest.webmanifest`, `sw.js` och mapparna `voice/` och `icons/` publiceras.
- Spelet går att installera på hemskärmen och fungerar offline. `sw.js` sparar sidan, ikonerna och alla röstfiler i `voice/manifest.json` i webbläsaren. Sidan och `voice/manifest.json` hämtas från nätet först, allt annat från cachen. Nya röstfiler (nya namn) hämtas automatiskt, men spelar du in en fil igen under samma namn, eller byter ikoner, höj `CACHE`-numret i `sw.js`.
- Versionsnumret har formatet `yyyy.m.v`: år, månad och löpnummer för ändringar i `main` den månaden. Deploy-flödet räknar fram det och byter ut `__VERSION__` och `__UPDATED__` i `index.html`. Det visas i vuxenmenyn. Ändra inte de platshållarna för hand.

## Om koden

- Gränssnittet och allt Bippo säger är på svenska. Barnen kan inte läsa, så allt viktigt ska både synas som bild, siffra eller prickar och sägas högt.
- Allt Bippo säger finns i objektet `T` i `index.html`. Spelet säger bara text som har en inspelad fil i `voice/manifest.json`; det finns ingen talsyntes i webbläsaren. Ändrar eller lägger du till en replik måste den spelas in igen enligt README (`tools/dump_phrases.js` och `tools/make_voice.py`, rösten `sv_SE-alma-medium` i Piper). En replik som saknas blir tyst.
- Rösten Alma har licensen CC BY 4.0 och krediteras i README och i vuxenmenyn. Behåll erkännandet.
- Robotklangen läggs på i webbläsaren med WebAudio (`robotIn()`), inte i ljudfilerna.
- Bakgrundsmusiken görs med WebAudio i `index.html`, mellan `musik-start` och `musik-slut`. Melodin är egen; använd ingen befintlig melodi. `musicSync()` startar eller stoppar musiken efter `S.music`, `musicDuck()` sänker den när Bippo pratar och `musicStop()` stänger av den. Den måste tystna när sidan göms, annars kan den fortsätta på låst skärm.
- Sovtimern: `sleepTick()` kollar klockan varje sekund och `fallAsleep()` låser. Låset sitter i `go()`, som alltid går till `scenes.sleep` när `S.locked` är sant; byt därför aldrig scen utan `go()`. `askAdult()` visar räknetalet som låser upp och som skyddar vuxenmenyn medan timern går. Bippos förvarning får bara sägas när han är tyst och `busy` är falskt (eller belöningen är klar), eftersom `say()` avbryter en pågående replik och det som skulle hända efter den.
- Inställningar (svårighetsgrad, ljud, musik (`S.music`, av från början), sovtimern (`S.sleepAt`, `S.sleepMin`, `S.warned`, `S.locked`), om spelet startats förut och senast klarade plats) sparas i `localStorage` under nyckeln `dinodalen.v1`. Behåll nyckeln och formatet, eller konvertera gammal data. Klistermärken finns inte längre; gammal `stickers`-data ignoreras.
- Svårighetsgraden styrs av `R` (talområden per plats för `L` = Lillen och `S` = Stora). För Äppelträdet (`apple`) är det andra talet den största summan i plus och minus, och replikerna för alla par tas fram av `applePhrases()`. För Picknicken (`share`) är talen antal blad per dino; Lillen har alltid 2 dinosaurier och Stora 2–3, och replikerna tas fram av `sharePhrases()`. För Byggplatsen (`build`) är `R.build` i stället `{c:[min,max],r:[min,max]}`: klossar per rad och antal rader (antal = c × r); Lillen har mönstret AB, Stora AB/AAB/ABB/ABC, och replikerna tas fram av `buildPhrases()`.
- Kartan är högre än skärmen och går att scrolla (`#stage.scroll`). Där väljs platser med `click`, så att ett drag inte öppnar en plats; i övriga scener används `pointerdown`.
- Ingen lek får ha "game over". Fel svar leder till att Bippo räknar tillsammans med barnet.
- Testa på en smal mobilskärm (360 px bred): Bippo och tre svarsknappar ska få plats på en rad.

## Namn
- Långhalsen i Ormbunksskogen heter Zachesaurus rex (han). I repliker stavas han fonetiskt via `ZACHE` i `index.html` så att Alma uttalar rätt; skylten visar rätt stavning.
- Vulkanen heter Melvins vulkan.

## Påskägg
- Konamikoden (bara pilarna: svep `UUDDLRLR` på startskärmen eller kartan, eller piltangenterna; fingersvep läses med touch-händelser eftersom kartan scrollar) sätter klassen `retro` på `<html>` via `konami()` i `index.html`: SVG-filtret `#pix` gör grafiken pixlig, `.dino` byter färg och `tone()` spelar fyrkantsvåg. Det sparas inte. `dino()` ger därför sina figurer klassen `dino`.

## Uppdateringar
- `checkVer()` i `index.html` frågar servern (förbi cacherna) vilken version som ligger ute när sidan öppnas, när appen kommer fram igen och när man går till kartan. Är den nyare laddas sidan om, på startskärmen direkt, annars nästa gång man går till kartan. Lokalt (`__VERSION__`) görs ingen kontroll.
- `sw.js` hämtar sidan och `voice/manifest.json` med `cache:'no-store'`.
