// Zbiór zadań rachunkowych z miernictwa: grupy według typu. Każde zadanie z działów trafia do dokładnie jednej grupy (pilnuje tego tools/test_app.cjs).
(() => {
const r = String.raw, G = (t, o, m, z) => ({ t, o, m, z: z.split(' ').map(k => 'mier-' + k) });
BAZA.zbior = Object.assign(BAZA.zbior || {}, { mier: [
  G('Jednostki, przedrostki, ppm', 'Zamiana jednostek, zgodność wyników, procenty i ppm', ['Zapisz wartość jako zwykłą liczbę.', 'Procent: razy 100. Promil: razy 1000. Ppm: razy milion.', 'Sprawdź, czy wynik ma sensowną wielkość.'], 'pod-20 pod-21 wzo-20 wzo-21 wzo-22 wzo-23'),
  G('Zaokrąglanie i zapis wyniku', 'Cyfry znaczące i poprawny zapis z niepewnością', ['Niepewność: dwie cyfry znaczące, w górę.', 'Wynik: do tego samego miejsca, zwyczajnie.', 'Dopisz jednostkę.'], 'ble-01 ble-02 ble-03'),
  G('Niepewność jednego miernika', 'Klasa, procent odczytu i cyfry, typ A i B', ['Policz granicę błędu z danych miernika.', r`Podziel przez $\sqrt3$: masz niepewność standardową.`, 'Pomnóż przez 2: masz rozszerzoną.'], 'ble-04 ble-06 ble-07 ble-20 ble-21 ble-29 ble-08 ble-27 ble-28'),
  G('Niepewność wyniku z wzoru', 'Pomiary pośrednie: rezystancja, moc, mostek, metoda różnicowa', ['Suma lub różnica: składaj niepewności bezwzględne.', 'Iloczyn lub iloraz: składaj względne.', 'Inny wzór: policz pochodne.', 'Na końcu pomnóż przez k i zaokrąglij.'], 'ble-05 ble-09 ble-22 ble-23 ble-24 ble-25 ble-26'),
  G('Decybele', 'dB, dBm, tory ze wzmacniaczami', ['Moc: 10 log, napięcie: 20 log.', 'Moc wejściową zamień na dBm.', 'Dodaj wzmocnienia, odejmij tłumienia.', 'Zamień z powrotem na waty.'], 'db-24 db-02 db-04 db-06 db-05 db-01 db-20 db-03 db-21 db-22 db-23'),
  G('Prawa Ohma i Kirchhoffa, dzielniki', 'Rezystancja zastępcza, dzielnik napięcia i prądu', ['Zaznacz, co jest szeregowo, a co równolegle.', 'Zwijaj układ od końca najdalszego od zacisków.', 'Policz prąd źródła, a potem wracaj do środka.'], 'dc-05 dc-01 dc-09 dc-21 dc-20 dc-24 dc-02 dc-07 dc-27'),
  G('Thevenin i Norton', 'Źródła zastępcze i dopasowanie', [r`$U_T$: napięcie na otwartych zaciskach.`, r`$R_T$: zewrzyj źródła napięcia, rozewrzyj prądu i policz opór.`, r`$I_N=\frac{U_T}{R_T}$.`], 'dc-03 dc-04 dc-10 dc-11 dc-26 dc-25'),
  G('Obwody z dwoma źródłami', 'Metoda węzłowa, oczkowa i superpozycja', ['Przyjmij dolny węzeł jako 0 V.', 'Napisz sumę prądów w górnym węźle.', 'Policz potencjał, a potem prądy.', 'Ujemny prąd płynie po prostu w drugą stronę.'], 'dc-22 dc-23 dc-06 dc-12'),
  G('Wpływ miernika i poprawki', 'Błąd metody woltomierza i amperomierza, rozszerzanie zakresu', [r`Policz $R_{ab}$ widziane z zacisków miernika.`, r`Woltomierz: poprawka $U\frac{R_{ab}}{R_V}$. Amperomierz: $I\frac{R_A}{R_{ab}}$.`, 'Dodaj poprawkę do wskazania i podaj niepewność.'], 'dc-08 pom-01 pom-03 pom-02 pom-04 pom-13 pom-05 pom-10 dc-13 pom-12'),
  G('Pomiar rezystancji', 'Metoda techniczna, porównawcza i mostek', [r`Sprawdź, gdzie stoi woltomierz: wprost na $R_x$ czy przed amperomierzem.`, 'Odejmij to, co mierzy się dodatkowo: prąd woltomierza albo napięcie amperomierza.', 'W mostku porównaj iloczyny przeciwległych ramion.'], 'pom-06 pom-07 pom-08 pom-09 pom-11'),
  G('Wartość średnia i skuteczna', 'RMS, współczynnik kształtu, harmoniczne', ['Podnieś do kwadratu.', 'Policz średnią za okres.', 'Wyciągnij pierwiastek.', 'Przy sumie składników dodawaj kwadraty wartości skutecznych.'], 'teo-40 teo-41 teo-42 teo-45 teo-43 teo-44'),
  G('Przetworniki A/C i C/A', 'Kwant, liczba bitów, dynamika, czas przetwarzania', [r`$q=\frac{U_{FS}}{2^n}$.`, 'Kod to napięcie podzielone przez kwant.', r`Liczbę bitów dobierz tak, żeby $2^n$ było nie mniejsze od potrzebnej liczby poziomów.`], 'prz-01 prz-02 prz-03 prz-04 prz-05 prz-07 prz-08 prz-06'),
  G('Oscyloskop i przesunięcie fazowe', 'Odczyt z ekranu, sonda, czas narostu', ['Policz działki.', 'Pomnóż przez V/dz albo s/dz.', r`$f=\frac1T$, $\varphi=360^\circ\cdot\frac\tau T$.`], 'osc-01 osc-06 osc-02 osc-05 osc-03 osc-04'),
  G('Impedancja', 'Reaktancje, metoda trzech woltomierzy, mostek Wiena', [r`Policz reaktancje i $X=X_L-X_C$.`, r`$|Z|=\sqrt{R^2+X^2}$.`, r`$I=\frac U{|Z|}$.`], 'moc-01 moc-02 moc-07 moc-06 moc-08'),
  G('Moc czynna, bierna i pozorna', 'Układy RLC, kompensacja, pomiar mocy', ['Policz prąd.', r`$P=I^2R$, $Q=I^2X$, $S=UI$.`, r`Sprawdź: $S^2=P^2+Q^2$.`], 'moc-03 moc-05 moc-04 moc-09 sys-03'),
  G('Pętla prądowa 4–20 mA', 'Przeliczanie prądu na wielkość mierzoną', ['Odejmij 4 mA.', 'Podziel przez 16 mA.', 'Pomnóż przez szerokość zakresu i dodaj początek.'], 'sys-01 sys-02')
] });
// Wyjaśnienia do zadań ze starszych plików (nowsze mają pole wyj przy zadaniu)
BAZA.wyj = Object.assign(BAZA.wyj || {}, {
  'mier-ble-01': 'Cyfry znaczące liczysz od pierwszej różnej od zera. Zera z przodu tylko pokazują, gdzie jest przecinek, a zera na końcu 48 300 tylko trzymają rząd wielkości.',
  'mier-ble-02': 'Procent zamieniasz na omy, bo w zapisie wartość i niepewność mają tę samą jednostkę. Niepewność zaokrąglasz w górę, żeby nie udawać, że pomiar jest lepszy, niż był.',
  'mier-ble-03': 'Najpierw zaokrąglasz niepewność, a dopiero ona mówi, gdzie urwać wynik. Skoro nie jesteś pewien dwudziestu kilku mikrofaradów, to dziesiąte części nic nie znaczą.',
  'mier-ble-04': r`Miernik gwarantuje tylko granice, a w środku każda wartość jest tak samo możliwa. Taki rozkład jednostajny ma odchylenie standardowe $\frac{\Delta}{\sqrt3}$.`,
  'mier-ble-05': r`Pochodna mocy po napięciu to prąd, a po prądzie napięcie. Mówią one, jak mocno błąd każdego składnika przenosi się na wynik. Skrótem: $u_r=\sqrt{1\%^2+0{,}5\%^2}\approx1{,}12\%$ z 20 W, czyli to samo.`,
  'mier-ble-06': 'Klasa odnosi się do zakresu, więc 0,5 V dostajesz przy każdym wskazaniu. Przy 40 V to 1,25%, a przy 100 V tylko 0,5%.',
  'mier-ble-07': 'Wyświetlacz 12,00 ma ostatnie miejsce warte 0,01 V, więc 2 cyfry to 0,02 V. Część procentowa rośnie z odczytem, a część w cyfrach jest stała dla danego zakresu.',
  'mier-ble-08': r`Dzielisz przez $n(n-1)$, bo pytanie dotyczy średniej, a nie pojedynczego pomiaru. Średnia jest pewniejsza od jednego odczytu o czynnik $\sqrt n$.`,
  'mier-ble-09': 'Przy dzieleniu składasz niepewności względne, ale przez kwadraty, a nie zwykłe dodawanie. Mała szansa, że oba błędy naraz będą największe i w niekorzystną stronę, dlatego wychodzi 5%, a nie 7%.',
  'mier-db-01': r`Decybele możesz dodać, bo każdy wzmacniacz najpierw przeliczyłeś właściwym wzorem: moc przez 10 log, napięcie przez 20 log. Na końcu 36 dB to jedna liczba, ale dwa różne stosunki: mocy i napięć. Zakłada to jednakowe rezystancje w torze.`,
  'mier-db-02': 'Rozkładasz 46 na 30 + 10 + 6, bo te wartości znasz na pamięć. Dokładnie wychodzi 39,8 W, bo 6 dB to 3,98 razy, a nie równo 4.',
  'mier-db-03': 'Dodają się moce, a nie decybele. Suma 20 + 20 = 40 dBm oznaczałaby 10 W, czyli 50 razy więcej, niż naprawdę nadają oba nadajniki.',
  'mier-db-04': 'dBm zawsze porównuje z 1 miliwatem, więc najpierw zamieniasz waty na miliwaty. Zapomnienie o tym daje wynik mniejszy o 30.',
  'mier-db-05': 'Każdy element toru mnoży moc, a w decybelach mnożenie zamienia się w dodawanie. Kabel osłabia sygnał, więc jego 3 dB odejmujesz.',
  'mier-db-06': 'To napięcie, więc mnożnik wynosi 20. Minus mówi, że sygnał na wyjściu jest mniejszy. Tłumienie tego dzielnika to 26 dB, już bez minusa.',
  'mier-dc-01': 'Zaciski są rozwarte, więc przez oba rezystory płynie ten sam prąd. Trzy razy większy rezystor dostaje trzy razy większe napięcie.',
  'mier-dc-02': 'Dołączony rezystor zmniejsza opór dolnej części dzielnika, więc przypada na nią mniejsza część napięcia. Minus oznacza spadek. To samo robi woltomierz, tylko że znacznie słabiej.',
  'mier-dc-03': r`Zwarcie zacisków omija $R_2$, dlatego nie wpływa on na prąd zwarcia. Wpływa za to na $R_N$, bo z zacisków widać oba rezystory równolegle.`,
  'mier-dc-04': 'Zamiast liczyć cały obwód od nowa dla każdego obciążenia, zamieniasz go na jedno źródło i jeden rezystor. Potem wystarczy prawo Ohma.',
  'mier-dc-05': 'Ładunek nie może się gromadzić w węźle. Ile amperów wpływa, tyle musi wypłynąć.',
  'mier-dc-06': r`Po dodaniu równań prądy $I_1$ i $I_2$ pojawiają się razem, a ich suma to $I_3$. Skrót działa, bo $R_1=R_2$. Kontrola: na $R_3$ jest $5\cdot1=5$ V.`,
  'mier-dc-07': r`Dwa rezystory 300 i 600 $\Omega$ równolegle dają 200 $\Omega$. Im mniejsze obciążenie w omach, tym mocniej siada napięcie dzielnika.`,
  'mier-dc-08': 'Woltomierz i rezystancja źródła tworzą dzielnik. Reguła do liczenia w pamięci: woltomierz 100 razy większy od rezystancji źródła daje błąd ok. 1%.',
  'mier-dc-09': 'Gdy dzielisz wolty przez kiloomy, od razu dostajesz miliampery. Większy rezystor zabiera większą część napięcia.',
  'mier-dc-10': r`$U_T$ liczysz bez obciążenia, a $R_T$ po zwarciu źródła. Obciążenie dochodzi dopiero na końcu, szeregowo z $R_T$.`,
  'mier-dc-11': r`Przy zwartych zaciskach cały prąd omija $R_2$, więc ogranicza go tylko $R_1$. Kontrola: $100\text{ mA}\cdot30\ \Omega=3$ V, czyli tyle, ile daje dzielnik bez obciążenia.`,
  'mier-dc-12': r`Węzeł ma potencjał $3\cdot2=6$ V, więcej niż 5 V słabszego źródła. Dlatego prąd wpływa do niego, jak przy ładowaniu akumulatora. Kierunku nie trzeba zgadywać z góry, bo poprawi go znak.`,
  'mier-dc-13': 'Miernik i bocznik są równolegle, więc mają to samo napięcie. Miernik przepuszcza tylko swój 1 mA, a całą resztę musi przejąć bocznik, dlatego jest taki mały.'
});
})();
