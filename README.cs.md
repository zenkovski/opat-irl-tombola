# Tombola · Opat IRL Halloween Joker Party

[English](README.md)

Kamarád měl 30. října 2026 párty s tombolou a já udělal losování. Kód je veřejný z jednoho důvodu: každý si může ověřit, že výherce nikdo nevybral.

**Stav: hotovo.** Padlo 65 losů a vyhrálo se 21 cen. Všech 65 losování jde přepočítat.

## Ověř si to sám
Potřebuješ Node.js 18 nebo novější.
```
node overit.js               # seznam z webu
node overit.js zaznam.json   # kopie uložená tady
```
Skript stáhne každé náhodné číslo přímo z veřejného zdroje a všechny losy i ceny spočítá znovu. GitHub dělá totéž při každé změně.

## Jak to funguje
1. **Náhodu nedáváme my.** Bereme ji z [drand](https://drand.love). Je to veřejný zdroj, který každé 3 sekundy vydá nové číslo. Provozuje ho League of Entropy (Cloudflare, EPFL, Protocol Labs a další).
2. **Na „dobré“ číslo se nedá čekat.** Použije se číslo, které vyjde až po stisku tlačítka (`poslední kolo + 2`).
3. **Los.** Losů bylo 500, čísla 1 až 500. Co už padlo, nehraje:
   `los = losy_ve_hře[ SHA-256(náhoda + ":" + pořadí) mod počet ]`
4. **30 sekund na přihlášení.** Když majitel nepřijde, los se přeskočí.
5. **Cena.** Bere se nové náhodné číslo. Každý zbývající kus má stejnou šanci, takže cena s víc kusy padá častěji:
   `cena = kusy[ SHA-256(nová_náhoda + ":cena:" + pořadí) mod počet_kusů ]`

## Dobré vědět
- Den před párty se změnila pravidla: 500 losů místo 300 a stejná šance pro každý kus místo pro každý druh ceny. Tady byla do 25. prosince 2026 stará pravidla, takže kontrola u některých cen neprávem hlásila chybu. Na webu byla během párty ta správná.
- Seznam se před prvním losováním šestkrát vynuloval. Časy jsou v `zaznam.json` pod `resets`. Potom už nikdy.
- Dvě losování jsou až z 6. listopadu, po párty. Nikdo se nepřihlásil, takže se nic nevyhrálo.
- Co kontrola neukáže: jestli majitel přeskočeného losu byl v sále. To viděli lidé na místě.
