Šajā failā ir trīs atkārtoti izmantojamas veidnes:

Koda skaidrošana trīs līmeņos
Labošana pēc neveiksmīga testa
Jautājumi pirms algoritma
Kā lietot
Nokopē veidni jaunā čatā.
Aizstāj visus {{LAUKUS}} ar savu saturu.
Lauki ar atzīmi (neobligāts) var palikt tukši; tādā gadījumā izdzēs visu rindu.
Katrai jaunai tēmai sāc jaunu čatu, lai vecais konteksts nejauc atbildi.
Uzbūve: LKUIF + piemēri

Katra veidne ir sadalīta piecās daļās un beidzas ar piemēriem.

Daļa	Nozīme	Ko ierakstīt
[L] Loma	Kas MI ir, lai tas uzvestos atbilstoši	Speciālista loma
[K] Konteksts	Kāpēc tas vajadzīgs, kāda vide, kāds kods	Valoda, vide, kods, prasības
[U] Uzdevums	Ko tieši izdarīt	Formulē ar darbības vārdu
[I] Ierobežojumi	Ko drīkst un ko ne	Aizliegumi, robežgadījumi
[F] Formāts	Kādā veidā atbildēt	Kods, saraksts, tabula, valoda
[Piemēri]	Konkrēta ievade un gaidāmā izvade	Viens labs piemērs bieži ir vērtīgāks par trim teikumiem apraksta
Vispārīgie noteikumi
Pārbaudi ar faktisku izpildi. Katru MI apgalvojumu par koda uzvedību pārbaudi, palaižot kodu. Ieliec izvades komandu (print(), console.log() u. tml.) un salīdzini rezultātu ar MI teikto.
Dod tikai to, kas vajadzīgs. Ja labo vienu funkciju, ielīmē tikai to, nevis visu failu.
Prasi tikai izmaiņu. Lūdz atgriezt tikai mainīto daļu, nevis pārrakstītu failu.
Pārbaudi izmaiņas. Pirms saglabāšanas pārbaudi, ka mainīts tikai paredzētais, piemēram, ar git diff.
Neiesniedz nepārbaudītu kodu. MI ģenerētu kodu iesniedz tikai pēc tam, kad testi to apstiprinājuši.
1. Koda skaidrošana trīs līmeņos

Kad lietot: svešs vai aizmirsts kods ir jāsaprot, pirms to maina, labo vai salīdzina ar prasībām.

1.a Pamata uzvedne
text
[L] Tu esi pieredzējis {{PROGRAMMĒŠANAS VALODA}} izstrādātājs un pasniedzējs, kas skaidro
svešu kodu cilvēkam ar līmeni: {{piem., iesācējs / zina citu valodu / pieredzējis}}.

[K] Kods paredzēts tam, lai {{KO KODAM JĀDARA vai "nezinu"}}.
Problēma vai iemesls, kāpēc skaidroju: {{piem., rezultāts dažkārt nepareizs / jāpapildina}} (neobligāts)
Vide: {{piem., valodas versija, ietvars, kā kodu palaiž}}

Kods ({{FAILA NOSAUKUMS}}):
"""
{{IELĪMĒ KODU}}
"""

[U] Paskaidro šo kodu trīs līmeņos:
1) viens teikums: ko dara visa programma;
2) katrai funkcijai: ievade, izvade, viens piemērs ar konkrētām vērtībām;
3) rindas, kuras iesācējs visdrīzāk saprastu nepareizi, un kāpēc.

[I] NEMAINI kodu un nepiedāvā labojumus. Ja kādas vērtības nozīme nav skaidra no koda,
raksti "nav skaidrs" un neizdomā. Īpaši pievērs uzmanību: {{piem., noapaļošana, kārtošana,
atlikuma operators, tukšas kolekcijas, datumi}} (neobligāts)

[F] Atbildi {{VALODA, piem., latviski}}.
1. līmenis: viens teikums.
2. līmenis: tabula ar kolonnām Funkcija | Ievade | Izvade | Piemērs (ievade → izvade).
3. līmenis: saraksts formā "rinda → kāds ir pārpratums → konkrēta ievade, kurā tas redzams".

[Piemēri] Piemērus gaidu formā "{{funkcija(ievade)}} → {{izvade}}".
1.b Padziļināšana (uzdod tajā pašā čatā, ja vajag)
text
Pa rindām: Izskaidro rindu pa rindai funkciju {{FUNKCIJA}}.

