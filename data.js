/* Sadržaj komponenti za ploču Uno R3. Sve je nacrt na bosanskom i čeka ispravku autora i provjeru na pravoj ploči. */
window.COMPS = [

/* ---------------------------------------------------------------- LED */
{
  id: "led", name: "LED", icon: "led", time: "10 minuta",
  tagline: "Mala dioda koja svijetli kad kroz nju teče struja.",
  intro: "Mala dioda koja svijetli kad kroz nju teče struja. To je prvo što većina ljudi spoji na Arduino, jer odmah vidiš da radi.",
  pins: "pin 9, GND",
  parts: [
    ["1 × LED", "bilo koje boje"],
    ["1 × otpornik 220 Ω", "trake: crvena, crvena, smeđa, zlatna"],
    ["2 × žica", "jedna za pin 9, jedna za GND"],
    ["1 × breadboard", "ploča s rupicama za spajanje bez lemljenja"],
    ["Arduino Uno R3 + USB kabl", "kabl priključi tek na kraju"]
  ],
  legs: [
    { cls: "plus", title: "+ Anoda: duža nožica", text: "Ova nožica ide prema pinu ploče, preko otpornika." },
    { cls: "minus", title: "− Katoda: kraća nožica", text: "Na ovoj strani kućište LED-a ima ravan rub. Ova nožica ide na GND." }
  ],
  diagram: {
    type: "bb", layout: "above",
    parts: [
      { kind: "led", step: 1, cathode: [3, "g"], anode: [4, "g"], dir: -1 },
      { kind: "resistor", step: 2, a: [4, "i"], b: [8, "i"] }
    ],
    wires: [
      { step: 3, from: "GND", to: [3, "j"], color: "#2B3035", level: 0 },
      { step: 4, from: "D9", to: [8, "j"], color: "#E5A800", level: 1 }
    ]
  },
  steps: [
    ["Stavi LED", "Kraća nožica (−) u kolonu 3, duža (+) u kolonu 4, red g."],
    ["Stavi otpornik", "Jedan kraj u kolonu 4, drugi u kolonu 8, red i. Smjer nije bitan."],
    ["Žica na GND", "Jedan kraj u kolonu 3, red j. Drugi kraj u GND pin ploče (pored pina 13)."],
    ["Žica na pin 9", "Jedan kraj u kolonu 8, red j. Drugi kraj u pin 9 ploče."]
  ],
  table: [
    ["Pin 9", "kolona 8, red j, pa preko otpornika do duže nožice LED-a (+)"],
    ["Kraća nožica LED-a (−)", "kolona 3, red j, pa žicom na GND"]
  ],
  codeTitle: "Kod: treptanje", codeSub: "LED se pali jednu sekundu i gasi jednu sekundu.",
  code: `// LED spojen preko otpornika na pin 9
const int LED_PIN = 9;

void setup() {
  pinMode(LED_PIN, OUTPUT);   // pin 9 šalje struju van
}

void loop() {
  digitalWrite(LED_PIN, HIGH); // pin daje 5 V, LED svijetli
  delay(1000);                 // čekaj 1000 ms
  digitalWrite(LED_PIN, LOW);  // pin daje 0 V, LED je ugašen
  delay(1000);
}`,
  explain: [
    ["setup()", "se izvrši jednom, kad se ploča uključi."],
    ["loop()", "se ponavlja bez prestanka."],
    ["delay(1000)", "čeka 1000 milisekundi, to je 1 sekunda."]
  ],
  mistakesTitle: "Ako ne svijetli",
  mistakes: [
    ["b", "Ne svijetli, ali ništa se ne kvari", "LED je okrenut naopako", "Sve je spojeno, a LED ostaje ugašen.", "Zamijeni nožice: duža (+) ide prema otporniku i pinu 9."],
    ["a", "Opasno za LED", "Nema otpornika", "LED jako sija pa pregori, ili ploča postane vruća.", "Odmah isključi USB i dodaj otpornik od 220 Ω. Pin Uno-a preporučeno daje do 20 mA."],
    ["b", "Ne svijetli", "Dijelovi nisu u istoj koloni", "Sve izgleda dobro, a LED je ugašen.", "LED i otpornik moraju dijeliti kolonu 4, a žica pina 9 i otpornik kolonu 8."],
    ["b", "Ne svijetli", "Žica nije u pinu 9", "Kod je poslan, ali LED miruje.", "Kod koristi pin 9. Ako je žica u 10 ili 8, promijeni broj u kodu ili žicu."],
    ["c", "Kod se ne šalje", "Izabrana pogrešna ploča", "Arduino IDE javlja grešku pri slanju.", "U Arduino IDE izaberi Tools › Board › Arduino Uno, i ispravan port."]
  ],
  basics: { widget: "ledcalc", title: "Zašto treba otpornik", sub: "Voda u cijevi je dobra slika za struju.", cards: true }
},

/* ---------------------------------------------------------------- TASTER */
{
  id: "taster", name: "Taster", icon: "button", time: "15 minuta",
  tagline: "Dugme koje Arduinu javlja da li je pritisnuto.",
  intro: "Taster je najjednostavniji ulaz. Kad ga pritisneš, Arduino to pročita i može nešto uraditi, npr. upaliti LED na samoj ploči.",
  pins: "pin 2, GND",
  parts: [
    ["1 × taster", "malo dugme s četiri nožice"],
    ["2 × žica", "jedna za pin 2, jedna za GND"],
    ["1 × breadboard", "taster ide preko srednjeg procjepa"],
    ["Arduino Uno R3 + USB kabl", "LED na ploči (pin 13) koristimo kao svjetlo, pa ne treba dodatni LED"]
  ],
  legs: [
    { cls: "plus", title: "Četiri nožice, dva para", text: "Dvije nožice na istoj strani su uvijek spojene. Pritisak spaja gornji par s donjim." },
    { cls: "minus", title: "Preko procjepa", text: "Taster ide preko srednjeg procjepa breadboarda, da gornje i donje nožice ne budu već spojene." }
  ],
  diagram: {
    type: "bb", layout: "above",
    parts: [ { kind: "button", step: 1, cols: [8, 10] } ],
    wires: [
      { step: 2, from: "D2", to: [10, "c"], color: "#3DA5F4", route: "right" },
      { step: 3, from: "GND", to: [8, "j"], color: "#2B3035", level: 0 }
    ]
  },
  steps: [
    ["Stavi taster", "Preko procjepa: nožice u kolone 8 i 10, u redove e (gore) i f (dolje)."],
    ["Žica na pin 2", "Jedan kraj u kolonu 10, red c (gornja polovina). Drugi kraj u pin 2 ploče. Žica ide uz desnu ivicu."],
    ["Žica na GND", "Jedan kraj u kolonu 8, red j (donja polovina). Drugi kraj u GND pin ploče (pored pina 13)."]
  ],
  table: [
    ["Pin 2", "kolona 10, red c, gornji par nožica tastera"],
    ["GND", "kolona 8, red j, donji par nožica tastera"]
  ],
  codeTitle: "Kod: taster pali LED na ploči", codeSub: "Dok držiš taster, svijetli mala LED oznaka L na ploči (pin 13).",
  code: `// Taster na pinu 2, LED na ploči (pin 13)
const int TASTER_PIN = 2;
const int LED_PIN = 13;

void setup() {
  pinMode(TASTER_PIN, INPUT_PULLUP); // unutrašnji otpornik drži pin na HIGH
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int stanje = digitalRead(TASTER_PIN);
  if (stanje == LOW) {               // LOW znači: taster je pritisnut
    digitalWrite(LED_PIN, HIGH);
  } else {
    digitalWrite(LED_PIN, LOW);
  }
}`,
  explain: [
    ["INPUT_PULLUP", "uključuje otpornik unutar ploče, pa ti ne treba vanjski."],
    ["digitalRead()", "čita pin: HIGH (1) ili LOW (0)."],
    ["stanje == LOW", "ovdje je pritisnut taster, jer ga spajamo na GND."]
  ],
  mistakesTitle: "Ako ne reaguje",
  mistakes: [
    ["b", "Ne reaguje nikad", "Taster nije preko procjepa", "LED na ploči nikad ne svijetli, ili svijetli stalno.", "Nožice moraju biti po dvije u gornjoj i dvije u donjoj polovini breadboarda."],
    ["b", "Ne reaguje", "Taster je okrenut za 90°", "Sve izgleda ispravno, a LED ne reaguje.", "Okreni taster za četvrt kruga. Nožice su spojene u parove samo u jednom smjeru."],
    ["b", "Radi obrnuto", "Čekaš HIGH umjesto LOW", "LED svijetli kad NE pritišćeš taster.", "Uz INPUT_PULLUP pritisnut taster čita LOW. Provjeri uslov u kodu."],
    ["a", "Čudno ponašanje", "Pin bez pull-up otpornika", "LED treperi sama, a pritisak ne mijenja mnogo.", "Koristi pinMode(TASTER_PIN, INPUT_PULLUP), ne samo INPUT."],
    ["c", "Kod se ne šalje", "Izabrana pogrešna ploča", "Arduino IDE javlja grešku pri slanju.", "U Arduino IDE izaberi Tools › Board › Arduino Uno, i ispravan port."]
  ],
  basics: {
    widget: "tasterdemo", title: "Zašto INPUT_PULLUP", sub: "Pritisni dugme ispod i vidi šta pin čita.",
    cards: [
      ["v1", "Pin bez veze", "Pin koji nije ni na šta spojen „lebdi“ i čita nasumično."],
      ["v2", "Pull-up otpornik", "Mali otpornik unutar ploče drži pin na HIGH kad taster nije pritisnut."],
      ["v3", "Pritisak", "Taster spaja pin s GND, pa pin čita LOW."]
    ]
  }
},

/* ---------------------------------------------------------------- POTENCIOMETAR */
{
  id: "potenciometar", name: "Potenciometar", icon: "pot", time: "15 minuta",
  tagline: "Dugme koje se okreće i daje broj od 0 do 1023.",
  intro: "Potenciometar je promjenjivi otpornik. Dok ga okrećeš, Arduino čita broj koji se mijenja, pa ga možeš koristiti kao regulator jačine ili brzine.",
  pins: "5 V, A0, GND",
  parts: [
    ["1 × potenciometar", "tri nožice u redu"],
    ["3 × žica", "5 V, GND i A0"],
    ["1 × breadboard", "nožice u tri susjedne kolone"],
    ["Arduino Uno R3 + USB kabl", "čitanje gledaš u Serial Monitoru"]
  ],
  legs: [
    { cls: "plus", title: "Krajnje nožice", text: "Jedna ide na 5 V, druga na GND. Koja je koja, nije bitno; zamjena samo okrene smjer." },
    { cls: "minus", title: "Srednja nožica", text: "To je klizač. Daje napon od 0 do 5 V i ide na pin A0." }
  ],
  diagram: {
    type: "bb", layout: "below",
    parts: [ { kind: "pot", step: 1, cols: [4, 5, 6], row: "c" } ],
    wires: [
      { step: 2, from: "V5", to: [4, "a"], color: "#D0342C", level: 0 },
      { step: 3, from: "GNDp", to: [6, "a"], color: "#2B3035", level: 1 },
      { step: 4, from: "A0", to: [5, "a"], color: "#2BB673", level: 2 }
    ]
  },
  steps: [
    ["Stavi potenciometar", "Tri nožice u kolone 4, 5 i 6, red c."],
    ["Žica na 5 V", "Jedan kraj u kolonu 4, red a. Drugi kraj u pin 5V (donja strana ploče)."],
    ["Žica na GND", "Jedan kraj u kolonu 6, red a. Drugi kraj u GND pin pored 5V."],
    ["Žica na A0", "Jedan kraj u kolonu 5, red a (srednja nožica). Drugi kraj u pin A0."]
  ],
  table: [
    ["Lijeva nožica (kolona 4)", "5 V"],
    ["Srednja nožica (kolona 5)", "A0"],
    ["Desna nožica (kolona 6)", "GND"]
  ],
  codeTitle: "Kod: čitanje potenciometra", codeSub: "Otvori Serial Monitor (brzina 9600) i okreći dugme.",
  code: `// Potenciometar na pinu A0
const int POT_PIN = A0;

void setup() {
  Serial.begin(9600);          // otvori vezu s računarom
}

void loop() {
  int vrijednost = analogRead(POT_PIN);       // broj od 0 do 1023
  float napon = vrijednost * 5.0 / 1023.0;    // preračunaj u volte
  Serial.print("Vrijednost: ");
  Serial.print(vrijednost);
  Serial.print("   Napon: ");
  Serial.print(napon);
  Serial.println(" V");
  delay(200);
}`,
  explain: [
    ["analogRead()", "pretvara napon od 0 do 5 V u broj od 0 do 1023."],
    ["Serial.print()", "šalje tekst u Serial Monitor na računaru."],
    ["delay(200)", "čeka 0,2 sekunde, da se ispis može pročitati."]
  ],
  mistakesTitle: "Ako broj ne reaguje",
  mistakes: [
    ["b", "Uvijek 0 ili 1023", "Srednja nožica nije na A0", "Broj se ne mijenja dok okrećeš.", "Na A0 mora ići srednja nožica (kolona 5), ne krajnja."],
    ["b", "Radi obrnuto", "5 V i GND su zamijenjeni", "Broj raste kad okreneš ulijevo.", "Nije kvar. Zamijeni žice 5 V i GND ako ti smeta smjer."],
    ["b", "Ništa se ne vidi", "Žica je na digitalnom pinu", "Serial Monitor pokazuje 0 ili besmislene brojeve.", "Za potenciometar koristi analogni pin A0 na donjoj strani ploče."],
    ["c", "Serial Monitor je prazan", "Pogrešna brzina ili port", "Prozor je prazan ili pokazuje čudne znakove.", "Brzina u Serial Monitoru mora biti 9600, kao u kodu. Provjeri i port."],
    ["c", "Kod se ne šalje", "Izabrana pogrešna ploča", "Arduino IDE javlja grešku pri slanju.", "U Arduino IDE izaberi Tools › Board › Arduino Uno, i ispravan port."]
  ],
  basics: {
    widget: "potdemo", title: "Kako potenciometar daje napon", sub: "Pomjeri klizač i vidi broj koji Arduino čita.",
    cards: [
      ["v1", "Dijeli napon", "Potenciometar dijeli 5 V na dva dijela, kao dva otpornika."],
      ["v2", "Klizač", "Srednja nožica uzima dio napona, od 0 do 5 V."],
      ["v3", "Broj", "Arduino taj napon pretvori u broj od 0 do 1023."]
    ]
  }
},

/* ---------------------------------------------------------------- SERVO */
{
  id: "servo", name: "Servo motor", icon: "servo", time: "15 minuta",
  tagline: "Motor koji se zaustavi na tačno određenom uglu.",
  intro: "Servo se ne vrti stalno. Kažeš mu ugao od 0 do 180 stepeni, a on se postavi na to mjesto i drži ga. Koristi se za ruke robota, kapije i slično.",
  pins: "pin 9, 5 V, GND",
  parts: [
    ["1 × mali servo", "s kracima (rukom) na osovini"],
    ["3 × žica", "muško-muško, jer servo kabl ima ženski konektor"],
    ["Arduino Uno R3 + USB kabl", "mali servo radi s 5 V pina ploče"]
  ],
  legs: [
    { cls: "plus", title: "Tri žice servoa", text: "Smeđa ili crna ide na GND. Crvena na 5 V. Narandžasta ili žuta je signal i ide na pin 9." },
    { cls: "minus", title: "Pazi na redoslijed", text: "Zamijenjeni 5 V i GND mogu oštetiti servo. Provjeri boje prije nego priključiš USB." }
  ],
  diagram: {
    type: "map", title: "SERVO", caption: "Servo sa strane žica",
    items: [
      { label: "Smeđa / crna", color: "#7a4a21", dest: "GND", step: 1 },
      { label: "Crvena", color: "#D0342C", dest: "5 V", step: 2 },
      { label: "Narandžasta / žuta", color: "#F08A24", dest: "Pin 9", step: 3 }
    ]
  },
  steps: [
    ["Žica na GND", "Smeđu ili crnu žicu servoa spoji na GND pin ploče."],
    ["Žica na 5 V", "Crvenu žicu spoji na pin 5V (donja strana ploče)."],
    ["Žica na pin 9", "Narandžastu ili žutu žicu spoji na pin 9."]
  ],
  table: [
    ["Smeđa / crna", "GND"],
    ["Crvena", "5 V"],
    ["Narandžasta / žuta", "Pin 9"]
  ],
  codeTitle: "Kod: servo ide na tri položaja", codeSub: "Servo se postavi na 0°, 90° i 180°, svaki put čeka jednu sekundu.",
  code: `#include <Servo.h>

Servo servo;
const int SERVO_PIN = 9;

void setup() {
  servo.attach(SERVO_PIN);  // reci biblioteci gdje je signal
}

void loop() {
  servo.write(0);    // ugao 0°
  delay(1000);
  servo.write(90);   // ugao 90°
  delay(1000);
  servo.write(180);  // ugao 180°
  delay(1000);
}`,
  explain: [
    ["#include <Servo.h>", "dodaje biblioteku za servo, dolazi uz Arduino IDE."],
    ["servo.attach(9)", "kaže na kojem pinu je signalna žica."],
    ["servo.write(90)", "postavi servo na ugao 90 stepeni."]
  ],
  mistakesTitle: "Ako se servo ne miče",
  mistakes: [
    ["a", "Opasno za servo", "5 V i GND su zamijenjeni", "Servo se ne miče, ili postane vruć.", "Odmah isključi USB. Crvena ide na 5 V, smeđa ili crna na GND."],
    ["b", "Ne miče se", "Signalna žica nije na pinu 9", "Kod je poslan, a servo miruje.", "Provjeri da je narandžasta ili žuta žica u pinu 9, kao u kodu."],
    ["b", "Drhti ili se ploča resetuje", "Premalo struje", "Servo drhti, a ploča se sama restartuje.", "Spoji samo jedan mali servo na 5 V ploče. Za više ili jače servo-e treba posebno napajanje."],
    ["c", "Kod se ne prevodi", "Fali #include <Servo.h>", "Arduino IDE javlja da 'Servo' nije prepoznat.", "Dodaj prvi red #include <Servo.h> na početak koda."],
    ["c", "Kod se ne šalje", "Izabrana pogrešna ploča", "Arduino IDE javlja grešku pri slanju.", "U Arduino IDE izaberi Tools › Board › Arduino Uno, i ispravan port."]
  ],
  basics: {
    widget: "servodemo", title: "Kako servo zna ugao", sub: "Pomjeri klizač i vidi kako bi se servo postavio.",
    cards: [
      ["v1", "Naredba", "Ti kažeš ugao od 0 do 180 stepeni."],
      ["v2", "Signal", "Arduino šalje servo-u kratke impulse, a dužina impulsa određuje ugao."],
      ["v3", "Držanje", "Servo se sam postavi i drži položaj, čak i ako ga neko gurne."]
    ]
  }
},

/* ---------------------------------------------------------------- LCD */
{
  id: "lcd", name: "LCD ekran", icon: "lcd", time: "30 minuta",
  tagline: "Ekran s dva reda po 16 znakova za ispis teksta.",
  intro: "LCD pokazuje tekst i brojeve bez računara. Ima mnogo pinova, pa ga spajaj po grupama i provjeri svaku grupu prije sljedeće.",
  pins: "pinovi 12, 11, 5, 4, 3, 2, 5 V, GND",
  parts: [
    ["1 × LCD 16×2", "s 16 nožica"],
    ["1 × potenciometar", "za kontrast ekrana"],
    ["1 × otpornik 220 Ω", "za pozadinsko svjetlo"],
    ["Oko 15 žica", "za sve veze iz tabele"],
    ["1 × breadboard", "LCD i potenciometar idu na njega"],
    ["Arduino Uno R3 + USB kabl", "ekran dobija struju sa ploče"]
  ],
  legs: [
    { cls: "plus", title: "16 nožica, jedna po jedna", text: "Nožice su numerisane od 1 do 16. Na modulu provjeri oznake 1 i 16 prije nego išta spojiš." },
    { cls: "minus", title: "Kontrast", text: "Potenciometar na pinu 3 (V0) određuje koliko se tekst vidi. Dok ga ne zavrtiš, ekran može izgledati prazno." }
  ],
  diagram: {
    type: "map", title: "LCD 16×2", caption: "Nožice ekrana i kuda idu",
    items: [
      { label: "1  VSS", color: "#2B3035", dest: "GND", step: 1 },
      { label: "2  VDD", color: "#D0342C", dest: "5 V", step: 1 },
      { label: "3  V0 (kontrast)", color: "#9B6BD6", dest: "Srednja nožica potenciometra", step: 2 },
      { label: "4  RS", color: "#3DA5F4", dest: "Pin 12", step: 3 },
      { label: "5  RW", color: "#2B3035", dest: "GND", step: 3 },
      { label: "6  E", color: "#2BB673", dest: "Pin 11", step: 3 },
      { label: "7–10  D0–D3", color: "#9aa3a9", dest: "Ne spajaš", step: 0, dashed: true },
      { label: "11  D4", color: "#F08A24", dest: "Pin 5", step: 4 },
      { label: "12  D5", color: "#E5A800", dest: "Pin 4", step: 4 },
      { label: "13  D6", color: "#FF6B5E", dest: "Pin 3", step: 4 },
      { label: "14  D7", color: "#7a4a21", dest: "Pin 2", step: 4 },
      { label: "15  A (svjetlo +)", color: "#D0342C", dest: "5 V preko otpornika 220 Ω", step: 5 },
      { label: "16  K (svjetlo −)", color: "#2B3035", dest: "GND", step: 5 }
    ],
    extra: "Krajevi potenciometra idu na 5 V i GND."
  },
  steps: [
    ["Napajanje", "Pin 1 na GND, pin 2 na 5 V."],
    ["Kontrast", "Potenciometar: jedan kraj na 5 V, drugi na GND, srednja nožica na pin 3 ekrana."],
    ["Upravljanje", "Pin 4 na pin 12, pin 5 na GND, pin 6 na pin 11."],
    ["Podaci", "Pinovi 11, 12, 13 i 14 ekrana na pinove 5, 4, 3 i 2 ploče."],
    ["Pozadinsko svjetlo", "Pin 15 na 5 V preko otpornika 220 Ω, pin 16 na GND."]
  ],
  table: [
    ["VSS (1)", "GND"], ["VDD (2)", "5 V"], ["V0 (3)", "srednja nožica potenciometra"],
    ["RS (4)", "pin 12"], ["RW (5)", "GND"], ["E (6)", "pin 11"],
    ["D4 (11)", "pin 5"], ["D5 (12)", "pin 4"], ["D6 (13)", "pin 3"], ["D7 (14)", "pin 2"],
    ["A (15)", "5 V preko 220 Ω"], ["K (16)", "GND"]
  ],
  codeTitle: "Kod: Zdravo, STEM!", codeSub: "Gornji red piše tekst, donji pokazuje koliko sekundi radi ploča.",
  code: `#include <LiquidCrystal.h>

// redoslijed: RS, E, D4, D5, D6, D7
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);

void setup() {
  lcd.begin(16, 2);          // ekran ima 16 kolona i 2 reda
  lcd.print("Zdravo, STEM!");  // piše u gornji red
}

void loop() {
  lcd.setCursor(0, 1);       // kolona 0, drugi red
  lcd.print(millis() / 1000); // sekunde od uključenja
  lcd.print(" s");
}`,
  explain: [
    ["LiquidCrystal lcd(...)", "kaže biblioteci na koje pinove je ekran spojen."],
    ["lcd.setCursor(0, 1)", "postavlja kursor: prvi broj je kolona, drugi red."],
    ["lcd.print()", "ispisuje tekst ili broj od kursora nadalje."]
  ],
  mistakesTitle: "Ako ekran ne pokazuje tekst",
  mistakes: [
    ["b", "Samo kvadratići", "Kontrast nije podešen", "Gornji red pun tamnih kvadratića ili ekran prazan.", "Polako okreni potenciometar na V0 dok se tekst ne pojavi."],
    ["b", "Svjetlo je upaljeno, tekst se ne vidi", "RW nije na GND ili je pogrešan kontrast", "Ekran je osvijetljen, ali bez teksta.", "Provjeri pin 5 (RW) na GND i okreni potenciometar."],
    ["b", "Čudni znakovi", "Pomiješani pinovi podataka", "Ispisuju se nasumični znakovi.", "Provjeri D4 do D7 (11 do 14) i redoslijed u LiquidCrystal lcd(12, 11, 5, 4, 3, 2)."],
    ["b", "Pozadina ne svijetli", "Nožice A i K", "Ekran je taman, a tekst se ipak vidi pod svjetlom.", "Pin 15 (A) ide na 5 V preko 220 Ω, pin 16 (K) na GND."],
    ["a", "Opasno za ekran", "Nema otpornika za svjetlo", "Ekran postane vruć ili svjetlo pregori.", "Odmah isključi USB. Pin 15 uvijek ide preko otpornika 220 Ω."]
  ],
  basics: {
    widget: "lcddemo", title: "Kako se tekst piše na ekran", sub: "Upiši tekst za oba reda (najviše 16 znakova) i vidi kod.",
    cards: [
      ["v1", "Dva reda", "Ekran ima 2 reda po 16 znakova, ukupno 32."],
      ["v2", "Kursor", "setCursor(kolona, red) bira gdje počinje tekst."],
      ["v3", "Ispis", "print() piše tekst od mjesta kursora."]
    ]
  }
}
];
