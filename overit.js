// Ověření všech losování z příkazové řádky (Node 18+):
//   node overit.js               záznam z webu
//   node overit.js zaznam.json   záznam uložený v tomhle repozitáři (funguje, i kdyby web skončil)
// Ke každému losování stáhne kolo drand přímo od drand a vše přepočítá. Když něco nesedí, skončí chybou.
const fs = require("fs"), path = require("path");
const L = require("./losovani-core.js");
const ZDROJ = process.argv[2] || "https://opat-irl.cz";
const mojeLosy = require("./losy.json").poradi;
(async () => {
  let log, poradi = mojeLosy;
  if (/^https?:/.test(ZDROJ)) {
    const web = ZDROJ.replace(/\/$/, "");
    log = (await (await fetch(web + "/api/draw")).json()).log;
    poradi = (await (await fetch(web + "/losy.json")).json()).poradi;
    if (JSON.stringify(poradi) !== JSON.stringify(mojeLosy)) { console.log("POZOR: čísla losů na webu se liší od losy.json v tomhle repozitáři!"); process.exitCode = 1; }
  } else log = JSON.parse(fs.readFileSync(path.resolve(ZDROJ), "utf8")).log;
  if (!log.length) return console.log("Zatím se nic nelosovalo.");
  const res = await L.verify(log, poradi, ["https://drand.cloudflare.com", "https://api.drand.sh"]);
  res.forEach((r, i) => {
    const e = log[i], co = e.stav === "tady" ? " · cena: " + (e.prize || "ceny došly") : e.stav === "pryc" ? " · skip" : " · čeká";
    console.log(`${r.ok ? "OK " : "CHYBA"} ${e.no}. los ${e.number}${co} · kolo drand #${e.round}${e.prizeRound ? " / #" + e.prizeRound : ""}${r.ok ? "" : " · " + r.why}`);
  });
  const ok = res.every(r => r.ok);
  console.log(ok ? `\nVšech ${res.length} losování sedí.` : "\nNěco nesedí!");
  if (!ok) process.exitCode = 1;
})();
