# Project G.E.C.K.

Vytvoř si vlastní osadu v pustině. Začni se třemi lidmi, postav domy podle svých plánů, přiděl lidem práci a vyšli karavanu za obchodem.

## Hra v prohlížeči

**[Stáhnout Project-GECK.html](https://github.com/zaoo-star/Project-GECK/raw/refs/heads/gh-pages/Project-GECK.html)** · [Návod, přenos osady a aktualizace](https://github.com/zaoo-star/Project-GECK/tree/gh-pages)

Soubor otevři v aktuálním Chromu. Vyber tři soubory `master.dat`, `critter.dat`, `patch000.dat` ze své instalace Falloutu 2, jejich složku nebo ZIP. Po ověření dat stiskni **Spustit hru**.

Před spuštěním se z GitHubu načítá informace o vydání. Novější balíček se po ověření podpisu a kontrolního součtu použije automaticky. Při výpadku připojení je k dispozici místní verze. Osada i soubory Falloutu zůstávají v zařízení. Otevírej stejný soubor ze stejného místa ve stejném prohlížeči.

Přecházíš z HTML 1.5.1 nebo z telefonu? Ve staré hře vyber **Menu → Uložené hry → Přenos → Uložit do souboru**. V novém spouštěči po načtení dat použij **Načíst → Přenos → Načíst soubor** a vyber zálohu `.geck`.

## Aplikace pro Android

**[Stáhnout Project G.E.C.K. 2.0.3 pro Android](https://raw.githubusercontent.com/zaoo-star/Project-GECK/main/Project-GECK-2.0.3-mod.apk)**

Bezplatná neoficiální úprava Fallout 2 Community Edition. Hraje se na šířku, česky a bez připojení k internetu. Testovací verze pro Android 8 a novější na telefonech s ARM64. Potřebuješ vlastní instalaci Falloutu 2 na PC. APK neobsahuje původní herní data.

### První spuštění na Androidu

1. Stáhni APK z odkazu výše a otevři ho v telefonu. Pokud tě Android požádá o povolení k instalaci z tohoto zdroje, ověř si původ souboru.
2. Ze své čisté instalace Falloutu 2 na PC zkopíruj do jedné složky soubory `master.dat`, `critter.dat` a `patch000.dat`. Podsložka `data` je volitelná. Nepotřebuješ uložené pozice ani spouštěcí soubory z Windows.
3. Přenes složku do telefonu třeba do Dokumenty/Fallout2. Můžeš také přenést ZIP bez hesla s těmito soubory. Nech místo na kopii rozbalených dat.
4. Klepni na **Vybrat složku hry** nebo **Načíst ZIP**. U složky vyber tu, ve které jsou všechny tři soubory. Po kontrole klepni na **Vstoupit do osady**.

### Co přináší vydání 2.0.3

- Na začátku najdeš tři osadníky vedle sebe pod **Upravit postavy**. Při tvorbě můžeš použít **Navrhnout → Uložit postavu**. Dovednosti hotové postavy zobrazíš rovnou v **Lidé → Dovednosti**.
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

SHA-256 tohoto APK je `d6ab61e46d15181618191ad4f70e7a796bf3bc1b7d6782524f38dc159846a63a`.

Upravený engine vychází z [Fallout 2 Community Edition](https://github.com/alexbatalov/fallout2-ce). [Licence a autoři](LICENCE.txt). Bezplatné nekomerční vydání.