Izpildes tabula: Parādi tabulā, kā mainās mainīgie katrā solī, izpildot {{IZSAUKUMS AR KONKRĒTĀM VĒRTĪBĀM}}.
Kolonnas: solis | izteiksme | mainīgo vērtības.

Kas būtu, ja: Kas notiks funkcijā {{FUNKCIJA}} ar {{ROBEŽGADĪJUMS, piem., tukšu sarakstu /
nulli / negatīvu skaitli / ļoti lielu vērtību}}? Dod konkrētu ievadi un rezultātu.

Konkrēts elements: Ko nozīmē {{ELEMENTS, piem., lambda / spread / reduce}} šajā rindā: {{RINDA}}?
1.c Salīdzināšana ar prasībām (tajā pašā čatā)
text
[K] Kodam jāizpilda šīs prasības:
{{IELĪMĒ PRASĪBAS, VĒLAMS NUMURĒTAS}}

[U] Kuras funkcijas šīs prasības neizpilda?

[I] Kodu nemaini. Ja prasība ir divdomīga, norādi visas interpretācijas un katrai savu rezultātu.

[F] Tabula: Prasības nr. | Funkcija | Ievade | Ko kods atgriež | Kas būtu pareizi pēc prasības.

Pēc atbildes: katru tabulas rindu pārbaudi, palaižot kodu ar norādīto ievadi. Tabulā atstāj tikai pārbaudītos gadījumus.

2. Labošana pēc neveiksmīga testa

Kad lietot: tests neiziet, un kļūda jālabo ar minimālu izmaiņu. Vienā čatā labo vienu funkciju.

2.a Pamata uzvedne
text
[L] Tu esi rūpīgs {{PROGRAMMĒŠANAS VALODA}} izstrādātājs, kas labo kļūdas pēc testiem
ar minimālām izmaiņām.

[K] Testi ir patiesības avots, un tos nedrīkst mainīt.
Prasība, kuru funkcijai jāizpilda: {{PRASĪBAS TEKSTS}}

Tests neizdevās:
{{KĻŪDAS RINDA VAI IZVADE NO TERMINĀĻA}}

Funkcija:
"""
{{IELĪMĒ TIKAI ŠO VIENU FUNKCIJU}}
"""
Konstantes vai palīgfunkcijas, ko tā izmanto: {{IELĪMĒ}} (neobligāts)

[U] Paskaidro, kāpēc rezultāts ir {{FAKTISKAIS}}, nevis {{GAIDĪTAIS}}, un dod TIKAI
izlaboto funkciju {{FUNKCIJAS NOSAUKUMS}}.

[I] Nemaini funkcijas nosaukumu un parametrus. Nemaini testus. Nepārraksti citas funkcijas.
Labojums nedrīkst salauzt šos gadījumus, kas jau darbojas: {{IZSAUKUMS → REZULTĀTS}} (neobligāts)
Ja prasība ir divdomīga, jautā, nevis izvēlies pats.

[F] 1) Cēlonis 2–4 teikumos ar aprēķinu soli pa solim.
2) Viens koda bloks tikai ar izlaboto funkciju.
3) Viena rinda: kuriem citiem ievades gadījumiem rezultāts tagad mainīsies.

[Piemēri] Ievadot {{IZSAUKUMS}}, jāiegūst {{GAIDĪTAIS}}.
Papildus: {{IZSAUKUMS}} → {{GAIDĪTAIS}} (neobligāts)

Pēc atbildes:

Ievieto funkciju tieši vecās vietā un palaid visus testus.
Pieraksti, kādu cēloni norādīja modelis un vai labojums izdevās.
Izveido atsevišķu commit vienai funkcijai: git commit -am "Labots {{FUNKCIJA}}: {{ĪSS CĒLONIS}}".
Atkārto ar nākamo neizdevušos testu jaunā čatā.
2.b Variants: precīza izmaiņa pēc jaunas prasības
text
[L] Tu esi {{PROGRAMMĒŠANAS VALODA}} izstrādātājs, kas veic tikai pieprasīto izmaiņu.

[K] Jauna prasība: {{PRASĪBAS TEKSTS}}
"""
{{IELĪMĒ TIKAI SAISTĪTĀS KONSTANTES UN FUNKCIJU}}
"""

[U] Maini funkciju {{FUNKCIJA}} tā, lai {{IZMAIŅA}}. Pievieno {{piem., konstanti NOSAUKUMS = VĒRTĪBA}} (neobligāts)

