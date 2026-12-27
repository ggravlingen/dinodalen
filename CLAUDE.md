# Dinodalen

Ett räknespel för barn runt 4–5 år. Spelet är vanlig HTML, CSS och JavaScript med SVG-grafik, utan ramverk. Koden ligger i `css/` och `js/`, med en fil per bana i `js/banor/`. Roboten Bippo läser upp allt med förinspelade ljudfiler i `voice/`.

## Arbetsflöde

- Pusha aldrig direkt till `main`. Gör varje ändring på en egen branch och öppna en pull request.
- När en PR mergas till `main` testar, publicerar och kontrollerar `.github/workflows/deploy.yml` sidan automatiskt på GitHub Pages: https://ggravlingen.github.io/dinodalen/
- `tools/bygg.py` lägger in `css/` och `js/` i `index.html` vid publiceringen, så att den publicerade sidan är en enda fil och en telefon aldrig blandar nya och gamla filer. Lokalt behövs inget bygge, och `sw.js` registreras inte där.
- Bara den hopsatta `index.html`, `manifest.webmanifest`, `sw.js` och mapparna `voice/` och `icons/` publiceras.
- Spelet går att installera på hemskärmen och fungerar offline. `sw.js` sparar sidan, ikonerna och alla röstfiler i `voice/manifest.json` i webbläsaren. Sidan och `voice/manifest.json` hämtas från nätet först, allt annat från cachen. Nya röstfiler (nya namn) hämtas automatiskt, men spelar du in en fil igen under samma namn, eller byter ikoner, höj `CACHE`-numret i `sw.js`.
- Versionsnumret har formatet `yyyy.m.v`: år, månad och löpnummer för ändringar i `main` den månaden. `tools/samla.sh` räknar fram det och byter ut `__VERSION__` och `__UPDATED__` i `index.html`. Det visas i vuxenmenyn. Ändra inte de platshållarna för hand.

## Tester

- Testerna ligger i `tests/` (Playwright) och körs av `.github/workflows/test.yml` för varje PR, i Chromium (`android`) och WebKit (`iphone`), uppdelat på flera maskiner. `macos.yml` kör WebKit även på macOS, men blockerar inget. De kör den hopsatta sidan från `tools/samla.sh`, alltså samma som publiceras. Låt GitHub köra hela sviten; kör lokalt bara det du ändrar, till exempel `npx playwright test tests/taget.spec.js --project=android`.
- Ny bana: lägg till en lösning i `LÖS` i `tests/banor.spec.js`, annars blir testet rött. Ny funktion: lägg till ett test i samma PR.
- Tester märkta `@ute` körs också på den riktiga sidan efter publicering. Håll dem få: GitHub Pages svarar 429 vid för många hämtningar, och därför är service workern avstängd där utom i offline-testet.
- Höjer du Playwright i `package.json`: höj imagen i `test.yml` och `deploy.yml` till samma version.
- `package.json` är bara till för testerna. Spelet har inga beroenden.

## Filer

- `index.html`: sidans HTML och skripten i den ordning de laddas. Det är vanliga skript, inte moduler: alla filer delar samma globala namn, så ett namn får bara deklareras en gång. Kod som körs direkt vid laddning får bara använda det som finns i tidigare filer.
- `js/grund.js` (sparade värden `S`, hjälpfunktioner), `repliker.js` (`T`), `rost.js`, `ljud.js`, `musik.js`, `rita.js` (figurer), `lek.js` (panel, svarsknappar, belöning), `platser.js` (`PLACES`, `R`, repliker per plats), `sovtimer.js`, `navigering.js` (`go()`), `installningar.js` (vuxenmenyn, räknetalet), `konami.js`, `start.js` (sist).
- Ny bana: skapa `js/banor/<namn>.js` med `scenes.<id>`, lägg till den i `index.html` före `natten.js`, och lägg till platsen i `PLACES`, `R` och `DYN` i `platser.js` och dess repliker i `repliker.js`.

## Om koden

