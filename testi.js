const assert = require("node:assert");
const k = require("./kavejumi.js");
const testi = [
  ["kavetasDienas(10, 13)", () => k.kavetasDienas(10, 13), 3],
  ["kavetasDienas(10, 8)", () => k.kavetasDienas(10, 8), 0],
  ["maksaCenti(4)", () => k.maksaCenti(4), 60],
  ["maksaCenti(3, true)", () => k.maksaCenti(3, true), 22],
  ["maksaCenti(5, true)", () => k.maksaCenti(5, true), 37],
  ["maksaCenti(7, true)", () => k.maksaCenti(7, true), 52],
  ["maksaCenti(40)", () => k.maksaCenti(40), 500],
  ["nedelasDiena(1)", () => k.nedelasDiena(1), 3],
  ["nedelasDiena(0, 0)", () => k.nedelasDiena(0, 0), 6],
  ["topKavetaji([45, 500, 120, 9])", () => k.topKavetaji([45, 500, 120, 9]), [500, 120, 45]],
  ["formatetEur(1234)", () => k.formatetEur(1234), "12,34 €"],
  ["formatetEur(5)", () => k.formatetEur(5), "0,05 €"],
  ["kopsavilkums([])", () => k.kopsavilkums([]), "Nav kavējumu"],
  ["kopsavilkums([45, 120])", () => k.kopsavilkums([45, 120]), "2 kavējumi, kopā 1,65 €"],
  ["formatetEur(-150)", () => k.formatetEur(-150), "-1,50 €"], // Pievienots tests negatīvai summai

  // kavetasDarbaDienas — 2026. gads, pirmaDiena = 3 (1. janvāris ir ceturtdiena), svētdienas: 4., 11., 18. ... diena
  // Termiņš svētdienā pārceļas uz pirmdienu, atdots pirmdienā tāpēc nav kavējuma
  ["kavetasDarbaDienas(4, 5)", () => k.kavetasDarbaDienas(4, 5), 0],
  // Sestdiena (3. diena) tiek ieskaitīta, svētdiena (4. diena) netiek ieskaitīta
  ["kavetasDarbaDienas(2, 4)", () => k.kavetasDarbaDienas(2, 4), 1],
  // Termiņš svētdienā, nākamā diena ir svētki, tāpēc termiņš pārceļas uz 6. dienu
  ["kavetasDarbaDienas(4, 6, 3, [5])", () => k.kavetasDarbaDienas(4, 6, 3, [5]), 0],
  // Dublēti svētki un svētki svētdienā netiek atskaitīti divreiz
  ["kavetasDarbaDienas(0, 4, 3, [1, 1, 4])", () => k.kavetasDarbaDienas(0, 4, 3, [1, 1, 4]), 2],
  // Vienīgā diena intervālā (1. janvāris) ir svētki
  ["kavetasDarbaDienas(0, 1, 3, [1])", () => k.kavetasDarbaDienas(0, 1, 3, [1]), 0],
  // Pilna nedēļa: pirmdiena–sestdiena ieskaitītas, svētdiena ne
  ["kavetasDarbaDienas(4, 11)", () => k.kavetasDarbaDienas(4, 11), 6],
  // Viss gads: 365 dienas − 52 svētdienas
  ["kavetasDarbaDienas(0, 365)", () => k.kavetasDarbaDienas(0, 365), 313],
];
let ok = 0;
for (const [nos, f, gaid] of testi) {
  try { assert.deepStrictEqual(f(), gaid); ok++; console.log("OK  ", nos); }
  catch (e) { console.log("KĻŪDA", nos, "gaidīts", JSON.stringify(gaid), "ir", JSON.stringify(f())); }
}
console.log(`${ok}/${testi.length} testi izdevās`);
process.exitCode = ok === testi.length ? 0 : 1;