# Project G.E.C.K. pro prohlížeč

[Stáhnout Project-GECK.html](https://github.com/zaoo-star/Project-GECK/raw/refs/heads/gh-pages/Project-GECK.html) · [Informace o aktuálním vydání](web-release.json)

## První spuštění

1. Ulož si soubor **Project-GECK.html** a otevři ho v aktuálním Chromu. Pokud vidíš jen text, použij u [souboru na GitHubu](https://github.com/zaoo-star/Project-GECK/blob/gh-pages/Project-GECK.html) tlačítko pro stažení původního souboru.
2. Vyber složku ze své instalace Falloutu 2 pro PC, tři archivy `master.dat`, `critter.dat`, `patch000.dat` nebo jeden ZIP bez hesla. Po kontrole můžeš nechat prohlížeč uložit místní kopii pro příště.
3. Zvol **Spustit hru**. Pro větší mapu hraj na šířku. Na počítači funguje myš, kolečko, Esc pro návrat a F pro celou obrazovku.

## Když už máš osadu

Pokud přecházíš z HTML 1.5.1, z Androidu nebo z jiného prohlížeče, nejdřív ve staré hře vyber **Menu → Uložené hry → Přenos → Uložit do souboru**. V nové hře po ověření dat zvol **Načíst → Přenos → Načíst soubor**, vyber svou zálohu `.geck`, ulož ji do volné pozice a otevři tlačítkem **Načíst**. Starý soubor si nech, dokud přenos neověříš.

Verze 2.0.7 načte starší osadu včetně rozehrané výpravy a zásob čekajících u plného skladu. Pro případ návratu si před aktualizací uschovej zálohu přes **Menu → Uložené hry → Přenos → Uložit do souboru**. Pozici nově uloženou v 2.0.7 už verze 2.0.6 neotevře.

## Sudy a sběr ve verzi 2.0.7

- Klepni na sud s vodou, zvol osadníka a dej **Rozebrat sud**. Získáš vodu a jeden kus šrotu. Přebytek počká u skladu. Klepnutím na prázdný sud zadáš sběr jednoho kusu šrotu. Druhým klepnutím ho můžeš zrušit.
- V **Architektovi → Těžba a sběr** označ plochu. Volba **Sudy** zahrnuje plné i prázdné sudy. Přes **Vše** zadáš i sběr drobných předmětů. Kamení je mezi balvany, světla pod elektronikou. Keře dají dřevo, seno a plevel krmivo.
- Při výpravě klepni na kryt se žlutou tečkou. Dojdi na sousední pole a zvol **Rozebrat**. V boji to stojí 2 AB. Pole se uvolní a kryt už nechrání před střelbou. Materiál zabírá místo v batohu. Do skladu ho doručíš po návratu. Při ústupu o něj přijdeš.

## Karty osadníků a nábytek ve verzi 2.0.6

- V **Pip-Boy → Lidé** klepni na portrét nebo jméno. Šipkami vedle portrétu přejdeš k dalším lidem. Levé červené tlačítko tě vrátí na seznam, pravé na mapu.
- Na kartě budovy otevři **Nábytek**. V domě s více pokoji nejprve vyber místnost šipkami pod plánkem. Podle jejího účelu se změní nabídka vybavení.

## Práce, lidé a nábor ve verzi 2.0.5

- Spodní lišta má osm tlačítek. V **Práce a rozvrh** uvidíš priority. Tlačítkem **Rozvrh** vlevo nahoře přepni na hodiny. Přes **Priority** se vrátíš na stejnou stránku se seznamem osadníků.
- Ve sloupci **Strážný** klepni u vybraného osadníka na **Ne**. Po zapnutí uvidíš **Ano**. Hlídku může držet víc lidí současně. Osadník nejprve doručí nesený náklad a hlídku přizpůsobí rozvrhu. Po vypnutí se vrátí ke svým prioritám.
- Přes **Pip-Boy → Lidé** otevřeš karty osadníků, dovednosti a zvířata. Tlačítko najdeš vlevo nad Úkoly.
- Do nové osady přijde náborář **2. den ve 14:00** a zůstane do 22:00. Pak se vrací na jednu směnu v náhodných rozestupech 4 až 8 herních dní. Pokud zrovna probíhá nájezd, čeká tě jiné rozhodnutí nebo jsou všichni pryč, návštěva se odloží.
- Placený nábor a sestavení robota fungují jen při návštěvě. Mezitím v **Pip-Boy → Nábor** uvidíš ceny, požadavky a karty přijatých specialistů.
- Od 3. dne může u brány požádat o přijetí i člověk, ghúl nebo supermutant. Hra počká na tvé rozhodnutí. Uvidíš jméno, schopnost, počet volných lůžek a zásoby. Přijetí stojí **2 jídla**, odmítnutí je zdarma. Bez postele může příchozí přespat v táboře za cenu horší nálady.
- Pokud už v osadě náboráře máš, zůstane do konce směny. Termíny dalších návštěv se ukládají s osadou.

## Obnovení osady od verze 2.0.3

Pokud se na úvodní stránce objeví **Obnovit osadu**, otevři seznam kopií. Porovnej název, den a počet obyvatel. Nejdřív si ulož potřebné kopie přes **Stáhnout .geck**, potom u správné pozice klikni na **Použít tuto pozici**. Pokud více karet nabízí odlišné verze osady, pokračuj pouze v jedné z nich.

Když starší stažené HTML spustí novou verzi pouze pro aktuální sezení, vyexportuj si osadu ještě před zavřením. Pro hraní offline si po záloze stáhni aktuální HTML. Původní soubor na disku se sám nezmění.

## Jak fungují aktualizace

Otevírej stejný soubor ze stejného místa ve stejném profilu prohlížeče. Před hrou spouštěč kontroluje podepsané vydání na GitHubu. Pokud je k dispozici novější, ověří podpis a SHA-256, uloží aktualizaci do místního úložiště prohlížeče a spustí ji. Při výpadku spojení použije místní vydání. Stažený soubor na disku se nepřepisuje. V anonymním okně nebo při nedostatku místa nemusí prohlížeč zachovat kopii do příštího spuštění.

Kontrola posílá GitHubu běžný požadavek na informace o vydání a případně stáhne nový balíček. Osada a soubory Falloutu zůstávají v zařízení. Před smazáním dat prohlížeče nebo přesunem HTML si udělej zálohu.

Bezplatná neoficiální úprava [Fallout 2 Community Edition](https://github.com/alexbatalov/fallout2-ce) pro nekomerční hraní. Původní herní data nejsou součástí vydání. Licence najdeš v souboru [LICENCE.txt](LICENCE.txt) a ve hře pod volbou **Autoři a licence**.
