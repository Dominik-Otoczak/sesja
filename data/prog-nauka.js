// Lekcje 2 i 3. rozwKod = to, co piszesz na kolokwium; main = program testowy (kompilowany razem z rozwKod).
(() => {
const r = String.raw;
BAZA.dodajDzial({ id: 'prog-funkcje', przedmiot: 'prog', zrodlo: 'Lekcja 2 ścieżki nauki: przekazywanie przez wartość, adres i referencję',
  teoria: [
    'Przez wartość, f(int x): funkcja dostaje kopię. Zmiana x nie rusza zmiennej z main.',
    'Przez adres, f(int *x) i wywołanie f(&a): funkcja dostaje adres. Zapis *x = 5 zmienia a. Działa w C i C++.',
    'Przez referencję, f(int &x) i wywołanie f(a): x to druga nazwa zmiennej a. Tylko C++.',
    'Tablica zawsze trafia do funkcji jako adres pierwszego elementu, więc funkcja zmienia oryginał. Słowo const przed typem blokuje zmiany.'
  ],
  metody: [{ nazwa: 'Funkcja, która zwraca kilka wyników', kroki: [
    'Jeden wynik zwróć przez return, na przykład informację, czy się udało.',
    'Pozostałe wyniki oddaj przez parametry wskaźnikowe.',
    'W funkcji pisz *wynik = ..., a nie wynik = ...',
    'W wywołaniu daj & przed nazwą zmiennej.' ] }],
  pulapki: [ 'scanf("%d", x) bez & zapisuje pod przypadkowy adres. Tablica znaków nie potrzebuje &.',
    'sizeof(t) wewnątrz funkcji daje rozmiar wskaźnika, a nie tablicy.',
    'Nie zwracaj adresu zmiennej lokalnej. Po wyjściu z funkcji ta pamięć już nie jest Twoja.' ],
  zadania: [
  { id: 'prog-funkcje-01', typ: 'nauka', poziom: 1, nazwa: 'Przewidź: wartość i adres', polecenie: 'Co wypisze program? Podaj jedną liczbę.',
    kod: r`#include <stdio.h>

void f(int a, int *b) {
    a = a + 10;
    *b = *b + a;
}

int main(void) {
    int x = 3, y = 4;
    f(x, &y);
    printf("%d\n", 10 * x + y);
    return 0;
}`, odp: '47', odpTex: '47', wskazowka: 'x idzie przez wartość, y przez adres. Która zmienna w main się zmieni?',
    kroki: [{ t: 'W funkcji a = 13, ale to kopia, więc x w main dalej równa się 3.' }, { t: '*b = 4 + 13 = 17, a b wskazuje na y, więc y = 17.' }, { t: '10 · 3 + 17 = 47.' }] },
  { id: 'prog-funkcje-02', typ: 'nauka', poziom: 1, nazwa: 'Przewidź: referencja w C++', polecenie: 'Co wypisze program? Podaj jedną liczbę.', jezyk: 'cpp',
    kod: r`#include <iostream>

int g(int &a, int b) {
    a *= 2;
    b += a;
    return b;
}

int main() {
    int x = 5, y = 1;
    int z = g(x, y);
    std::cout << 100 * x + 10 * y + z << "\n";
    return 0;
}`, odp: '1021', odpTex: '1021', wskazowka: 'a to druga nazwa zmiennej x, a b to kopia y.',
    kroki: [{ t: 'a *= 2 zmienia x na 10.' }, { t: 'b = 1 + 10 = 11 i to wraca do z. Zmienna y dalej równa się 1.' }, { t: '1000 + 10 + 11 = 1021.' }] },
  { id: 'prog-funkcje-03', typ: 'nauka', poziom: 2, nazwa: 'Zamiana dwóch liczb', polecenie: 'Napisz w C funkcję zamien, która zamienia wartościami dwie zmienne typu int z programu głównego.', minZnakow: 30,
    rozwKod: r`#include <stdio.h>

void zamien(int *a, int *b) {
    int pom = *a;
    *a = *b;
    *b = pom;
}`,
    main: r`int main(void) {
    int x, y;
    if (scanf("%d %d", &x, &y) != 2) return 1;
    zamien(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}`, testy: [{ we: '3 8', wy: '8 3' }, { we: '-1 -1', wy: '-1 -1' }],
    wskazowka: 'Potrzebujesz adresów i jednej zmiennej pomocniczej.',
    kroki: [{ t: 'pom przechowuje wartość spod adresu a, zanim ją nadpiszesz.' }, { t: 'Wywołanie: zamien(&x, &y).' }] },
  { id: 'prog-funkcje-04', typ: 'nauka', poziom: 3, nazwa: 'Minimum i maksimum naraz', polecenie: 'Napisz funkcję, która w tablicy n liczb double znajduje minimum i maksimum jednocześnie. Zwraca 1, gdy się udało, a 0 dla pustej tablicy.', minZnakow: 80,
    rozwKod: r`#include <stdio.h>

int minMax(const double t[], int n, double *min, double *max) {
    if (n <= 0)
        return 0;
    *min = *max = t[0];
    for (int i = 1; i < n; i++) {
        if (t[i] < *min)
            *min = t[i];
        if (t[i] > *max)
            *max = t[i];
    }
    return 1;
}`,
    main: r`int main(void) {
    double t[100], a, b;
    int n = 0;
    while (n < 100 && scanf("%lf", &t[n]) == 1) n++;
    if (minMax(t, n, &a, &b)) printf("%.1f %.1f\n", a, b);
    else printf("pusto\n");
    return 0;
}`, testy: [{ we: '2.5 -1 7 3', wy: '-1.0 7.0' }, { we: '-4', wy: '-4.0 -4.0' }, { we: '', wy: 'pusto' }],
    wskazowka: 'Dwa wyniki oddaj przez wskaźniki, a return zostaw na informację o powodzeniu.',
    kroki: [{ t: 'Pustą tablicę sprawdź, zanim sięgniesz po t[0].' }, { t: 'Start od t[0] działa też dla samych liczb ujemnych.' }] }
  ] });

BAZA.dodajDzial({ id: 'prog-wskazniki', przedmiot: 'prog', zrodlo: 'Lekcja 3 ścieżki nauki: wskaźniki, tablice znaków, znak końca',
  teoria: [
    'Wskaźnik przechowuje adres. &x to adres zmiennej x, a *p to wartość pod adresem p.',
    't[i] oraz *(t + i) znaczą to samo. p + 1 przesuwa o jeden element, a nie o jeden bajt.',
    'Napis w C to tablica char zakończona znakiem \'\\0\'. Na słowo "kot" potrzebne są 4 miejsca.',
    'strlen liczy znaki bez \'\\0\'. Przydatne: strcpy, strcmp (0 oznacza równe), strstr, memmove. Nagłówek: string.h.'
  ],
  metody: [{ nazwa: 'Przejście po napisie', kroki: [
    'Pętla: for (int i = 0; s[i] != \'\\0\'; i++).',
    'Przy usuwaniu znaków użyj dwóch indeksów: i czyta, j zapisuje.',
    'Po pętli dopisz s[j] = \'\\0\'.',
    'Sprawdź pusty napis i napis z jednym znakiem.' ] }],
  pulapki: [ 'Napisów nie porównuje się przez ==. To porównuje adresy. Użyj strcmp.',
    'char *s = "tekst" jest tylko do odczytu. Do zmian potrzebujesz char s[] = "tekst".',
    'Brak \'\\0\' na końcu sprawia, że printf czyta dalej śmieci.' ],
  zadania: [
  { id: 'prog-wskazniki-01', typ: 'nauka', poziom: 1, nazwa: 'Przewidź: arytmetyka wskaźników', polecenie: 'Co wypisze program? Podaj jedną liczbę.',
    kod: r`#include <stdio.h>

int main(void) {
    int t[5] = {10, 20, 30, 40, 50};
    int *p = t + 1;
    int a = *(p + 2);
    int b = *p + 2;
    printf("%d\n", a + b);
    return 0;
}`, odp: '62', odpTex: '62', wskazowka: '*(p + 2) i *p + 2 to dwie różne rzeczy.',
    kroki: [{ t: 'p wskazuje na t[1], więc *(p + 2) to t[3] = 40.' }, { t: '*p + 2 to 20 + 2 = 22.' }, { t: '40 + 22 = 62.' }] },
  { id: 'prog-wskazniki-02', typ: 'nauka', poziom: 2, nazwa: 'Własny strlen', polecenie: 'Napisz funkcję zwracającą długość tekstu bez użycia string.h.', minZnakow: 30,
    rozwKod: r`#include <stdio.h>

int dlugosc(const char *s) {
    int n = 0;
    while (s[n] != '\0')
        n++;
    return n;
}`,
    main: r`int main(void) {
    char s[200] = "";
    if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
    for (int i = 0; s[i]; i++) if (s[i] == '\n') s[i] = '\0';
    printf("%d\n", dlugosc(s));
    return 0;
}`, testy: [{ we: 'ala ma kota', wy: '11' }, { we: '', wy: '0' }],
    wskazowka: 'Idź, aż trafisz na znak o kodzie 0.', kroki: [{ t: 'n to indeks aktualnego znaku i zarazem liczba znaków przed nim.' }] },
  { id: 'prog-wskazniki-03', typ: 'nauka', poziom: 3, nazwa: 'Liczba wyrazów', polecenie: 'Napisz funkcję zwracającą liczbę wyrazów w tekście. Wyraz to ciąg znaków bez spacji. Spacje mogą być na początku, na końcu i po kilka obok siebie.', minZnakow: 60,
    rozwKod: r`#include <stdio.h>

int ileWyrazow(const char *s) {
    int ile = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] != ' ' && (i == 0 || s[i - 1] == ' '))
            ile++;
    return ile;
}`,
    main: r`int main(void) {
    char s[200] = "";
    if (!fgets(s, sizeof s, stdin)) s[0] = '\0';
    for (int i = 0; s[i]; i++) if (s[i] == '\n') s[i] = '\0';
    printf("%d\n", ileWyrazow(s));
    return 0;
}`, testy: [{ we: '  ala  ma kota ', wy: '3' }, { we: 'x', wy: '1' }, { we: '   ', wy: '0' }, { we: '', wy: '0' }],
    wskazowka: 'Licz początki wyrazów. Po czym poznać, że znak zaczyna wyraz?',
    kroki: [{ t: 'Znak zaczyna wyraz, gdy nie jest spacją, a przed nim jest spacja albo początek tekstu.' }, { t: 'Warunek i == 0 stoi przed s[i - 1], więc nie ma odczytu spoza tablicy.' }] }
  ] });
})();
