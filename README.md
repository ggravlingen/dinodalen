# Dinodalen

Ett räknespel för barn runt 4–5 år. Man trycker sig runt i en dal med dinosaurier
och räknar ägg, blad, stenar, dinoungar, ben, eldflugor och bokstäver. Roboten Bippo läser upp
allt på svenska, så barnen behöver inte kunna läsa.

**Spela:** https://ggravlingen.github.io/dinodalen/

## Platser

| Plats | Vad man gör |
|---|---|
| Boet | Kläcker ägg och räknar dinobebisarna |
| Ormbunksskogen | Matar långhalsen Zachesaurus rex med rätt antal blad |
| Melvins vulkan | Räknar stenarna som vulkanen spottar ut medan lava rinner nerför sidorna. Svarar man rätt flyger en superhjältevalp med blå mantel förbi som belöning |
| Sjön | Hjälper dinoungar upp på flottar med tio platser |
| Äppelträdet | Plus och minus: äpplen ramlar ner i korgen eller äts upp, och man svarar hur många det blir |
| Picknicken | Dela lika: man delar ut blad så att 2–3 dinosaurier får lika många, och svarar hur många var och en fick |
| Fossilberget | Gräver fram stora högar med tio ben och enstaka ben, upp till 50 |
| Patriks hemliga monstergrotta | Tänder eldflugor (olika många varje gång) medan ett litet snällt monster tittar fram ibland |
| Byggplatsen | En dino fryser i snön. Man drar klossar till ett hus i rätt antal och efter ett färgmönster (Lillen 3–8 klossar, Stora 8–20), tills dinon är varm |
| Bokstavståget | Stavar ett ord med en bokstav i varje tågvagn och räknar sedan bokstäverna. Lillen har ord med 3–4 bokstäver och ser dem svagt i vagnarna, Stora stavar själv ord med 5–8 bokstäver |

**Installera:** Öppna sidan i mobilen och välj *Lägg till på hemskärmen* (Safari: dela-knappen; Chrome: menyn). Då startar spelet i helskärm som en app, och när det har laddats en gång fungerar det utan internet, med Bippos röst och allt.

**För vuxna:** På startskärmen finns "Inställningar för vuxna". I spelet: håll inne
knappen "Vuxna" på kartan i tre sekunder. Där väljer man **Lillen** (mest tal 1–10)
eller **Stora** (tal upp till 50).

## Musik

I vuxenmenyn går det att slå på **Lugn bakgrundsmusik**, en långsam speldosemelodi som passar
före läggdags. Den är av från början och valet sparas. Musiken sänks när Bippo pratar och
tystnar när man lämnar spelet.

## Sovtimer

I vuxenmenyn kan en vuxen sätta en **sovtimer** på 5–30 minuter. Två minuter före säger Bippo till.
När tiden är slut får barnet göra klart sin uppgift (högst två minuter till), och sedan går alla
dinosaurier och Bippo och lägger sig. Spelet är då låst, även om sidan laddas om.

Lås upp så här: håll inne knappen "Vuxna" i tre sekunder och svara på räknetalet. Samma tal
skyddar vuxenmenyn medan timern går. Låset gäller bara spelet, inte resten av telefonen.

## Hemligt

Svep upp, upp, ner, ner, vänster, höger, vänster, höger på startskärmen eller kartan (eller använd piltangenterna på datorn), så spelas ett litet jingel och spelet blir ett 8-bitarsspel: pixlig grafik, linjer som på en gammal tv, dinosaurier i regnbågens färger och ljudeffekter i fyrkantsvåg. Det gäller tills sidan laddas om.

## Filer

- `index.html` – sidans HTML och listan över filerna nedan
- `css/spel.css` – utseendet
- `js/banor/` – en fil per bana, plus kartan (`karta.js`) och natten när alla sover (`natten.js`)
- `js/installningar.js` – vuxenmenyn och räknetalet
- `js/repliker.js` – allt Bippo säger
- `js/` i övrigt – gemensamma delar: figurer, ljud, musik, röst, sovtimer, start
- `voice/` – Bippos inspelade repliker (MP3) och `manifest.json` (text → fil)
- `manifest.webmanifest`, `sw.js`, `icons/` – gör att spelet går att installera och fungerar offline
- `tools/` – skript för att spela in replikerna igen

Inget behöver byggas när du utvecklar: kör `python3 -m http.server 8765` och öppna
http://localhost:8765. Vid publiceringen sätter `tools/bygg.py` ihop allt till en enda `index.html`,
så att telefonen aldrig blandar nya och gamla filer.

## Tester

`tests/` spelar igenom alla banor, Bokstavstågets ord, sovtimern, musiken, konamikoden och
offline-läget i en Androidmobil (Chromium) och en iPhone (WebKit, Safaris motor). GitHub
Actions kör dem för varje PR, uppdelade på fyra maskiner samtidigt (`.github/workflows/test.yml`).
iPhone-testerna körs dessutom på macOS (`macos.yml`), men det stoppar ingen publicering eftersom
maskinerna ibland inte finns lediga. Kör dem själv så här (kräver Node och Python):

```sh
npm install
npx playwright install chromium webkit
npm test
```

## Publicering

Gör varje ändring på en egen branch och öppna en pull request. När den mergas till
`main` kör GitHub Actions (`.github/workflows/deploy.yml`) testerna igen, publicerar sidan på
GitHub Pages och spelar sedan några banor på den riktiga sidan. Bara spelet, röstfilerna och filerna för installation publiceras. Versionsnumret
(`yyyy.m.v`) räknas fram automatiskt och visas i vuxenmenyn.

## Spela in rösten igen

Alla repliker finns i objektet `T` i `js/repliker.js`. Ändrar du en mening, gör så här:

```sh
pip install piper-tts
# ladda ner sv_SE-alma-medium.onnx och .onnx.json från
# https://huggingface.co/rhasspy/piper-voices/tree/main/sv/sv_SE/alma/medium
python3 -m http.server 8765 &
node tools/dump_phrases.js > phrases.json
python3 tools/make_voice.py phrases.json sv_SE-alma-medium.onnx voice
```

Kräver `ffmpeg`. Befintliga filer hoppas över, så bara nya repliker spelas in.
Robotklangen läggs på i spelet när ljudet spelas upp.

## Erkännanden

- Röst: **Alma** (`sv_SE-alma-medium`) av yeagersthlm,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  https://huggingface.co/yeagersthlm/piper-voice-sv-alma
- Talsyntes: [Piper](https://github.com/rhasspy/piper)
- Typsnitt: [Baloo 2](https://fonts.google.com/specimen/Baloo+2) (SIL Open Font License)
