# NB1 Kártya

Verzió: 0.9beta · Készítette: Szabó Ádám

Az NB1 menetrendje, meccs-, csapat- és játékosstatisztikái iPhone-ra. Minden adat Opta-adat (eredmenyek.com).

- **Meccsek:** fordulónként, napokra bontva. A listát oldalra húzva fordulót váltasz, a forduló nevére koppintva bármelyikre ugorhatsz. Ha egy meccsnek még csak a napja ismert, a kezdés helyén „–:–” áll.
- **Meccs adatlap:** gólok (gólpasszal) és statisztika, köztük xG, xGOT, xA, megelőzött gól. A bal szélről jobbra húzva visszalépsz.
- **Játékos:** négy lap, oldalra húzva vagy a fenti gombokkal váltható. **Profil:** keresés, csapatkeret, értékelés, kulcsszámok ligahelyezéssel és a mutatók összesen és 90 percre (a csík a posztcsoporton belüli helyet mutatja). **Ranglista:** bármelyik mutató szerinti sorrend, összesen vagy 90 percre, poszt és csapat szerint szűrve. **Párhuzam:** két játékos összevetése (radar és sávok). **Meccsek:** értékelés meccsenként és a játékos összes meccse; egy meccsre koppintva megnyílik az adatlapja.
- **Tabella:** összes, hazai és vendég bontásban, a meccseredményekből számolva. Azonos pontnál a több győzelem, majd a jobb gólkülönbség, majd a több rúgott gól dönt.
- **Csapat:** négy lap (Profil, Rangsor, Párhuzam, Stat) a csapatok szezonmutatóival.
- **Beállítások:** téma (világos, sötét vagy a telefoné), adatcsomag betöltése, készítő és verzió.

Az app internet nélkül is működik: a meccsadatok (Adatcsomag1) a `js/data.js`, a csapatstatisztikák (Adatcsomag2) a `js/teamdata.js`, a játékosstatisztikák (Adatcsomag3) a `js/playerdata.js` fájlba vannak beépítve, és a telefon az első megnyitás után eltárolja a fájlokat.

## Feltöltés GitHubra és megnyitás a telefonon

1. A github.com-on hozz létre egy új tárolót (**New repository**), például `nb1-kartya` néven. Ingyenes fióknál a GitHub Pages csak **Public** tárolóval működik, így az oldalt és a kódot bárki láthatja.
2. A tároló oldalán válaszd az **uploading an existing file** lehetőséget. Húzd be ennek a mappának a **tartalmát** (az `index.html`-t, a `css`, `js`, `fonts`, `icons`, `logos` mappákat és a többi fájlt), ne magát a mappát. Végül **Commit changes**.
3. A tárolóban: **Settings › Pages › Build and deployment**. A Source legyen **Deploy from a branch**, a Branch **main** és **/(root)**, majd **Save**.
4. Egy-két perc múlva az oldal elérhető: `https://<felhasználóneved>.github.io/nb1-kartya/`
5. iPhone-on nyisd meg Safariban, koppints a **Megosztás** gombra, majd a **Hozzáadás a Főképernyőhöz** pontra. Ezután saját ikonnal, teljes képernyőn indul.

A rejtett `.nojekyll` és `.gitignore` fájlt a Finder és az Intéző alapból nem mutatja. Ezek nélkül is működik az oldal.
Ha a régi változat már fent van, a `js/card.js` fájlt a tárolóból törölheted: már nem használja semmi.

## Adatfrissítés

Az adatok az app fájljaiban vannak (`js/data.js`, `js/teamdata.js`, `js/playerdata.js`), ezeket az `Opta-kutatas/csomagok.py` készíti az eredmenyek.com-ról kiolvasott nyers adatokból (`python csomagok.py`). Új fordulónál ezeket kell újra feltölteni a GitHubra; a Beállításokban az „Utolsó adatbázis frissítés” mutatja, melyik állapot van az appban.

Az app kódjának vagy adatainak frissítése után a kezdőképernyőről indított app a következő megnyitáskor magától frissül, ha van net.

## Fájlok

| Fájl | Mire való |
|---|---|
| `index.html` | az app váza |
| `css/app.css` | kinézet, színek, Liquid Glass sáv |
| `js/app.js` | működés, gesztusok |
| `js/player.js` | a Játékos fül |
| `js/team.js` | a Csapat fül |
| `js/data.js` | beépített meccsadatok (Adatcsomag1) |
| `js/teamdata.js` | beépített csapatstatisztikák (Adatcsomag2) |
| `js/playerdata.js` | beépített játékosstatisztikák (Adatcsomag3) |
| `js/format.js`, `js/catalog.js`, `js/colors.js` | segédkönyvtárak |
| `sw.js`, `manifest.webmanifest` | offline működés és a kezdőképernyő-ikon |

Csapatlogók és az NB1-logó: [footylogos.com](https://www.footylogos.com/competition/nb1-hungary) (a Vasas és a Kispest Honvéd logója ott nem szerepel, ezek külön kerültek be, átlátszó háttérrel, a többihez igazítva).
Adatforrás: Opta (eredmenyek.com).
