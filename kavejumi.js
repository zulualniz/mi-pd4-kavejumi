// Bibliotēkas kavējumu maksa. Autors: iepriekšējais izstrādātājs.
const DIENAS_MAKSA_CENTI = 15;
const MAX_MAKSA_CENTI = 500;
const MAX_STUDENTU_CENTI = 300;

function kavetasDienas(termins, atdots) {
  return Math.max(0, atdots - termins);
}

function maksaCenti(dienas, students = false) {
  let maksa = dienas * DIENAS_MAKSA_CENTI;
  if (students) {
    maksa = Math.floor(maksa / 2);
  }
  const maksimums = students === true ? MAX_STUDENTU_CENTI : MAX_MAKSA_CENTI;
  return Math.min(maksa, maksimums);
}

function nedelasDiena(diena, pirmaDiena = 3) {
  return (((pirmaDiena + diena - 1) % 7) + 7) % 7;
}

function topKavetaji(maksas) {
  return [...maksas].sort((a, b) => b - a).slice(0, 3);
}

function formatetEur(centi) {
  const zime = centi < 0 ? "-" : "";
  const abs = Math.abs(centi);
  const eiro = Math.floor(abs / 100);
  const c = String(abs % 100).padStart(2, "0");
  return `${zime}${eiro},${c} €`;
}

function kopsavilkums(maksas) {
  if (!maksas || maksas.length === 0) {
    return "Nav kavējumu";
  }
  const kopa = maksas.reduce((a, b) => a + b, 0);
  return `${maksas.length} kavējumi, kopā ${formatetEur(kopa)}`;
}

function kavetasDarbaDienas(termins, atdots, pirmaDiena = 3, svetki = []) {
  const slegtasDienas = new Set(svetki);
  const irDarbaDiena = (d) =>
    nedelasDiena(d, pirmaDiena) !== 6 && !slegtasDienas.has(d);

  let efektivsTermins = termins;
  while (!irDarbaDiena(efektivsTermins)) {
    efektivsTermins++;
  }

  if (atdots <= efektivsTermins) {
    return 0;
  }

  let skaits = 0;
  for (let d = efektivsTermins + 1; d <= atdots; d++) {
    if (irDarbaDiena(d)) {
      skaits++;
    }
  }
  return skaits;
}

module.exports = { kavetasDienas, kavetasDarbaDienas, maksaCenti, nedelasDiena, topKavetaji, formatetEur, kopsavilkums };
