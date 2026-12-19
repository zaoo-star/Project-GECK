# Project G.E.C.K.

Vytvoř si vlastní osadu v pustině. Začni se třemi lidmi, postav domy podle svých plánů, přiděl lidem práci a vyšli karavanu za obchodem.

## Hra v prohlížeči

**[Stáhnout Project-GECK.html](https://github.com/zaoo-star/Project-GECK/raw/refs/heads/gh-pages/Project-GECK.html)** · [Návod, přenos osady a aktualizace](https://github.com/zaoo-star/Project-GECK/tree/gh-pages)

Soubor otevři v aktuálním Chromu. Vyber tři soubory `master.dat`, `critter.dat`, `patch000.dat` ze své instalace Falloutu 2, jejich složku nebo ZIP. Po ověření dat stiskni **Spustit hru**.

Před spuštěním se z GitHubu načítá informace o vydání. Novější balíček se po ověření podpisu a kontrolního součtu použije automaticky. Při výpadku připojení je k dispozici místní verze. Osada i soubory Falloutu zůstávají v zařízení. Otevírej stejný soubor ze stejného místa ve stejném prohlížeči.

Přecházíš z HTML 1.5.1 nebo z telefonu? Ve staré hře vyber **Menu → Uložené hry → Přenos → Uložit do souboru**. V novém spouštěči po načtení dat použij **Načíst → Přenos → Načíst soubor** a vyber zálohu `.geck`.

## Aplikace pro Android

**[Stáhnout Project G.E.C.K. 2.0.5 pro Android](https://raw.githubusercontent.com/zaoo-star/Project-GECK/main/Project-GECK-2.0.5-mod.apk)**

Bezplatná neoficiální úprava Fallout 2 Community Edition. Hraje se na šířku, česky a bez připojení k internetu. Testovací verze pro Android 8 a novější na telefonech s ARM64. Potřebuješ vlastní instalaci Falloutu 2 na PC. APK neobsahuje původní herní data.

### První spuštění na Androidu

1. Stáhni APK z odkazu výše a otevři ho v telefonu. Pokud tě Android požádá o povolení k instalaci z tohoto zdroje, ověř si původ souboru.
2. Ze své čisté instalace Falloutu 2 na PC zkopíruj do jedné složky soubory `master.dat`, `critter.dat` a `patch000.dat`. Podsložka `data` je volitelná. Nepotřebuješ uložené pozice ani spouštěcí soubory z Windows.
3. Přenes složku do telefonu třeba do Dokumenty/Fallout2. Můžeš také přenést ZIP bez hesla s těmito soubory. Nech místo na kopii rozbalených dat.
4. Klepni na **Vybrat složku hry** nebo **Načíst ZIP**. U složky vyber tu, ve které jsou všechny tři soubory. Po kontrole klepni na **Vstoupit do osady**.

### Práce, lidé a nábor ve verzi 2.0.5

- Spodní lišta má osm tlačítek. V **Práce a rozvrh** uvidíš priority. Tlačítkem **Rozvrh** vlevo nahoře přepni na hodiny. Přes **Priority** se vrátíš na stejnou stránku se seznamem osadníků.
- Ve sloupci **Strážný** klepni u vybraného osadníka na **Ne**. Po zapnutí uvidíš **Ano**. Hlídku může držet víc lidí současně. Osadník nejprve doručí nesený náklad a hlídku přizpůsobí rozvrhu. Po vypnutí se vrátí ke svým prioritám.
- Přes **Pip-Boy → Lidé** otevřeš karty osadníků, dovednosti a zvířata. Tlačítko najdeš vlevo nad Úkoly.
- Do nové osady přijde náborář **2. den ve 14:00** a zůstane do 22:00. Pak se vrací na jednu směnu v náhodných rozestupech 4 až 8 herních dní. Pokud zrovna probíhá nájezd, čeká tě jiné rozhodnutí nebo jsou všichni pryč, návštěva se odloží.
- Placený nábor a sestavení robota fungují jen při návštěvě. Mezitím v **Pip-Boy → Nábor** uvidíš ceny, požadavky a karty přijatých specialistů.
- Od 3. dne může u brány požádat o přijetí i člověk, ghúl nebo supermutant. Hra počká na tvé rozhodnutí. Uvidíš jméno, schopnost, počet volných lůžek a zásoby. Přijetí stojí **2 jídla**, odmítnutí je zdarma. Bez postele může příchozí přespat v táboře za cenu horší nálady.
- Pokud už v osadě náboráře máš, zůstane do konce směny. Termíny dalších návštěv se ukládají s osadou.

Verze 2.0.5 načte starší osadu včetně zásilek u plného skladu. Pro případ návratu si před aktualizací uschovej zálohu přes **Menu → Uložené hry → Přenos → Uložit do souboru**. Pozici nově uloženou v 2.0.5 už verze 2.0.4 neotevře.

### Změny ve verzi 2.0.4

- Klepni na náboráře nebo na nápis **Nábor** nad ním. Obojí funguje i při oddálení mapy.
- Pokud se do skladu vejde jen část dodávky, zbytek uvidíš ve skladu pod označením **Čeká**. Po uvolnění místa ho osada uloží sama. Platí to i pro věci z batohu po úmrtí nebo odchodu a vrácený materiál ze zrušené stavby. Když se z běžného sběru nevejde vůbec nic, zdroj zůstane na místě.
- Při výpadku proudu robot přeruší práci a podrží náklad. Zapni okruh **Nemocnice a robot** v rozvaděči. Robota můžeš na výpravu vybrat i při výpadku. Skupina s odchodem počká na proud. Po odchodu má robot vlastní napájení a nepotřebuje příděly jídla ani vody.
- Na kartě poškozeného robota vyber **Opravit**. Jedna oprava stojí jednu součástku. Výsledek závisí na dovednosti **Opravy**. Na výpravu si součástku přibal.
- U robota, ghúla a supermutanta je jasně označený pevný vzhled. Deník lépe popisuje příchody, odchody, úmrtí a chybějící příděly.
- Při tvorbě postavy vidíš účinek zvolených vlastností. Dovednost začínající na nule se zlepší už po prvním zaplaceném bodu.
- Stěhování platí i ve spánku. Rozdělané vyklízení se po načtení dokončí před výpravou. Po odchodu pracovníka může místo převzít někdo jiný.
- Při zrušení nedokončené výroby se vrátí materiál. U odchovu telat zůstává spotřebované krmivo a voda započítané do kondice stáda. U prodeje brahmína se předem ověří místo na všechna víčka.
- Jiný nábytek můžeš na obsazené místo dát po přesunu nebo rozebrání původního kusu. Skladové zóny hlídají i naplánované přesuny. Lišta obyvatel nechává volné tlačítko **Popisky**.
- Na výpravě ve třech má první člen kudy projít. Ústup z rozehraného přepadení má stejné následky jako pokus o útěk. Výhled mezi dvěma poli je v obou směrech stejný. Při obraně lze požádat spojence o pomoc i v pozdních kolech.
- Ruční ošetření zastaví krvácení i při plném zdraví. Robot se po obraně neunaví a po zničení uvolní odběr elektřiny.

### Změny ve verzi 2.0.3

- Na začátku najdeš tři osadníky vedle sebe pod **Upravit postavy**. Při tvorbě můžeš použít **Navrhnout → Uložit postavu**. Dovednosti hotové postavy zobrazíš rovnou v **Pip-Boy → Lidé → Dovednosti**.
- V **Architekt → Bydlení** nakreslíš novou místnost tahem. Když se na mapě překrývá více plánů, nahoře vybereš konkrétní díl. Plot vlastní ohrady tě zavede do její správy.
- Pokud je cesta k dílu zavřená, stavitel mezitím zkusí jinou práci. Změnu priority zohlední i u předem rezervovaných dílů. Před odchodem na výpravu dokončí aktuální díl.
- Osadníci se při cestě k přidělené posteli pokusí obejít překážky. Oblečení už nemění rychlost chůze a půjčená sekera ani krumpáč nepřevlékají osadníka do zbroje.
- V **Pip-Boy → Nábor** jsou vidět potřebné zásoby a výsledek přijetí. Servisní robot vyžaduje 25 víček, 3 elektroniky a volný výkon na okruhu **Nemocnice a robot**.
- Zadávání názvu na celé obrazovce má vlastní dialog. Web umožňuje obnovit starší kopii osady a chrání automatickou pozici při změně verze.

### Popisky a stavby od verze 2.0.2

- Vlevo na hlavní mapě klepni na **Popisky** nad tlačítkem **Vrstvy**. Nad budovami se zobrazí názvy. Dalším klepnutím je skryješ.
- Klepni na rozestavěnou stavbu a zapni **Prioritní stavba**. Stavitelé dokončí rozdělaný díl a při výběru další stavby dají přednost té označené. Prioritu můžeš stejným tlačítkem vypnout.

### Výpravy od verze 2.0.1

- Ve **Svět → Mapa světa** vyber cíl a klepni na **Osobně**. Označ jména nebo zvol **Všichni** a potvrď **Naplánovat výpravu**. Můžeš vybrat i pracující osadníky a celou skupinu přítomných dospělých.
- Po návratu do osady nech běžet čas. Osadníci dokončí práci, donesou náklad, sejdou se ve středu osady, doplní výbavu a vyrazí. Přes **Svět → Shromáždění** můžeš plán upravit nebo zrušit.

### Další funkce

- Průvodce s obrázky, kontrola dat a import z jednoho ZIPu.
- Přenos právě hrané osady mezi telefony přes **Menu → Uložené hry → Přenos**. Na cílovém telefonu vyber soubor .geck, potvrď ruční pozici a klepni na **Načíst**.
- Při spuštění se na GitHubu ověří dostupnost novější verze. Úspěšná kontrola platí 12 hodin. V úvodní nabídce ji můžeš vypnout nebo použít **Ověřit vydání**. Hra při kontrole neposílá osadu ani herní data. GitHub při síťovém požadavku obdrží běžné údaje připojení, například IP adresu.

### Aktualizace na Androidu

Pokud aplikace nabídne novější verzi, klepni na **Stáhnout** a zvol místo v telefonu. Po ověření souboru ho otevři a potvrď aktualizaci. Původní hru neodinstalovávej. Před aktualizací si můžeš osadu zálohovat. U verzí před 0.30 je nutné první aktualizaci stáhnout ručně.

SHA-256 tohoto APK je `3cc58e8602b900a494f4e399e39a11ab87f525f09fe1635b0931ff929cf572bb`.

Upravený engine vychází z [Fallout 2 Community Edition](https://github.com/alexbatalov/fallout2-ce). [Licence a autoři](LICENCE.txt). Bezplatné nekomerční vydání.
