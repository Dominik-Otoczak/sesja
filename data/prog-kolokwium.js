// Cztery grupy z kolokwium 2. Zadania własne, na wzór typów z zeszłego roku.
(() => {
const r = String.raw;
const LINIA = r`static void linia(char *s, int n) {
    if (!fgets(s, n, stdin)) s[0] = '\0';
    s[strcspn(s, "\n")] = '\0';
}
`;
const napis = wywolanie => LINIA + r`int main(void) {
    char s[200];
    linia(s, 100);
    ${wywolanie}
    return 0;
}`;
BAZA.dodajDzial({ id: 'prog-napisy', przedmiot: 'prog', zrodlo: 'Grupa 1 kolokwium. Tekst jest parametrem funkcji',
  teoria: [
    'Usuwanie w miejscu: dwa indeksy. i czyta każdy znak, j zapisuje tylko te, które zostają.',
    'Wstawianie w miejscu: najpierw przesuń ogon w prawo, idąc od końca (razem z \'\\0\'), potem wpisz nowy znak. Tablica musi mieć zapas.',
    'memmove(cel, zrodlo, ile) przesuwa też nakładające się fragmenty. memcpy tego nie gwarantuje.',
    'Szukanie wyrazu: pomiń spacje, zapamiętaj początek, idź do spacji lub \'\\0\'.'
  ],
  metody: [{ nazwa: 'Zadanie z napisem', kroki: [ 'Napisz nagłówek: void f(char *s), gdy zmieniasz tekst, albo int f(const char *s), gdy tylko sprawdzasz.',
    'Rozpisz przykład na kratkach z indeksami i znakiem \'\\0\'.', 'Zdecyduj: usuwanie to i oraz j, wstawianie to przesunięcie od końca.', 'Na końcu sprawdź, czy wynik ma \'\\0\'.' ] }],
  pulapki: [ 'Usuwanie przez przesuwanie w pętli i i++ po nim gubi co drugi z sąsiednich znaków. Dwa indeksy nie mają tego problemu.',
    'Przesuwanie w prawo od początku zamazuje dane. Idź od końca.', 'Zapomniany znak \'\\0\' po skróceniu tekstu.', 'Funkcja ma działać także dla pustego tekstu.' ],
  zadania: [
  { id: 'prog-napisy-01', typ: 'prog-napisy', poziom: 1, nazwa: 'Ściśnij powtórzenia', polecenie: 'Napisz funkcję, która każdy ciąg jednakowych sąsiednich znaków zastępuje jednym znakiem, np. „aabbba” zmienia na „aba”. Zmiana w miejscu, bez drugiej tablicy.', minZnakow: 60,
    rozwKod: r`#include <stdio.h>
#include <string.h>

void scisnij(char *s) {
    int j = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (j == 0 || s[i] != s[j - 1])
            s[j++] = s[i];
    s[j] = '\0';
}`, main: napis(r`scisnij(s);
    printf("[%s]\n", s);`),
    testy: [{ we: 'aabbba', wy: '[aba]' }, { we: 'kot', wy: '[kot]' }, { we: 'zzzz', wy: '[z]' }, { we: '', wy: '[]' }],
    wskazowka: 'Porównuj s[i] z ostatnim zapisanym znakiem, czyli s[j - 1].',
    kroki: [{ t: 'j to liczba znaków, które już zostały.' }, { t: 'Znak zapisujesz, gdy jest pierwszy albo inny niż ostatnio zapisany.' }, { t: 'Na końcu skracasz tekst przez \'\\0\'.' }] },
  { id: 'prog-napisy-02', typ: 'prog-napisy', poziom: 2, nazwa: 'Popraw spacje', polecenie: 'Napisz funkcję, która usuwa spacje z początku i końca tekstu, a każdy ciąg spacji w środku skraca do jednej. Zmiana w miejscu.', minZnakow: 80,
    rozwKod: r`#include <stdio.h>
#include <string.h>

void poprawSpacje(char *s) {
    int j = 0;
    for (int i = 0; s[i] != '\0'; i++)
        if (s[i] != ' ' || (j > 0 && s[j - 1] != ' '))
            s[j++] = s[i];
    if (j > 0 && s[j - 1] == ' ')
        j--;
    s[j] = '\0';
}`, main: napis(r`poprawSpacje(s);
    printf("[%s]\n", s);`),
    testy: [{ we: '  ala   ma kota  ', wy: '[ala ma kota]' }, { we: 'raz', wy: '[raz]' }, { we: '    ', wy: '[]' }, { we: '', wy: '[]' }],
    wskazowka: 'Spację zapisz tylko wtedy, gdy przed nią zapisałeś już coś innego niż spację.',
    kroki: [{ t: 'Znak inny niż spacja zawsze zostaje.' }, { t: 'Warunek j > 0 wycina spacje z początku.' }, { t: 'Po pętli może zostać jedna spacja na końcu, więc cofnij j.' }] },
  { id: 'prog-napisy-03', typ: 'prog-napisy', poziom: 2, nazwa: 'Palindrom', polecenie: 'Napisz funkcję sprawdzającą, czy tekst jest palindromem. Pomiń spacje i wielkość liter, np. „Kobyla ma maly bok” to palindrom. Nie zmieniaj tekstu.', minZnakow: 100,
    rozwKod: r`#include <stdio.h>
#include <string.h>
#include <ctype.h>

int palindrom(const char *s) {
    int l = 0, p = (int)strlen(s) - 1;
    while (l < p) {
        if (s[l] == ' ')
            l++;
        else if (s[p] == ' ')
            p--;
        else if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[p]))
            return 0;
        else {
            l++;
            p--;
        }
    }
    return 1;
}`, main: napis(r`printf("%d\n", palindrom(s));`),
    testy: [{ we: 'Kobyla ma maly bok', wy: '1' }, { we: 'abca', wy: '0' }, { we: 'Anna', wy: '1' }, { we: '', wy: '1' }],
    wskazowka: 'Dwa indeksy: jeden od początku, drugi od końca, idą ku sobie.',
    kroki: [{ t: 'Spację pomijasz po tej stronie, po której stoi.' }, { t: 'Pierwsza różnica kończy funkcję wynikiem 0.' }, { t: 'Gdy indeksy się miną, tekst jest palindromem.' }] },
  { id: 'prog-napisy-04', typ: 'prog-napisy', poziom: 2, nazwa: 'Gwiazdka przed cyfrą', polecenie: 'Napisz funkcję wstawiającą znak „*” przed każdą cyfrą w tekście, np. „a1b22” zmienia na „a*1b*2*2”. Zmiana w miejscu. Tablica ma wystarczający zapas.', minZnakow: 90,
    rozwKod: r`#include <stdio.h>
#include <string.h>

void gwiazdki(char *s) {
    int n = (int)strlen(s), ile = 0;
    for (int i = 0; i < n; i++)
        if (s[i] >= '0' && s[i] <= '9')
            ile++;
    int j = n + ile;
    s[j--] = '\0';
    for (int i = n - 1; i >= 0; i--) {
        s[j--] = s[i];
        if (s[i] >= '0' && s[i] <= '9')
            s[j--] = '*';
    }
}`, main: napis(r`gwiazdki(s);
    printf("[%s]\n", s);`),
    testy: [{ we: 'a1b22', wy: '[a*1b*2*2]' }, { we: '7', wy: '[*7]' }, { we: 'abc', wy: '[abc]' }, { we: '', wy: '[]' }],
    wskazowka: 'Policz cyfry, a wtedy znasz nową długość. Przepisuj od końca.',
    kroki: [{ t: 'Nowa długość to n + liczba cyfr.' }, { t: 'Przepisywanie od końca nie zamazuje znaków, których jeszcze nie przeczytałeś.' }, { t: 'Można też wstawiać po jednym znaku i za każdym razem przesuwać ogon. To wolniejsze, ale też poprawne.' }] },
  { id: 'prog-napisy-05', typ: 'prog-napisy', poziom: 3, nazwa: 'Usuń k-ty wyraz', polecenie: 'Napisz funkcję usuwającą z tekstu k-ty wyraz (liczony od 1) razem ze spacjami, które stoją za nim. Zwraca 1, gdy wyraz istniał, a 0, gdy go nie było. Wyrazy dzieli jedna lub więcej spacji.', minZnakow: 120,
    rozwKod: r`#include <stdio.h>
#include <string.h>

int usunWyraz(char *s, int k) {
    int i = 0;
    while (s[i] == ' ')
        i++;
    for (int nr = 1; nr < k && s[i] != '\0'; nr++) {
        while (s[i] != ' ' && s[i] != '\0')
            i++;
        while (s[i] == ' ')
            i++;
    }
    if (s[i] == '\0' || k < 1)
        return 0;
    int kon = i;
    while (s[kon] != ' ' && s[kon] != '\0')
        kon++;
    while (s[kon] == ' ')
        kon++;
    memmove(s + i, s + kon, strlen(s + kon) + 1);
    return 1;
}`, main: LINIA + r`int main(void) {
    char s[200];
    int k;
    if (scanf("%d ", &k) != 1) return 1;
    linia(s, 100);
    int ok = usunWyraz(s, k);
    printf("%d [%s]\n", ok, s);
    return 0;
}`, testy: [{ we: '2 ala ma  kota', wy: '1 [ala kota]' }, { we: '1 ala ma', wy: '1 [ma]' }, { we: '3 ala ma', wy: '0 [ala ma]' }, { we: '2 ala ma', wy: '1 [ala ]' }],
    wskazowka: 'Najpierw znajdź początek k-tego wyrazu, potem początek następnego. Resztę przesuń.',
    kroki: [{ t: 'Pomiń spacje na początku, potem k - 1 razy przeskocz wyraz i spacje za nim.' }, { t: 'Gdy trafisz na \'\\0\', takiego wyrazu nie ma.' }, { t: 'memmove przesuwa ogon razem z \'\\0\', stąd + 1.' }] },
  { id: 'prog-napisy-06', typ: 'prog-napisy', poziom: 3, nazwa: 'Podmień drugie wystąpienie', polecenie: 'Napisz funkcję, która w tekście s zastępuje drugie wystąpienie słowa „stary” słowem „nowszy”. Gdy drugiego wystąpienia nie ma, tekst zostaje bez zmian. Tablica ma zapas.', minZnakow: 80,
    rozwKod: r`#include <stdio.h>
#include <string.h>

void podmien(char *s) {
    const char *co = "stary", *naCo = "nowszy";
    char *p = strstr(s, co);
    if (p != NULL)
        p = strstr(p + strlen(co), co);
    if (p == NULL)
        return;
    char *ogon = p + strlen(co);
    memmove(p + strlen(naCo), ogon, strlen(ogon) + 1);
    memcpy(p, naCo, strlen(naCo));
}`, main: napis(r`podmien(s);
    printf("[%s]\n", s);`),
    testy: [{ we: 'stary dom i stary most', wy: '[stary dom i nowszy most]' }, { we: 'stary dom', wy: '[stary dom]' }, { we: 'starystary', wy: '[starynowszy]' }, { we: '', wy: '[]' }],
    wskazowka: 'strstr zwraca wskaźnik na znalezione miejsce albo NULL. Drugie szukanie zacznij za pierwszym.',
    kroki: [{ t: 'Drugie strstr startuje od miejsca za pierwszym znalezionym słowem.' }, { t: 'Nowe słowo jest dłuższe, więc najpierw przesuń ogon, dopiero potem wpisz słowo.' }, { t: 'memcpy kopiuje bez \'\\0\', dzięki czemu nie ucina tekstu.' }] }
  ] });

BAZA.dodajDzial({ id: 'prog-struktury', przedmiot: 'prog', zrodlo: 'Grupa 2 kolokwium. Tablica i liczba elementów są parametrami',
  teoria: [
    'Definicja typu stoi przed funkcjami: typedef struct { char nazwa[31]; double cena; } Towar; i średnik na końcu.',
    'Pole struktury: t[i].cena. Przez wskaźnik: p->cena, czyli (*p).cena.',
    'Napisy w strukturze porównuj przez strcmp, a kopiuj przez strcpy. Całe struktury możesz przypisać znakiem =.',
    'Usunięcie elementu ze zsunięciem: przepisz elementy, które zostają, i zmniejsz liczbę elementów przez wskaźnik int *n.'
  ],
  metody: [{ nazwa: 'Zadanie ze strukturą', kroki: [ 'Wypisz pola z treści i dobierz typy. Dodaj miejsce na \'\\0\' w napisach.', 'Ustal, co funkcja oddaje: liczbę, wskaźnik na strukturę czy zmienioną tablicę.',
    'Przejdź tablicę jedną pętlą z warunkiem.', 'Obsłuż przypadek, gdy nic nie pasuje: NULL albo 0.' ] }],
  pulapki: [ 'Średnia bez sprawdzenia, czy ktoś spełnił warunek, dzieli przez zero.', 't[i].nazwa == "Opel" porównuje adresy. Użyj strcmp(...) == 0.',
    'Przy szukaniu minimum z warunkiem nie zaczynaj od t[0], bo może nie spełniać warunku. Zacznij od NULL.', 'Zapomniany średnik po definicji struktury.' ],
  zadania: [
  { id: 'prog-struktury-01', typ: 'prog-struktury', poziom: 1, nazwa: 'Średnia ocena z grupy', polecenie: 'Zdefiniuj strukturę Student (nazwisko, numer grupy, średnia ocen). Napisz funkcję liczącą średnią ocen studentów z podanej grupy. Gdy grupa jest pusta, funkcja zwraca 0.', minZnakow: 120,
    rozwKod: r`#include <stdio.h>
#include <string.h>

typedef struct {
    char nazwisko[31];
    int grupa;
    double srednia;
} Student;

double sredniaGrupy(const Student t[], int n, int grupa) {
    double suma = 0;
    int ile = 0;
    for (int i = 0; i < n; i++)
        if (t[i].grupa == grupa) {
            suma += t[i].srednia;
            ile++;
        }
    return ile > 0 ? suma / ile : 0;
}`, main: r`int main(void) {
    Student t[3] = {{"Nowak", 1, 4.0}, {"Lis", 2, 3.5}, {"Kot", 1, 5.0}};
    int g;
    if (scanf("%d", &g) != 1) return 1;
    printf("%.2f\n", sredniaGrupy(t, 3, g));
    return 0;
}`, testy: [{ we: '1', wy: '4.50' }, { we: '2', wy: '3.50' }, { we: '7', wy: '0.00' }],
    wskazowka: 'Potrzebujesz sumy i licznika. Oba zmieniasz tylko dla właściwej grupy.', kroki: [{ t: 'Dziel przez liczbę pasujących studentów, a nie przez n.' }, { t: 'Warunek ile > 0 chroni przed dzieleniem przez zero.' }] },
  { id: 'prog-struktury-02', typ: 'prog-struktury', poziom: 2, nazwa: 'Najtańszy laptop', polecenie: 'Zdefiniuj strukturę Laptop (model, ilość pamięci RAM w GB, cena). Napisz funkcję zwracającą wskaźnik na najtańszy laptop, który ma co najmniej podaną ilość RAM, albo NULL, gdy takiego nie ma.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>
#include <string.h>

typedef struct {
    char model[41];
    int ram;
    double cena;
} Laptop;

Laptop *najtanszy(Laptop t[], int n, int minRam) {
    Laptop *naj = NULL;
    for (int i = 0; i < n; i++)
        if (t[i].ram >= minRam && (naj == NULL || t[i].cena < naj->cena))
            naj = &t[i];
    return naj;
}`, main: r`int main(void) {
    Laptop t[4] = {{"A", 8, 1999}, {"B", 16, 3500}, {"C", 32, 6200}, {"D", 16, 3100}};
    int m;
    if (scanf("%d", &m) != 1) return 1;
    Laptop *p = najtanszy(t, 4, m);
    printf("%s\n", p ? p->model : "brak");
    return 0;
}`, testy: [{ we: '16', wy: 'D' }, { we: '4', wy: 'A' }, { we: '32', wy: 'C' }, { we: '64', wy: 'brak' }],
    wskazowka: 'Zacznij od wskaźnika NULL. Pierwszy pasujący element go zastąpi.', kroki: [{ t: 'naj == NULL w warunku przyjmuje pierwszy pasujący laptop.' }, { t: 'Kolejność ma znaczenie: naj->cena sprawdzasz dopiero, gdy naj nie jest NULL.' }] },
  { id: 'prog-struktury-03', typ: 'prog-struktury', poziom: 2, nazwa: 'Kopia z filtrem', polecenie: 'Zdefiniuj strukturę Film (tytuł, gatunek, rok). Napisz funkcję, która do drugiej tablicy kopiuje filmy podanego gatunku nakręcone po podanym roku i zwraca ich liczbę.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>
#include <string.h>

typedef struct {
    char tytul[51];
    char gatunek[21];
    int rok;
} Film;

int wybierz(const Film t[], int n, const char *gatunek, int rok, Film wynik[]) {
    int ile = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(t[i].gatunek, gatunek) == 0 && t[i].rok > rok)
            wynik[ile++] = t[i];
    return ile;
}`, main: r`int main(void) {
    Film t[4] = {{"F1", "dramat", 1999}, {"F2", "komedia", 2010}, {"F3", "dramat", 2015}, {"F4", "dramat", 2020}}, w[4];
    char g[21];
    int rok;
    if (scanf("%20s %d", g, &rok) != 2) return 1;
    int n = wybierz(t, 4, g, rok, w);
    printf("%d", n);
    for (int i = 0; i < n; i++) printf(" %s", w[i].tytul);
    printf("\n");
    return 0;
}`, testy: [{ we: 'dramat 2000', wy: '2 F3 F4' }, { we: 'komedia 2010', wy: '0' }, { we: 'horror 1900', wy: '0' }],
    wskazowka: 'Licznik wyników jest zarazem indeksem następnego wolnego miejsca.', kroki: [{ t: 'Gatunek porównaj przez strcmp.' }, { t: 'wynik[ile++] = t[i] kopiuje całą strukturę razem z napisami.' }] },
  { id: 'prog-struktury-04', typ: 'prog-struktury', poziom: 3, nazwa: 'Usuń ze zsunięciem', polecenie: 'Zdefiniuj strukturę Lot (numer, miasto docelowe, liczba wolnych miejsc). Napisz funkcję usuwającą z tablicy wszystkie loty bez wolnych miejsc. Pozostałe zsuń, zachowaj kolejność i zaktualizuj liczbę elementów.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>
#include <string.h>

typedef struct {
    int numer;
    char miasto[31];
    int wolne;
} Lot;

void usunPelne(Lot t[], int *n) {
    int j = 0;
    for (int i = 0; i < *n; i++)
        if (t[i].wolne > 0)
            t[j++] = t[i];
    *n = j;
}`, main: r`int main(void) {
    Lot t[10];
    int n = 0;
    while (n < 10 && scanf("%d %30s %d", &t[n].numer, t[n].miasto, &t[n].wolne) == 3) n++;
    usunPelne(t, &n);
    printf("%d", n);
    for (int i = 0; i < n; i++) printf(" %d:%s", t[i].numer, t[i].miasto);
    printf("\n");
    return 0;
}`, testy: [{ we: '1 Oslo 0 2 Rzym 5 3 Praga 0 4 Bonn 1', wy: '2 2:Rzym 4:Bonn' }, { we: '1 Oslo 0 2 Rzym 0', wy: '0' }, { we: '7 Lima 3', wy: '1 7:Lima' }],
    wskazowka: 'Ten sam pomysł co przy usuwaniu znaków: i czyta, j zapisuje.', kroki: [{ t: 'Zostawiasz loty z wolnymi miejscami, a nie szukasz tych do wyrzucenia.' }, { t: 'Nową liczbę elementów oddajesz przez wskaźnik n. Bez tego program główny jej nie pozna.' }] },
  { id: 'prog-struktury-05', typ: 'prog-struktury', poziom: 3, nazwa: 'Najmłodsza osoba', polecenie: 'Zdefiniuj strukturę Osoba z zagnieżdżoną strukturą Data (dzień, miesiąc, rok). Napisz funkcję zwracającą wskaźnik na najmłodszą osobę o podanej płci (\'K\' lub \'M\') albo NULL.', minZnakow: 180,
    rozwKod: r`#include <stdio.h>
#include <string.h>

typedef struct {
    int d, m, r;
} Data;

typedef struct {
    char nazwisko[31];
    char plec;
    Data ur;
} Osoba;

int pozniejsza(Data a, Data b) {
    if (a.r != b.r)
        return a.r > b.r;
    if (a.m != b.m)
        return a.m > b.m;
    return a.d > b.d;
}

Osoba *najmlodsza(Osoba t[], int n, char plec) {
    Osoba *naj = NULL;
    for (int i = 0; i < n; i++)
        if (t[i].plec == plec && (naj == NULL || pozniejsza(t[i].ur, naj->ur)))
            naj = &t[i];
    return naj;
}`, main: r`int main(void) {
    Osoba t[4] = {{"Lis", 'K', {30, 1, 2005}}, {"Kot", 'M', {1, 12, 2004}}, {"Sowa", 'K', {2, 11, 2005}}, {"Bak", 'M', {31, 12, 2004}}};
    char p;
    if (scanf(" %c", &p) != 1) return 1;
    Osoba *o = najmlodsza(t, 4, p);
    printf("%s\n", o ? o->nazwisko : "brak");
    return 0;
}`, testy: [{ we: 'K', wy: 'Sowa' }, { we: 'M', wy: 'Bak' }, { we: 'X', wy: 'brak' }],
    wskazowka: 'Najmłodsza osoba ma najpóźniejszą datę. Porównanie dat wydziel do osobnej funkcji.', kroki: [{ t: 'Daty porównujesz po kolei: rok, potem miesiąc, potem dzień.' }, { t: 'Reszta to szukanie maksimum z warunkiem, tak jak przy najtańszym laptopie.' }] },
  { id: 'prog-struktury-06', typ: 'prog-struktury', poziom: 2, nazwa: 'Najdłuższa nazwa', polecenie: 'Zdefiniuj strukturę Rzeka (nazwa, długość w km). Napisz funkcję zwracającą indeks rzeki o najdłuższej nazwie, a przy remisie tej, która jest dłuższa w kilometrach. Dla pustej tablicy zwróć -1.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>
#include <string.h>

typedef struct {
    char nazwa[41];
    double km;
} Rzeka;

int najdluzszaNazwa(const Rzeka t[], int n) {
    int naj = -1;
    for (int i = 0; i < n; i++) {
        if (naj == -1 || strlen(t[i].nazwa) > strlen(t[naj].nazwa) ||
            (strlen(t[i].nazwa) == strlen(t[naj].nazwa) && t[i].km > t[naj].km))
            naj = i;
    }
    return naj;
}`, main: r`int main(void) {
    Rzeka t[10];
    int n = 0;
    while (n < 10 && scanf("%40s %lf", t[n].nazwa, &t[n].km) == 2) n++;
    printf("%d\n", najdluzszaNazwa(t, n));
    return 0;
}`, testy: [{ we: 'Odra 854 Warta 808 Bobr 272', wy: '1' }, { we: 'Odra 854 Bzura 166 Warta 808', wy: '2' }, { we: '', wy: '-1' }],
    wskazowka: 'Warunek zmiany: dłuższa nazwa albo równa długość nazwy i więcej kilometrów.', kroki: [{ t: 'Start od -1 obsługuje od razu pustą tablicę.' }, { t: 'Remis rozstrzygasz drugim kryterium połączonym przez &&.' }] }
  ] });

const PLIKI = r`static void zrob(const char *n) {
    FILE *f = fopen(n, "wb");
    int x;
    while (scanf("%d", &x) == 1) fwrite(&x, sizeof x, 1, f);
    fclose(f);
}
static void pokaz(const char *n) {
    FILE *f = fopen(n, "rb");
    int x;
    printf("[");
    while (fread(&x, sizeof x, 1, f) == 1) printf(" %d", x);
    printf(" ]\n");
    fclose(f);
}
`;
const TEKST = r`static void zrob(const char *n) {
    FILE *f = fopen(n, "w");
    int x;
    while (scanf("%d", &x) == 1) fprintf(f, "%d ", x);
    fclose(f);
}
static void pokaz(const char *n) {
    FILE *f = fopen(n, "r");
    int x;
    printf("[");
    while (fscanf(f, "%d", &x) == 1) printf(" %d", x);
    printf(" ]\n");
    fclose(f);
}
`;
BAZA.dodajDzial({ id: 'prog-pliki', przedmiot: 'prog', zrodlo: 'Grupa 3 kolokwium. Nazwy plików są parametrami, liczba danych nieznana',
  teoria: [
    'Plik tekstowy: fopen(n, "r"), fscanf(f, "%d", &x), fprintf. Plik binarny: "rb", fread(&x, sizeof x, 1, f), fwrite.',
    'Czytanie do końca: while (fscanf(f, "%d", &x) == 1) albo while (fread(&x, sizeof x, 1, f) == 1).',
    'fseek(f, k * sizeof(int), SEEK_SET) ustawia plik na liczbie o indeksie k. fseek(f, 0, SEEK_END) i ftell(f) dają rozmiar w bajtach.',
    'Zmiana w istniejącym pliku binarnym: tryb "r+b". Między czytaniem a pisaniem musi być fseek.'
  ],
  metody: [{ nazwa: 'Zadanie z plikiem', kroki: [ 'Otwórz plik i sprawdź NULL. Przy dwóch plikach zamknij pierwszy, gdy drugi się nie otworzy.', 'Czytaj po jednej liczbie w warunku pętli.',
    'Nie używaj tablicy, gdy liczba danych jest nieznana.', 'Zamknij wszystkie pliki przez fclose.' ] }],
  pulapki: [ 'while (!feof(f)) przetwarza ostatnią liczbę dwa razy. Sprawdzaj wynik czytania.', 'Tryb "w" kasuje zawartość od razu przy otwarciu.', 'Pliku tekstowego nie zmienisz w miejscu, bo liczby mają różną długość. Użyj pliku pośredniego, remove i rename.', 'Odczyt przesuwa pozycję. Przed zapisem w to samo miejsce trzeba się cofnąć przez fseek.' ],
  zadania: [
  { id: 'prog-pliki-01', typ: 'prog-pliki', poziom: 1, nazwa: 'Średnia dodatnich z pliku tekstowego', polecenie: 'Plik tekstowy zawiera nieznaną liczbę liczb całkowitych. Napisz funkcję liczącą średnią liczb dodatnich. Zwraca 1 przy powodzeniu i 0, gdy pliku nie ma albo nie ma w nim liczb dodatnich.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>

int sredniaDodatnich(const char *nazwa, double *wynik) {
    FILE *f = fopen(nazwa, "r");
    if (f == NULL)
        return 0;
    int x, ile = 0;
    double suma = 0;
    while (fscanf(f, "%d", &x) == 1)
        if (x > 0) {
            suma += x;
            ile++;
        }
    fclose(f);
    if (ile == 0)
        return 0;
    *wynik = suma / ile;
    return 1;
}`, main: TEKST + r`int main(void) {
    double w = 0;
    zrob("dane.txt");
    pokaz("dane.txt");
    if (sredniaDodatnich("dane.txt", &w)) printf("%.2f\n", w);
    else printf("brak\n");
    printf("%d\n", sredniaDodatnich("nie-ma.txt", &w));
    return 0;
}`, testy: [{ we: '4 -2 5 0', wy: '[ 4 -2 5 0 ]\n4.50\n0' }, { we: '-1 -2', wy: '[ -1 -2 ]\nbrak\n0' }, { we: '', wy: '[ ]\nbrak\n0' }],
    wskazowka: 'Wynik oddaj przez wskaźnik, a return zostaw na informację o powodzeniu.', kroki: [{ t: 'Pętla kończy się, gdy fscanf nie wczyta liczby.' }, { t: 'fclose stoi przed sprawdzeniem ile, więc plik zamyka się zawsze.' }] },
  { id: 'prog-pliki-02', typ: 'prog-pliki', poziom: 2, nazwa: 'Kopia bez wielokrotności', polecenie: 'Napisz funkcję kopiującą z jednego pliku tekstowego do drugiego liczby całkowite, które nie dzielą się przez k. Zwraca liczbę skopiowanych liczb albo -1 przy błędzie otwarcia.', minZnakow: 150,
    rozwKod: r`#include <stdio.h>

int kopiujBez(const char *skad, const char *dokad, int k) {
    FILE *we = fopen(skad, "r");
    if (we == NULL)
        return -1;
    FILE *wy = fopen(dokad, "w");
    if (wy == NULL) {
        fclose(we);
        return -1;
    }
    int x, ile = 0;
    while (fscanf(we, "%d", &x) == 1)
        if (x % k != 0) {
            fprintf(wy, "%d\n", x);
            ile++;
        }
    fclose(we);
    fclose(wy);
    return ile;
}`, main: TEKST + r`int main(void) {
    zrob("a.txt");
    printf("%d\n", kopiujBez("a.txt", "b.txt", 3));
    pokaz("b.txt");
    printf("%d\n", kopiujBez("nie-ma.txt", "c.txt", 3));
    return 0;
}`, testy: [{ we: '1 3 5 -6 7', wy: '3\n[ 1 5 7 ]\n-1' }, { we: '', wy: '0\n[ ]\n-1' }],
    wskazowka: 'Dwa pliki naraz: jeden do czytania, drugi do pisania.', kroki: [{ t: 'Gdy drugi plik się nie otworzy, zamknij pierwszy.' }, { t: 'Liczby rozdziel znakiem nowej linii lub spacją, inaczej skleją się w jedną.' }] },
  { id: 'prog-pliki-03', typ: 'prog-pliki', poziom: 2, nazwa: 'Pozycja maksimum w pliku binarnym', polecenie: 'Plik binarny zawiera nieznaną liczbę liczb int. Napisz funkcję zwracającą pozycję (od 0) największej liczby, a przy powtórzeniach pierwszej z nich. Bez tablicy. Dla pustego pliku lub błędu zwróć -1.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>

long pozycjaMax(const char *nazwa) {
    FILE *f = fopen(nazwa, "rb");
    if (f == NULL)
        return -1;
    int x, max = 0;
    long poz = -1, i = 0;
    while (fread(&x, sizeof x, 1, f) == 1) {
        if (poz == -1 || x > max) {
            max = x;
            poz = i;
        }
        i++;
    }
    fclose(f);
    return poz;
}`, main: PLIKI + r`int main(void) {
    zrob("d.bin");
    pokaz("d.bin");
    printf("%ld\n", pozycjaMax("d.bin"));
    return 0;
}`, testy: [{ we: '3 9 2 9', wy: '[ 3 9 2 9 ]\n1' }, { we: '-5 -3 -8', wy: '[ -5 -3 -8 ]\n1' }, { we: '', wy: '[ ]\n-1' }],
    wskazowka: 'Pamiętaj dwie rzeczy: największą wartość i jej pozycję. Numer bieżącej liczby licz osobno.', kroki: [{ t: 'poz == -1 oznacza, że nie wczytano jeszcze żadnej liczby.' }, { t: 'i rośnie w każdym obrocie, a poz tylko przy nowym maksimum.' }] },
  { id: 'prog-pliki-04', typ: 'prog-pliki', poziom: 2, nazwa: 'Podwój N-tą liczbę', polecenie: 'Napisz funkcję, która w pliku binarnym z liczbami int podwaja liczbę na pozycji N (od 0). Zwraca 1 przy powodzeniu, 0 przy błędzie lub gdy pozycja nie istnieje. Bez tablicy.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>

int podwoj(const char *nazwa, long n) {
    FILE *f = fopen(nazwa, "r+b");
    if (f == NULL)
        return 0;
    int x, ok = 0;
    long poz = n * (long)sizeof x;
    if (n >= 0 && fseek(f, poz, SEEK_SET) == 0 && fread(&x, sizeof x, 1, f) == 1) {
        x *= 2;
        fseek(f, poz, SEEK_SET);
        ok = fwrite(&x, sizeof x, 1, f) == 1;
    }
    fclose(f);
    return ok;
}`, main: PLIKI + r`int main(void) {
    long n;
    if (scanf("%ld", &n) != 1) return 1;
    zrob("d.bin");
    printf("%d\n", podwoj("d.bin", n));
    pokaz("d.bin");
    return 0;
}`, testy: [{ we: '2 5 6 7 8', wy: '1\n[ 5 6 14 8 ]' }, { we: '0 5', wy: '1\n[ 10 ]' }, { we: '4 5 6', wy: '0\n[ 5 6 ]' }, { we: '-1 5', wy: '0\n[ 5 ]' }],
    wskazowka: 'Tryb "r+b". Po odczycie pozycja jest już za liczbą, więc przed zapisem się cofnij.', kroki: [{ t: 'Pozycja w bajtach to n · sizeof(int).' }, { t: 'fseek za koniec pliku się udaje, dlatego o istnieniu liczby decyduje wynik fread.' }, { t: 'Drugi fseek cofa plik i jest wymagany między czytaniem a pisaniem.' }] },
  { id: 'prog-pliki-05', typ: 'prog-pliki', poziom: 3, nazwa: 'Odwróć plik binarny', polecenie: 'Napisz funkcję odwracającą kolejność liczb int w pliku binarnym, w tym samym pliku i bez tablicy. Zwraca 1 przy powodzeniu, 0 gdy pliku nie ma.', minZnakow: 180,
    rozwKod: r`#include <stdio.h>

int odwroc(const char *nazwa) {
    FILE *f = fopen(nazwa, "r+b");
    if (f == NULL)
        return 0;
    const long R = (long)sizeof(int);
    fseek(f, 0, SEEK_END);
    long l = 0, p = ftell(f) / R - 1;
    while (l < p) {
        int a, b;
        fseek(f, l * R, SEEK_SET);
        if (fread(&a, sizeof a, 1, f) != 1)
            break;
        fseek(f, p * R, SEEK_SET);
        if (fread(&b, sizeof b, 1, f) != 1)
            break;
        fseek(f, l * R, SEEK_SET);
        fwrite(&b, sizeof b, 1, f);
        fseek(f, p * R, SEEK_SET);
        fwrite(&a, sizeof a, 1, f);
        l++;
        p--;
    }
    fclose(f);
    return 1;
}`, main: PLIKI + r`int main(void) {
    zrob("d.bin");
    printf("%d\n", odwroc("d.bin"));
    pokaz("d.bin");
    return 0;
}`, testy: [{ we: '1 2 3 4 5', wy: '1\n[ 5 4 3 2 1 ]' }, { we: '1 2', wy: '1\n[ 2 1 ]' }, { we: '9', wy: '1\n[ 9 ]' }, { we: '', wy: '1\n[ ]' }],
    wskazowka: 'Jak odwracanie tablicy: zamieniaj pierwszą z ostatnią, drugą z przedostatnią. Zamiast t[i] masz fseek.', kroki: [{ t: 'Liczbę elementów dają fseek na koniec i ftell podzielone przez rozmiar liczby.' }, { t: 'Każdy odczyt i zapis poprzedza fseek.' }, { t: 'Pętla kończy się, gdy indeksy się spotkają.' }] },
  { id: 'prog-pliki-06', typ: 'prog-pliki', poziom: 3, nazwa: 'Plik pośredni', polecenie: 'Plik tekstowy zawiera nieznaną liczbę liczb całkowitych. Napisz funkcję, która w tym samym pliku zeruje wszystkie liczby większe od podanego progu. Bez tablic, użyj pliku pośredniego. Zwraca 1 przy powodzeniu.', minZnakow: 180,
    rozwKod: r`#include <stdio.h>

int zerujWieksze(const char *nazwa, int prog) {
    const char *pom = "pomocniczy.tmp";
    FILE *we = fopen(nazwa, "r");
    if (we == NULL)
        return 0;
    FILE *wy = fopen(pom, "w");
    if (wy == NULL) {
        fclose(we);
        return 0;
    }
    int x;
    while (fscanf(we, "%d", &x) == 1)
        fprintf(wy, "%d ", x > prog ? 0 : x);
    fclose(we);
    fclose(wy);
    remove(nazwa);
    return rename(pom, nazwa) == 0;
}`, main: TEKST + r`int main(void) {
    int p;
    if (scanf("%d", &p) != 1) return 1;
    zrob("a.txt");
    printf("%d\n", zerujWieksze("a.txt", p));
    pokaz("a.txt");
    return 0;
}`, testy: [{ we: '10 3 15 10 -7 100', wy: '1\n[ 3 0 10 -7 0 ]' }, { we: '0', wy: '1\n[ ]' }],
    wskazowka: 'Przepisz wszystko do drugiego pliku, już ze zmianami. Potem podmień pliki.', kroki: [{ t: 'Oba pliki zamknij przed remove i rename.' }, { t: 'remove usuwa stary plik, a rename nadaje pomocniczemu jego nazwę.' }] }
  ] });

BAZA.dodajDzial({ id: 'prog-pamiec', przedmiot: 'prog', zrodlo: 'Grupa 4 kolokwium. Tablice liczb, struktur i wskaźników na teksty',
  teoria: [
    'Tablica n liczb: int *t = (int *)malloc(n * sizeof(int)); Sprawdź NULL. Na końcu free(t). W C++ odpowiednik to new int[n] i delete[] t.',
    'Tekst: malloc(strlen(s) + 1), bo potrzebne jest miejsce na \'\\0\'.',
    'Tablica wskaźników na teksty ma typ char **. Najpierw przydziel tablicę wskaźników, potem osobno każdy tekst.',
    'realloc zmienia rozmiar i może przenieść dane. Wynik przypisz najpierw do zmiennej pomocniczej.'
  ],
  metody: [{ nazwa: 'Funkcja zwracająca nową tablicę', kroki: [ 'Przejdź dane raz i policz, ile elementów będzie w wyniku.', 'Przydziel dokładnie tyle miejsca. Sprawdź NULL.', 'Przejdź drugi raz i przepisz.', 'Rozmiar oddaj przez wskaźnik, a adres tablicy przez return. Pamięć zwalnia ten, kto wywołał funkcję.' ] }],
  pulapki: [ 'sizeof(t) dla wskaźnika nie daje rozmiaru tablicy. Rozmiar przekazuj osobno.', 'free tablicy wskaźników nie zwalnia tekstów. Najpierw zwolnij każdy tekst, potem tablicę.', 'Pamięci z malloc nie zwalniaj przez delete, a z new przez free.', 't = realloc(t, ...) przy błędzie gubi stary adres.' ],
  zadania: [
  { id: 'prog-pamiec-01', typ: 'prog-pamiec', poziom: 1, nazwa: 'Tablica kwadratów', polecenie: 'Napisz funkcję, która przydziela tablicę n liczb int, wypełnia ją kwadratami liczb od 1 do n i zwraca jej adres. Dla n <= 0 lub braku pamięci zwraca NULL.', minZnakow: 90,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>

int *kwadraty(int n) {
    if (n <= 0)
        return NULL;
    int *t = (int *)malloc(n * sizeof(int));
    if (t == NULL)
        return NULL;
    for (int i = 0; i < n; i++)
        t[i] = (i + 1) * (i + 1);
    return t;
}`, main: r`int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int *t = kwadraty(n);
    if (t == NULL) printf("NULL");
    else for (int i = 0; i < n; i++) printf("%d ", t[i]);
    printf("\n");
    free(t);
    return 0;
}`, testy: [{ we: '4', wy: '1 4 9 16' }, { we: '1', wy: '1' }, { we: '0', wy: 'NULL' }],
    wskazowka: 'malloc, sprawdzenie NULL, pętla, return.', kroki: [{ t: 'Zwykłej tablicy lokalnej nie wolno zwrócić, bo znika po wyjściu z funkcji. Pamięć z malloc zostaje.' }, { t: 'free wywołuje program główny, gdy skończy używać tablicy.' }] },
  { id: 'prog-pamiec-02', typ: 'prog-pamiec', poziom: 2, nazwa: 'Tylko parzyste', polecenie: 'Napisz funkcję, która z tablicy n liczb int tworzy nową, dynamiczną tablicę zawierającą tylko liczby parzyste, bez nadmiaru pamięci. Zwraca jej adres, a rozmiar oddaje przez parametr. Gdy parzystych nie ma, zwraca NULL i rozmiar 0.', minZnakow: 160,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>

int *parzyste(const int t[], int n, int *ile) {
    *ile = 0;
    for (int i = 0; i < n; i++)
        if (t[i] % 2 == 0)
            (*ile)++;
    if (*ile == 0)
        return NULL;
    int *w = (int *)malloc(*ile * sizeof(int));
    if (w == NULL) {
        *ile = 0;
        return NULL;
    }
    int j = 0;
    for (int i = 0; i < n; i++)
        if (t[i] % 2 == 0)
            w[j++] = t[i];
    return w;
}`, main: r`int main(void) {
    int t[50], n = 0, ile;
    while (n < 50 && scanf("%d", &t[n]) == 1) n++;
    int *w = parzyste(t, n, &ile);
    printf("%d:", ile);
    for (int i = 0; i < ile; i++) printf(" %d", w[i]);
    printf("\n");
    free(w);
    return 0;
}`, testy: [{ we: '1 2 3 4 -6 0', wy: '4: 2 4 -6 0' }, { we: '1 3', wy: '0:' }, { we: '', wy: '0:' }],
    wskazowka: 'Dwa przejścia: najpierw liczysz, potem przepisujesz.', kroki: [{ t: '(*ile)++ wymaga nawiasu. Samo *ile++ przesuwa wskaźnik.' }, { t: 'Rozmiar znasz przed malloc, więc przydzielasz dokładnie tyle, ile trzeba.' }] },
  { id: 'prog-pamiec-03', typ: 'prog-pamiec', poziom: 3, nazwa: 'Nowa tablica struktur', polecenie: 'Dana jest struktura Pomiar (nazwa czujnika, wartość). Napisz funkcję zwracającą dynamiczną tablicę wszystkich pomiarów z podanego czujnika. Liczbę pomiarów oddaj przez parametr.', minZnakow: 170,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char czujnik[21];
    double wartosc;
} Pomiar;

Pomiar *zCzujnika(const Pomiar t[], int n, const char *nazwa, int *ile) {
    *ile = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(t[i].czujnik, nazwa) == 0)
            (*ile)++;
    if (*ile == 0)
        return NULL;
    Pomiar *w = (Pomiar *)malloc(*ile * sizeof(Pomiar));
    if (w == NULL) {
        *ile = 0;
        return NULL;
    }
    int j = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(t[i].czujnik, nazwa) == 0)
            w[j++] = t[i];
    return w;
}`, main: r`int main(void) {
    Pomiar t[4] = {{"T1", 20.5}, {"T2", 7}, {"T1", 21}, {"P1", 1013}};
    char c[21];
    int ile;
    if (scanf("%20s", c) != 1) return 1;
    Pomiar *w = zCzujnika(t, 4, c, &ile);
    printf("%d:", ile);
    for (int i = 0; i < ile; i++) printf(" %.1f", w[i].wartosc);
    printf("\n");
    free(w);
    return 0;
}`, testy: [{ we: 'T1', wy: '2: 20.5 21.0' }, { we: 'P1', wy: '1: 1013.0' }, { we: 'X', wy: '0:' }],
    wskazowka: 'Tak samo jak z liczbami, tylko sizeof(Pomiar) i strcmp w warunku.', kroki: [{ t: 'Schemat jest zawsze ten sam: policz, przydziel, przepisz.' }, { t: 'w[j++] = t[i] kopiuje całą strukturę.' }] },
  { id: 'prog-pamiec-04', typ: 'prog-pamiec', poziom: 3, nazwa: 'Kopia tablicy tekstów', polecenie: 'Dana jest tablica n wskaźników na teksty. Napisz funkcję tworzącą jej pełną kopię: nową tablicę wskaźników i nową pamięć na każdy tekst, dokładnie tyle, ile trzeba. Napisz też funkcję zwalniającą taką kopię. Możesz założyć, że pamięci wystarczy.', minZnakow: 180,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char **kopia(const char *const t[], int n) {
    char **w = (char **)malloc(n * sizeof(char *));
    for (int i = 0; i < n; i++) {
        w[i] = (char *)malloc(strlen(t[i]) + 1);
        strcpy(w[i], t[i]);
    }
    return w;
}

void zwolnij(char **t, int n) {
    for (int i = 0; i < n; i++)
        free(t[i]);
    free(t);
}`, main: r`int main(void) {
    const char *t[3] = {"ala", "", "ma kota"};
    char **w = kopia(t, 3);
    w[0][0] = 'A';
    printf("%s|%s|%s|%s\n", t[0], w[0], w[1], w[2]);
    zwolnij(w, 3);
    return 0;
}`, testy: [{ we: '', wy: 'ala|Ala||ma kota' }],
    wskazowka: 'Dwa poziomy: tablica wskaźników, a potem osobno pamięć na każdy tekst.', kroki: [{ t: 'Samo w[i] = t[i] skopiowałoby adres, a nie tekst.' }, { t: 'Zwalniasz w odwrotnej kolejności: najpierw teksty, potem tablicę.' }] },
  { id: 'prog-pamiec-05', typ: 'prog-pamiec', poziom: 3, nazwa: 'Plik do tablicy dynamicznej', polecenie: 'Plik tekstowy zawiera nieznaną liczbę liczb całkowitych. Napisz funkcję, która wczytuje je do dynamicznej tablicy dokładnego rozmiaru, zwraca jej adres, a rozmiar oddaje przez parametr. Dla braku pliku lub pustego pliku zwraca NULL i rozmiar 0.', minZnakow: 180,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>

int *wczytaj(const char *nazwa, int *n) {
    *n = 0;
    FILE *f = fopen(nazwa, "r");
    if (f == NULL)
        return NULL;
    int x, *t = NULL;
    while (fscanf(f, "%d", &x) == 1)
        (*n)++;
    if (*n > 0)
        t = (int *)malloc(*n * sizeof(int));
    if (t == NULL)
        *n = 0;
    rewind(f);
    for (int i = 0; i < *n; i++)
        if (fscanf(f, "%d", &t[i]) != 1)
            break;
    fclose(f);
    return t;
}`, main: TEKST + r`int main(void) {
    int n;
    zrob("a.txt");
    pokaz("a.txt");
    int *t = wczytaj("a.txt", &n);
    printf("%d:", n);
    for (int i = 0; i < n; i++) printf(" %d", t[i]);
    printf("\n");
    free(t);
    t = wczytaj("nie-ma.txt", &n);
    printf("%d %d\n", t == NULL, n);
    return 0;
}`, testy: [{ we: '5 -2 9', wy: '[ 5 -2 9 ]\n3: 5 -2 9\n1 0' }, { we: '', wy: '[ ]\n0:\n1 0' }],
    wskazowka: 'Przeczytaj plik dwa razy: najpierw policz, potem wczytaj. Na początek wraca rewind.', kroki: [{ t: 'Pierwsze przejście liczy liczby.' }, { t: 'rewind(f) ustawia plik na początek.' }, { t: 'Alternatywa to jedno przejście z realloc.' }] },
  { id: 'prog-pamiec-06', typ: 'prog-pamiec', poziom: 2, nazwa: 'Sklej dwa teksty', polecenie: 'Napisz funkcję, która zwraca nowy, dynamicznie przydzielony tekst złożony z dwóch podanych, rozdzielonych jedną spacją. Przydziel dokładnie tyle pamięci, ile trzeba.', minZnakow: 80,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char *sklej(const char *a, const char *b) {
    char *w = (char *)malloc(strlen(a) + strlen(b) + 2);
    if (w == NULL)
        return NULL;
    strcpy(w, a);
    strcat(w, " ");
    strcat(w, b);
    return w;
}`, main: r`int main(void) {
    char *w = sklej("Politechnika", "Wroclawska"), *p = sklej("", "");
    printf("[%s][%s]\n", w, p);
    free(w);
    free(p);
    return 0;
}`, testy: [{ we: '', wy: '[Politechnika Wroclawska][ ]' }],
    wskazowka: 'Policz znaki: oba teksty, spacja i \'\\0\'.', kroki: [{ t: 'Stąd + 2: jeden bajt na spację, jeden na \'\\0\'.' }, { t: 'strcpy zapisuje pierwszy tekst, a strcat dokleja kolejne.' }] }
  ] });
})();