[I] Nemaini nosaukumus un parametrus. Citas funkcijas un esošo konstanšu vērtības nemaini.

[F] Atgriez TIKAI: 1) jaunās rindas; 2) izmainīto funkciju {{FUNKCIJA}}.

[Piemēri] {{IZSAUKUMS}} → {{GAIDĪTAIS}}; {{IZSAUKUMS}} → {{GAIDĪTAIS}}

Pēc atbildes: ar git diff pārbaudi, ka mainīts tikai paredzētais. Pēc tam pievieno testus jaunajai prasībai un palaid visus testus.

3. Jautājumi pirms algoritma

Kad lietot: jauna funkcija jāveido no cilvēka formulētas prasības, kurā var būt neskaidrības. Uzvedni izmanto trīs soļos: jautājumi, algoritms vārdos, kods.

3.a Jautājumi (kodu vēl neraksta)
text
[L] Tu esi sistēmu analītiķis, kas pirms programmēšanas noskaidro prasības.

[K] Esošais kods, kurā jāiekļauj jaunā funkcija:
"""
{{IELĪMĒ KODU vai "nav"}}
"""
Prasība no {{KAS FORMULĒJA, piem., klients / vadītājs}}: „{{PRASĪBAS TEKSTS}}”
Spēkā esošie noteikumi: {{UZSKAITI vai "skatīt kodu"}} (neobligāts)

[U] NERAKSTI KODU. Vispirms uzdod līdz {{SKAITS, piem., pieciem}} jautājumiem par neskaidriem
nosacījumiem, kas jāprecizē pirms algoritma izstrādes.

[I] Uzdod tikai jautājumus, kuru atbilde maina rezultātu. Neuzdod jautājumus, uz kuriem
atbilde jau ir kodā vai noteikumos. Pēc jautājumiem apstājies un gaidi atbildes.

[F] Numurēts saraksts. Pie katra jautājuma: kāpēc tas ir svarīgs un kādu pieņēmumu tu
izdarītu, ja atbildes nebūtu.

[Piemēri] Jautājuma piemērs: "Vai {{NOSACĪJUMS}} ir iekļauts? Ja jā, {{IZSAUKUMS}} → {{A}};
ja nē → {{B}}."
3.b Algoritms vārdos (pēc atbildēm)
text
[K] Atbildes uz taviem jautājumiem un precizētā specifikācija:
- Funkcija: {{NOSAUKUMS(PARAMETRI AR NOKLUSĒJUMIEM)}}
- {{NOSACĪJUMS 1}}
- {{NOSACĪJUMS 2}}
- {{NOSACĪJUMS 3}} (neobligāts)
- Pieņēmumi un tas, kas NAV jāīsteno: {{piem., ievades validācija, īpaši gadījumi}}

[U] Uzraksti algoritmu vārdos, soli pa solim, un norādi:
1) cik operāciju tas veic atkarībā no ievades lieluma;
2) kuras esošās funkcijas tas izmanto;
3) robežgadījumus ar gaidāmo rezultātu.

[I] Bez koda. Ja esošajā kodā jau ir vajadzīgais aprēķins, izmanto to, nevis raksti jaunu.

[F] Numurēti soļi, tad tabula: Ievade | Gaidāmais | Pamatojums.

[Piemēri] {{IZSAUKUMS}} → {{GAIDĪTAIS}} ({{PAMATOJUMS}})

Pēc atbildes: salīdzini robežgadījumus ar saviem gaidāmajiem rezultātiem. Ja kāds gadījums trūkst vai izskatās nepareizs, lūdz modelim to izskaidrot, pirms apstiprini algoritmu.

3.c Kods pēc apstiprinātā algoritma
text
[U] Uzraksti funkciju {{NOSAUKUMS}} pēc apstiprinātā algoritma.

[I] Izmanto esošās funkcijas {{FUNKCIJAS}} un saglabā parametrus ({{PARAMETRI AR NOKLUSĒJUMIEM}}).
Citas funkcijas nemaini.

[F] Atgriez tikai jauno funkciju un {{piem., atjaunināto eksporta / importa rindu}}.

[Piemēri] Jāizdodas šiem testiem:
{{IZSAUKUMS}} → {{GAIDĪTAIS}}
{{IZSAUKUMS}} → {{GAIDĪTAIS}}

Pēc atbildes:

Pievieno robežgadījumus kā testus.
Palaid visus testus, gan jaunos, gan iepriekšējos.
Izveido commit tikai tad, kad visi testi izdodas.