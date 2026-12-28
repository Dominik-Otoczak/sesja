// Zbiór zadań praktycznych z technologii informacyjnych. Każde zadanie z działów, które nie jest ABCD, trafia do dokładnie jednej grupy (pilnuje tego tools/test_app.cjs).
(() => {
const r = String.raw, G = (t, o, m, z) => ({ t, o, m, z: z.split(' ').map(k => 'ti-' + k) });
BAZA.zbior = Object.assign(BAZA.zbior || {}, { ti: [
  G('Systemy liczbowe', 'Dwójkowy, szesnastkowy, liczba bitów', ['Na dwójkowy: rozłóż liczbę na potęgi dwójki.', 'Z szesnastkowego: cyfra razy potęga 16.', r`Liczba bitów: najmniejsze $n$, dla którego $2^n$ wystarcza.`], 'kod-40 kod-41 kod-48 pod-40'),
  G('Liczby ujemne i ułamki', 'Znak-moduł, U2, zapis zmiennopozycyjny', ['ZM: pierwszy bit to znak.', 'U2: odwróć bity i dodaj 1.', r`Pierwszy bit w U2 na 8 bitach ma wagę $-128$.`, r`$x=z\cdot m\cdot2^c$.`], 'kod-44 kod-42 kod-43 kod-45 kod-46'),
  G('Sprzęt, czas i działania na bitach', 'Wątki, XOR, przesunięcia, pobieranie pliku', ['1 bajt to 8 bitów.', 'XOR daje 1, gdy bity się różnią.', 'Przesunięcie w lewo o 1 to mnożenie przez 2.'], 'spr-40 spr-41 spr-42 spr-43 kod-47'),
  G('Sieci i niezawodność', 'Adresy, TTL, ramki, siatka, dostępność', [r`Adresów dla urządzeń: $2^{32-n}-2$.`, r`Pełna siatka: $\frac{n(n-1)}2$ łączy.`, 'Każdy router zmniejsza TTL o 1.'], 'sie-44 pro-40 pro-41 pro-42 sie-40 sie-41 sie-43 sie-42'),
  G('LaTeX: napisz wzór', 'Wpisujesz kod, aplikacja porównuje wygląd', [r`Ułamek \frac{a}{b}, pierwiastek \sqrt{x}.`, r`Indeks górny ^, dolny _. Więcej niż jeden znak bierz w klamry.`, r`Suma \sum, całka \int.`], 'lat-01 lat-02 lat-03 lat-04 lat-05'),
  G('LaTeX i Beamer: przeczytaj kod', 'Tabela, pauzy, numery równań', ['Kolumny tabeli opisuje nawias po tabular.', 'Każda pauza dodaje jeden krok slajdu.', 'Numer mają tylko środowiska takie jak equation.'], 'lat-40 lat-41 lat-42'),
  G('Formuły w arkuszu', 'Warunki i blokowanie komórek', ['Znak dolara blokuje to, przed czym stoi.', 'JEŻELI(warunek; gdy prawda; gdy fałsz).', 'Licz komórki po kolei, od tych bez formuł.'], 'ark-40 ark-41 ark-42'),
  G('Pętle w VBA', 'Przewidź, co pokaże program', ['Zapisuj wartości zmiennych po każdym obrocie.', 'For: koniec wchodzi do zakresu.', 'Do Until kończy się, gdy warunek jest prawdziwy.'], 'ark-43 ark-44'),
  G('Optymalizacja jak w Solverze', 'Zysk, koszt, ograniczenia', ['Zapisz funkcję celu i ograniczenia.', 'Znajdź wierzchołki obszaru.', 'Policz funkcję celu w każdym z nich.', 'Wybierz najlepszy.'], 'ark-11 opt-40 opt-42 opt-41 opt-43 opt-44'),
  G('Zapytania SQL', 'Ile wierszy zwróci zapytanie', ['Kolejność działania: WHERE, GROUP BY, HAVING.', 'INNER JOIN: tylko pary. LEFT JOIN: także wiersze bez pary.', 'Niezatwierdzona transakcja znika w całości.'], 'sql-40 sql-41 sql-42 sql-43 sql-44'),
  G('Obliczenia w stylu MATLAB', 'Horner, Lagrange, macierze', ['Horner: razy x, dodaj następny współczynnik.', 'Kropka przed działaniem: każdy element osobno.', 'Mnożenie macierzy: wiersz razy kolumna.'], 'obl-40 obl-41 obl-42 obl-43 obl-44'),
  G('System operacyjny', 'Prawa plików, cache, strony pamięci', ['r to 4, w to 2, x to 1.', 'Średni czas: trafienia i pudła z wagami.', 'Adres: dziel przez rozmiar strony, reszta to przesunięcie.'], 'sys-40 sys-41 sys-42 sys-43 win-40'),
  G('Skrypty Bash i cmd', 'Przewidź wynik', ['Bash {start..koniec..krok}, cmd (start,krok,koniec).', 'Bash dzieli bez reszty.', 'Zapisuj zmienne po każdym obrocie.'], 'skr-06 skr-40 skr-41 skr-42 skr-43'),
  G('Python: przewidź wynik', 'Pętle, listy, słowniki, funkcje', ['range nie zawiera końca.', 'continue pomija obrót, break kończy pętlę.', 'Zapisuj wartości na kartce.'], 'py-01 py-02 py-03 py-04 py-40 py-41 py-42 py-43'),
  G('Python: napisz funkcję', 'Piszesz własny kod', ['Zacznij od def i dwukropka.', 'Sprawdź przypadek pustej listy.', 'Oddaj wynik przez return.'], 'py-05 py-06'),
  G('Szyfrowanie na liczbach', 'Klucze, szyfr Cezara, RSA', [r`$n$ bitów klucza to $2^n$ możliwości.`, r`RSA: reszta z dzielenia $m^e$ przez $n$.`, r`Par wśród $n$ osób jest $\frac{n(n-1)}2$.`], 'bez-40 bez-41 bez-42 bez-43'),
  G('Stos i kopiec', 'Budowa, wstawianie, usuwanie', [r`Synowie $i$: $2i$ i $2i+1$. Ojciec: połowa z $i$, w dół.`, 'insert: dodaj na koniec i zamieniaj z ojcem.', 'removeMin: ostatni do korzenia i zamieniaj z mniejszym synem.'], 'str-43 str-42 str-10 str-41 str-40 str-44'),
  G('Złożoność obliczeniowa', 'Notacja O i czas działania', [r`$O(n^2)$: dane 4 razy większe, czas 16 razy dłuższy.`, r`Szukaj $c$ i $n_0$, dla których $f(n)\le c\cdot g(n)$.`], 'str-45 str-46'),
  G('Sieci neuronowe', 'Neuron, liczba parametrów, epoki', ['Neuron: suma ważona plus próg, potem aktywacja.', 'Parametry warstwy: (wejścia + 1) razy neurony.', 'Poprawek w epoce jest tyle, ile paczek.'], 'neu-40 neu-41 neu-42') ] });
// Wyjaśnienia do starszych zadań, które miały same kroki
BAZA.wyj = Object.assign(BAZA.wyj || {}, {
  'ti-lat-01': r`Pierwsza klamra to licznik, druga to mianownik. W klamrach może stać dowolnie długie wyrażenie, także kolejny ułamek.`,
  'ti-lat-02': 'Znaki ^ i _ obejmują tylko jeden następny znak. Bez klamer a^10 dałoby jedynkę w wykładniku i zero obok.',
  'ti-lat-03': r`Kreska pierwiastka sięga tak daleko jak klamra. Pierwiastek trzeciego stopnia to \sqrt[3]{x}.`,
  'ti-lat-04': r`Dolna granica ma trzy znaki, więc musi być w klamrach. Górna granica to jeden znak i klamer nie wymaga.`,
  'ti-lat-05': r`Bez ukośnika sin wyglądałby jak iloczyn liter s, i, n. Granice całki zapisuje się tak samo jak przy sumie.`,
  'ti-ark-11': r`Najpierw wykorzystujesz to, co daje więcej na sztukę, a potem dopełniasz drugim produktem. Wynik leży w wierzchołku, w którym spotykają się warunki $x\le3$ i $x+y\le6$.`,
  'ti-str-10': r`Nowy element porównuje się tylko z ojcem, czyli z indeksem o połowę mniejszym. Pozostałe gałęzie kopca się nie zmieniają, dlatego koszt to $O(\log n)$.`,
  'ti-skr-06': 'Ważna jest kolejność linii w pętli. Gdyby warunek stał przed dodawaniem, czwórka by nie weszła i wynik wynosiłby 6.',
  'ti-py-01': 'Trzeci argument range to krok. Koniec zakresu nie wchodzi, więc liczba 10 nigdy się nie pojawi.',
  'ti-py-02': 'Indeksy zaczynają się od 0, a wycinek nie zawiera końca. Ujemny indeks liczy od końca listy.',
  'ti-py-03': 'Zapis czyta się tak: weź x do kwadratu dla każdego x z listy a, jeśli x jest większe od 2.',
  'ti-py-04': 'Przypisanie do nowego klucza dodaje go do słownika. len liczy pary, a nie same wartości.',
  'ti-py-05': 'Najczęstszy błąd to dzielenie przez zero dla pustej listy. Dlatego ten przypadek sprawdza się na początku.',
  'ti-py-06': 'Warunek na końcu działa jak filtr. Ujemne liczby parzyste też przechodzą, bo reszta z dzielenia przez 2 wynosi 0.' });
})();