- Gränssnittet och allt Bippo säger är på svenska. Barnen kan inte läsa, så allt viktigt ska både synas som bild, siffra eller prickar och sägas högt.
- Allt Bippo säger finns i objektet `T` i `js/repliker.js`. Spelet säger bara text som har en inspelad fil i `voice/manifest.json`; det finns ingen talsyntes i webbläsaren. Ändrar eller lägger du till en replik måste den spelas in igen enligt README (`tools/dump_phrases.js` och `tools/make_voice.py`, rösten `sv_SE-alma-medium` i Piper). En replik som saknas blir tyst.
- Rösten Alma har licensen CC BY 4.0 och krediteras i README och i vuxenmenyn. Behåll erkännandet.
- Robotklangen läggs på i webbläsaren med WebAudio (`robotIn()`), inte i ljudfilerna.
- Bakgrundsmusiken görs med WebAudio i `js/musik.js`. Melodin är egen; använd ingen befintlig melodi. `musicSync()` startar eller stoppar musiken efter `S.music`, `musicDuck()` sänker den när Bippo pratar och `musicStop()` stänger av den. Den måste tystna när sidan göms, annars kan den fortsätta på låst skärm.
- Sovtimern: `sleepTick()` kollar klockan varje sekund och `fallAsleep()` låser. Låset sitter i `go()`, som alltid går till `scenes.sleep` när `S.locked` är sant; byt därför aldrig scen utan `go()`. `askAdult()` visar räknetalet som låser upp och som skyddar vuxenmenyn medan timern går. Bippos förvarning får bara sägas när han är tyst och `busy` är falskt (eller belöningen är klar), eftersom `say()` avbryter en pågående replik och det som skulle hända efter den.
- Inställningar (svårighetsgrad, ljud, musik (`S.music`, av från början), sovtimern (`S.sleepAt`, `S.sleepMin`, `S.warned`, `S.locked`), om spelet startats förut och senast klarade plats) sparas i `localStorage` under nyckeln `dinodalen.v1`. Behåll nyckeln och formatet, eller konvertera gammal data. Klistermärken finns inte längre; gammal `stickers`-data ignoreras.
- Svårighetsgraden styrs av `R` (talområden per plats för `L` = Lillen och `S` = Stora). För Äppelträdet (`apple`) är det andra talet den största summan i plus och minus, och replikerna för alla par tas fram av `applePhrases()`. För Picknicken (`share`) är talen antal blad per dino; Lillen har alltid 2 dinosaurier och Stora 2–3, och replikerna tas fram av `sharePhrases()`. För Byggplatsen (`build`) är `R.build` i stället `{c:[min,max],r:[min,max]}`: klossar per rad och antal rader (antal = c × r); Lillen har mönstret AB, Stora AB/AAB/ABB/ABC, och replikerna tas fram av `buildPhrases()`.
- Bokstavståget (`train`, `js/banor/bokstavstaget.js`): orden och deras bilder ligger i `WORDS` (3–4 bokstäver för `L`, 5–8 för `S`), bokstävernas namn i `LETTERS` i `repliker.js`, och replikerna tas fram av `trainPhrases()`. Lägger du till ett ord: kolla att Alma uttalar det rätt (annars fältet `u`) och spela in replikerna.
- Kartan (`#stage.scroll`) krymper upp till 15 % för att alla platser ska synas. Räcker inte det går den att scrolla, och då visas pilarna `#mapup` och `#mapdn` (`mapArrows()` i `karta.js`). Lita inte på att barnen drar med fingret. Blir kartan högre: ändra `viewBox` i `karta.js` och 1.5525 (höjd/bredd) i `spel.css`. Där väljs platser med `click`, så att ett drag inte öppnar en plats; i övriga scener används `pointerdown`.
- Varje bana har en egen belöning, `win()`, som `celebrate()` startar (Ormbunksskogen och Byggplatsen har sin strax före). Bygg på `anim()`, `tween()` och `later()`, som stannar när man lämnar banan, och låt den upprepas lugnt.
- Ingen lek får ha "game over". Fel svar leder till att Bippo räknar tillsammans med barnet. Siffrorna ligger sedan kvar i samma ordning och den gissade är grå (`choices()` i `lek.js`): slumpa aldrig om svaren mitt i en fråga.
- Barnen kan inte läsa och letar inte i hörnen. En knapp de behöver ska ligga i rutan bredvid Bippo, vara stor, ha en bild de känner igen (till exempel platsens `ICON`) och sägas högt.
- Testa på en smal mobilskärm (360 px bred): Bippo och tre svarsknappar ska få plats på en rad.

## Namn
- Långhalsen i Ormbunksskogen heter Zachesaurus rex (han). I repliker stavas han fonetiskt via `ZACHE` i `js/repliker.js` så att Alma uttalar rätt; skylten visar rätt stavning.
- Vulkanen heter Melvins vulkan.

## Påskägg
- Konamikoden (bara pilarna: svep `UUDDLRLR` på startskärmen eller kartan, eller piltangenterna; fingersvep läses med touch-händelser eftersom kartan scrollar) sätter klassen `retro` på `<html>` via `konami()` i `js/konami.js`: SVG-filtret `#pix` gör grafiken pixlig, `.dino` byter färg och `tone()` spelar fyrkantsvåg. Det sparas inte. `dino()` ger därför sina figurer klassen `dino`.

## Uppdateringar
- `checkVer()` i `js/start.js` frågar servern vilken version som ligger ute när sidan öppnas, när appen kommer fram igen och när man går till kartan. Är den nyare laddas sidan om: direkt på startskärmen och när appen öppnas på kartan, annars nästa gång man går till kartan. Ger omladdningen ändå den gamla sidan försöker den igen, högst en gång i minuten. Lokalt (`__VERSION__`) görs ingen kontroll. Knappen `#getver` i vuxenmenyn gör samma sak direkt.
- GitHubs servrar sparar `./` och `index.html` var för sig i upp till tio minuter, och bryr sig inte om `?v=`. Därför hämtar `sw.js` alltid `index.html`, samma adress som kollen läser, med `cache:'no-store'`.
