// Przedmioty, terminy i spis działów. Źródło: ePortal, stan na 27.12.2026.
// termin: null = nieznany; użytkownik wpisuje go w aplikacji. Niczego tu nie zgadywać.
window.BAZA = { przedmioty: [], dzialy: {} };
// Krok rozwiązania może być samym tekstem albo {t, spr, py}.
BAZA.normuj = zadania => { zadania.forEach(z => { if (z.kroki) z.kroki = z.kroki.map(k => typeof k === 'string' ? { t: k } : k); }); return zadania; };
BAZA.dodajDzial = d => { BAZA.normuj(d.zadania); BAZA.dzialy[d.id] = d; };

BAZA.przedmioty = [
  { id: 'prog', nazwa: 'Podstawy programowania', skrot: 'C/C++', forma: 'Kolokwium 2: 45 min, 3 zadania z 4 grup',
    termin: '2027-02-02T15:00', terminOpis: '15:00–17:00', poprawa: '9.02, 15:00, s. 205/C1',
    dzialy: [['prog-petle','Nauka C 1: pętle i tablice'],['prog-funkcje','Nauka C 2: funkcje, adres, referencja'],['prog-wskazniki','Nauka C 3: wskaźniki i napisy'],['prog-napisy','Łańcuchy znaków'],['prog-struktury','Tablice struktur'],['prog-pliki','Pliki tekstowe i binarne'],['prog-pamiec','Dynamiczna alokacja']],
    egzamin: { opis: '3 z 4 grup, 45 min', ile: 3, minuty: 45, typy: ['prog-napisy','prog-struktury','prog-pliki','prog-pamiec'] } },
  { id: 'alg', nazwa: 'Algebra liniowa', skrot: 'Algebra', forma: 'Egzamin pisemny, zadania 0–1 pkt, próg 50%',
    termin: '2027-02-05T09:00', terminOpis: 'okno 9–15', poprawa: '11.02, 9–13',
    dzialy: [['alg-indukcja','Indukcja i dwumian Newtona'],['alg-zespolone','Liczby zespolone'],['alg-wielomiany','Wielomiany i ułamki proste'],['alg-macierze','Macierze'],['alg-wyznaczniki','Wyznaczniki'],['alg-uklady','Układy równań'],['alg-rzad','Rząd macierzy'],['alg-wlasne','Wartości i wektory własne'],['alg-diag','Diagonalizacja'],['alg-wektory','Wektory'],['alg-sferyczne','Współrzędne sferyczne i cylindryczne'],['alg-r3','Płaszczyzna i prosta w R³']],
    egzamin: { opis: '10 zadań, każde innego typu, 75 min', ile: 10, minuty: 75, typy: ['potega-C','pierwiastki-C','rownanie-C','wielomian','ulamki','macierzowe','wyznacznik','uklad','parametr','wlasne','slad','sferyczne','wektorowy','czworoscian','kat','punkt-prosta','skosne','pole-trojkata','rzut','prostopadle'] } },
  { id: 'an', nazwa: 'Analiza matematyczna', skrot: 'Analiza', forma: 'Egzamin pisemny, zadania 0–1 pkt, próg 50%',
    termin: '2027-02-08T09:00', terminOpis: 'okno 9–15', poprawa: '15.02, 9–13',
    dzialy: [['an-funkcje','Funkcje'],['an-ciagi','Ciągi'],['an-szeregi','Szeregi'],['an-granice','Granice, ciągłość, asymptoty'],['an-pochodne','Pochodne i reguła de l’Hospitala'],['an-przebieg','Przebieg zmienności'],['an-wielu','Funkcje wielu zmiennych'],['an-nieoznaczone','Całki nieoznaczone'],['an-wymierne','Całki funkcji wymiernych'],['an-oznaczona','Całka oznaczona i zastosowania'],['an-wielokrotne','Całki podwójne i potrójne']],
    egzamin: { opis: '10 zadań, po jednym z typu, 75 min', ile: 10, minuty: 75,
      typy: ['pochodna','calka-czesci','hospital','ciag-e','dlugosc-krzywej','pole','mieszana','ekstrema-2zm','monotonicznosc-wypuklosc','asymptoty','calka-oznaczona'] } },
  { id: 'tel', nazwa: 'Podstawy telekomunikacji', skrot: 'Telekom', forma: 'Test ABCD: 10 pytań, jedna poprawna odpowiedź, próg 50%',
    termin: null, planDo: '2027-01-20T12:00', terminOpis: 'I termin: przedostatni wykład, II: ostatni', poprawa: 'ostatni wykład', uwaga: 'Test z 22 stycznia 2025 miał 10 pytań ABCD i około minuty na każde. W tym roku zasady mogą być inne, więc je potwierdź.',
    dzialy: [['tel-podstawy','Rola i system telekomunikacyjny'],['tel-sygnal','Próbkowanie i PCM'],['tel-modulacje','Kodowanie, modulacje, zwielokrotnianie'],['tel-kodowanie','Kodowanie kanałowe i szyfry'],['tel-tor','Decybele, szumy, zakłócenia'],['tel-media','Tor i media transmisyjne'],['tel-sieci','Sieci komputerowe, OSI, TCP/IP'],['tel-dostep','Sieci dostępowe i szkieletowe'],['tel-komorkowe','Sieci komórkowe 2G–6G'],['tel-radio','Satelitarne, rozsiewcze, bezprzewodowe']],
    egzamin: { opis: '10 pytań ABCD, około minuty na każde', ile: 10, minuty: 10, typy: [], tylkoAbcd: true } },
  { id: 'ti', nazwa: 'Technologie informacyjne', skrot: 'TI', forma: 'W zeszłym roku: 15 pytań ABCD',
    termin: null, planDo: '2027-01-20T12:00', terminOpis: 'kolokwium na przedostatnich zajęciach', poprawa: null, uwaga: 'Forma testu pochodzi z zeszłego roku. Tegoroczne zasady: kolokwium na przedostatnich zajęciach, a ocena to średnia z laboratorium i kolokwium.',
    dzialy: [['ti-podstawy','Podstawy IT'],['ti-kodowanie','Bity i zapis liczb'],['ti-sprzet','Sprzęt i licencje'],['ti-sieci','Sieci, porty, niezawodność'],['ti-latex','LaTeX i Beamer'],['ti-arkusze','Arkusze, Solver, VBA'],['ti-optym','Optymalizacja'],['ti-sql','Bazy danych i SQL'],['ti-obliczenia','Obliczenia matematyczne'],['ti-systemy','Systemy operacyjne'],['ti-windows','Budowa Windows'],['ti-skrypty','Skrypty: cmd, PowerShell, Bash'],['ti-python','Python'],['ti-bezp','Bezpieczeństwo'],['ti-struktury','Struktury danych i kopiec'],['ti-protokoly','Protokoły sieciowe'],['ti-neuro','Sieci neuronowe']],
    egzamin: { opis: '15 pytań', ile: 15, minuty: null, typy: [], tylkoAbcd: true } },
  { id: 'mier', nazwa: 'Miernictwo', skrot: 'Miernictwo', forma: 'Test wielokrotnego wyboru z punktami ujemnymi. W jednym pytaniu najmniej 0 pkt',
    termin: null, planDo: '2027-01-20T12:00', terminOpis: 'na wykładzie 14, druga godzina', poprawa: null, uwaga: 'Zakres i forma pochodzą z materiałów z lat 2020–2024. Potwierdź je na tegorocznym wykładzie.',
    dzialy: [['mier-podstawy','Pomiar, metody i skale'],['mier-wzorce','Wzorce i jednostki'],['mier-bledy','Błędy i niepewności'],['mier-db','Decybele'],['mier-dc','Obwody prądu stałego'],['mier-pomiary','Pomiary U, I, R i mostki'],['mier-teoria','Sygnały: średnia, RMS, Fourier'],['mier-przetworniki','Przetworniki A/C i C/A'],['mier-oscyloskop','Oscyloskop, częstotliwość, faza'],['mier-moc','Impedancja i moc'],['mier-systemy','Systemy pomiarowe']],
    egzamin: { opis: '20 pytań testowych. Liczbę pytań i czas przyjęto, bo materiały ich nie podają', ile: 20, minuty: 45, typy: [], tylkoAbcd: true } }
];
