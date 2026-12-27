// Zadania z kodem. kod = pokazany fragment (pełny program, gdy odp to jego wynik), rozwKod = pełny program.
// testy: wejście i oczekiwane wyjście. tools/testuj_kod.py kompiluje i uruchamia wszystko.
(() => {
const r = String.raw;
BAZA.dodajDzial({
  id: 'prog-petle', przedmiot: 'prog',
  zrodlo: 'Lekcja 1 ścieżki nauki. Trzy stopnie: przewidź wynik, uzupełnij, napisz od zera',
  teoria: [
    'Tablica int t[5] ma indeksy od 0 do 4. Pętla po całości to for (int i = 0; i < n; i++). Warunek i <= n wychodzi poza tablicę.',
    'Funkcja nie zna długości tablicy. Dlatego zawsze dostaje dwa parametry: tablicę i liczbę elementów.',
    'scanf zwraca, ile wartości wczytał. Pętla while (scanf("%d", &x) == 1) czyta liczby do końca danych, nawet gdy nie wiadomo, ile ich jest.'
  ],
  metody: [{ nazwa: 'Pisanie programu od zera', kroki: [
    'Zapisz na przykładzie, co wchodzi i co ma wyjść.',
    'Nazwij zmienne, które musisz pamiętać między obrotami pętli, i nadaj im wartości początkowe.',
    'Napisz pętlę, a w niej jeden krok dla jednego elementu.',
    'Sprawdź ręcznie trzy przypadki: zwykły, jeden element, brak danych.' ] }],
  pulapki: [
    'Suma bez wartości początkowej 0 zawiera śmieci z pamięci.',
    'int / int obcina ułamek. Średnia wymaga (double)suma / n.',
    'Maksimum zaczyna się od t[0], a nie od 0. Dla samych liczb ujemnych zero da zły wynik.',
    'Przy braku danych dzielenie przez n to dzielenie przez zero.'
  ],
  zadania: [
  { id: 'prog-petle-01', typ: 'nauka', poziom: 1, nazwa: 'Przewidź wynik', polecenie: 'Co wypisze program? Prześledź pętlę na kartce, obrót po obrocie.',
    kod: r`#include <stdio.h>

int main(void) {
    int t[5] = {4, 1, 7, 2, 6};
    int s = 0;
    for (int i = 1; i < 5; i++)
        if (t[i] > t[i - 1])
            s += t[i];
    printf("%d\n", s);
    return 0;
}`,
    odp: '13', odpTex: '13', wskazowka: 'Pętla startuje od i = 1. W każdym obrocie porównaj element z poprzednim.',
    kroki: [{ t: 'i = 1: 1 > 4, nie. i = 2: 7 > 1, tak, s = 7.' }, { t: 'i = 3: 2 > 7, nie. i = 4: 6 > 2, tak, s = 13.' }] },
  { id: 'prog-petle-02', typ: 'nauka', poziom: 2, nazwa: 'Uzupełnij funkcję', polecenie: 'Dopisz ciało funkcji. Ma zwrócić indeks największego elementu, a przy powtórzeniach pierwszy z nich. Zakładamy n > 0.',
    kod: r`int indeksMax(const int t[], int n) {
    /* tu dopisz */
}`, minZnakow: 30,
    rozwKod: r`#include <stdio.h>

int indeksMax(const int t[], int n) {
    int m = 0;
    for (int i = 1; i < n; i++)
        if (t[i] > t[m])
            m = i;
    return m;
}

int main(void) {
    int t[100], n = 0;
    while (n < 100 && scanf("%d", &t[n]) == 1)
        n++;
    if (n > 0)
        printf("%d\n", indeksMax(t, n));
    return 0;
}`,
    testy: [{ we: '3 9 2 9 1', wy: '1' }, { we: '-5 -2 -8', wy: '1' }, { we: '42', wy: '0' }],
    wskazowka: 'Pamiętaj indeks najlepszego dotąd elementu, a nie jego wartość. Na start to 0.',
    kroki: [{ t: 'm to indeks największego elementu znalezionego do tej pory.' }, { t: 'Znak > zamiast >= sprawia, że przy powtórzeniach zostaje pierwszy.' }] },
  { id: 'prog-petle-03', typ: 'nauka', poziom: 3, nazwa: 'Napisz od zera', polecenie: 'Napisz cały program. Wczytuje liczby całkowite do końca danych (najwyżej 100), wypisuje średnią z dwoma miejscami po przecinku i ile liczb jest od niej większych. Gdy danych nie ma, wypisuje „brak danych”.', minZnakow: 120,
    rozwKod: r`#include <stdio.h>

#define MAKS 100

double srednia(const int t[], int n) {
    double suma = 0;
    for (int i = 0; i < n; i++)
        suma += t[i];
    return suma / n;
}

int ileWiekszych(const int t[], int n, double prog) {
    int ile = 0;
    for (int i = 0; i < n; i++)
        if (t[i] > prog)
            ile++;
    return ile;
}

int main(void) {
    int t[MAKS], n = 0;
    while (n < MAKS && scanf("%d", &t[n]) == 1)
        n++;
    if (n == 0) {
        printf("brak danych\n");
        return 0;
    }
    double sr = srednia(t, n);
    printf("%.2f %d\n", sr, ileWiekszych(t, n, sr));
    return 0;
}`,
    testy: [{ we: '1 2 3 10', wy: '4.00 1' }, { we: '5 5 5', wy: '5.00 0' }, { we: '-1 2', wy: '0.50 1' }, { we: '', wy: 'brak danych' }],
    wskazowka: 'Potrzebne są dwa przejścia: najpierw średnia, potem liczenie większych. Stąd tablica.',
    kroki: [{ t: 'Warunek n < MAKS stoi przed scanf, więc program nigdy nie zapisze poza tablicę.' }, { t: 'Suma typu double daje dzielenie z ułamkiem.' }, { t: 'Pusty zestaw obsłuż przed dzieleniem.' }] }
  ]
});
})();
