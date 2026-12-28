// Lekcje od zera i fiszki: programowanie, telekomunikacja, technologie informacyjne, miernictwo. Opis pól: CONTRIBUTING.md
(() => { const r = String.raw;
BAZA.lekcje = Object.assign(BAZA.lekcje || {}, {
'prog-petle': {
  cz: [
    ['Tablica to rząd szufladek', 'Szufladki mają numery od 0. Tablica z 5 elementami ma więc numery 0, 1, 2, 3, 4 i nie ma numeru 5. Sięgnięcie do niego to błąd, którego kompilator często nie pokaże.', 'int t[5] = {4, 7, 1, 9, 3};\nt[0]   // 4, pierwszy\nt[4]   // 3, ostatni\nt[5]   // błąd: poza tablicą'],
    ['Pętla przechodzi po szufladkach', 'Pętla for ma trzy części: start, warunek i krok. Czytaj ją tak: zacznij od 0, dopóki i jest mniejsze od n, po każdym obrocie zwiększ i o 1.', 'for (int i = 0; i < n; i++)\n    suma += t[i];'],
    ['Wzorzec: szukanie największego', 'Załóż, że największy jest pierwszy. Przejdź po reszcie i popraw zdanie, gdy znajdziesz większy. Nie zaczynaj od 0, bo wszystkie liczby mogą być ujemne.'],
    ['Czytanie do końca danych', 'scanf zwraca liczbę wczytanych wartości. Dopóki zwraca 1, dane jeszcze są.', 'while (scanf("%d", &x) == 1)\n    suma += x;']],
  prz: { tr: 'Program znajduje największą liczbę w tablicy.', kroki: ['Zmienna max dostaje pierwszy element.', 'Pętla idzie od indeksu 1, bo zerowy już sprawdzony.', 'Gdy element jest większy, zastępuje max.'], kod: '#include <stdio.h>\n\nint main(void) {\n    int t[5] = {4, 7, 1, 9, 3};\n    int max = t[0];\n    for (int i = 1; i < 5; i++)\n        if (t[i] > max) max = t[i];\n    printf("%d\\n", max);\n    return 0;\n}', wy: '9' },
  py: ['Tablica ma n elementów. Który warunek pętli jest poprawny?', ['i < n', 'i <= n', 'i == n'], 'Ostatni indeks to n - 1. Warunek i <= n wychodzi poza tablicę.'],
  f: [['Jakie indeksy ma int t[8]?', 'Od 0 do 7'], ['Co zwraca scanf?', 'Liczbę poprawnie wczytanych wartości.'], ['Od czego zacząć szukanie maksimum?', 'Od pierwszego elementu, a nie od 0.'], ['Dlaczego funkcja dostaje też długość tablicy?', 'Bo dostaje tylko adres i sama długości nie zna.'], ['Jak czytać liczby do końca danych?', 'while (scanf("%d", &x) == 1)']] },
'prog-funkcje': {
  cz: [
    ['Funkcja to osobny przepis', 'Ma nazwę, składniki (parametry) i wynik (return). Typ przed nazwą mówi, co zwraca. void znaczy, że nic.', 'int kwadrat(int x) {\n    return x * x;\n}'],
    ['Kopia: oryginał jest bezpieczny', 'Zwykły parametr to kserokopia. Możesz po niej mazać, a oryginał w main się nie zmieni.', 'void zmien(int x) { x = 5; }\nint a = 1;\nzmien(a);   // a dalej równe 1'],
    ['Adres: wpuszczasz do domu', 'Podajesz adres zmiennej, a funkcja pod nim zapisuje. W wywołaniu stoi &, a w funkcji gwiazdka. Dlatego scanf też potrzebuje &.', 'void zmien(int *x) { *x = 5; }\nint a = 1;\nzmien(&a);  // a równe 5'],
    ['Referencja: druga nazwa', 'Tylko w C++. Zapis int &x sprawia, że x to ta sama zmienna pod inną nazwą. Wywołujesz zwyczajnie: zmien(a).']],
  prz: { tr: 'Funkcja zwraca dwa wyniki naraz: sumę i iloczyn. Return zwróci tylko jeden, więc oba idą przez adres.', kroki: ['Dwa pierwsze parametry to dane, dwa następne to adresy na wyniki.', 'Zapis pod adres robi gwiazdka.', 'W main podajesz &s i &i.'], kod: '#include <stdio.h>\n\nvoid licz(int a, int b, int *suma, int *iloczyn) {\n    *suma = a + b;\n    *iloczyn = a * b;\n}\n\nint main(void) {\n    int s, i;\n    licz(3, 4, &s, &i);\n    printf("%d %d\\n", s, i);\n    return 0;\n}', wy: '7 12' },
  py: ['Funkcja ma parametr int *p. Jak wywołać ją dla zmiennej int a?', ['f(&a)', 'f(a)', 'f(*a)'], 'Funkcja czeka na adres, a adres zmiennej daje znak &.'],
  f: [['Czy f(int x) może zmienić zmienną z main?', 'Nie, dostaje kopię.'], ['Jak funkcja w C zmienia zmienną z main?', 'Dostaje adres: f(int *x), wywołanie f(&a), zapis *x = ...'], ['Czym jest int &x w parametrze?', 'Referencją, czyli drugą nazwą zmiennej. Tylko C++.'], ['Jak zwrócić kilka wyników?', 'Przez adresy podane jako parametry albo przez strukturę.'], ['Czy funkcja może zmienić tablicę z main?', 'Tak, bo dostaje adres jej pierwszego elementu.'], ['Po co const przed parametrem?', 'Żeby funkcja nie mogła zmienić danych.']] },
'prog-wskazniki': {
  cz: [
    ['Wskaźnik to karteczka z adresem', 'Zmienna to dom, a wskaźnik to karteczka z jego adresem. Znak & pyta „jaki to adres?”, a gwiazdka znaczy „idź pod ten adres”.', 'int a = 7;\nint *p = &a;  // p ma adres a\n*p = 9;       // teraz a == 9'],
    ['Wskaźnik i tablica', 'Nazwa tablicy działa jak adres pierwszego elementu. p + 1 to następny element. Dlatego t[i] i *(t + i) znaczą to samo.'],
    ['Napis to tablica znaków z zerem', 'Na końcu stoi niewidoczny znak \'\\0\'. To po nim funkcje poznają koniec. Napis „kot” zajmuje więc 4 miejsca.', 'char s[] = "kot";\n// \'k\' \'o\' \'t\' \'\\0\''],
    ['Przejście po napisie', 'Nie musisz znać długości. Idź, aż trafisz na \'\\0\'. Napisów nie porównuj przez ==, bo to porówna adresy. Użyj strcmp.', 'for (int i = 0; s[i] != \'\\0\'; i++)']],
  prz: { tr: 'Program liczy litery a w napisie, idąc wskaźnikiem.', kroki: ['p wskazuje pierwszy znak.', 'Dopóki pod p nie ma \'\\0\', sprawdzaj i przesuwaj p.', 'p++ to krok do następnego znaku.'], kod: '#include <stdio.h>\n\nint main(void) {\n    const char *p = "Barbara";\n    int ile = 0;\n    while (*p != \'\\0\') {\n        if (*p == \'a\') ile++;\n        p++;\n    }\n    printf("%d\\n", ile);\n    return 0;\n}', wy: '3' },
  py: ['Ile bajtów potrzeba na napis „dom”?', ['4', '3', '5'], 'Trzy litery i znak końca \'\\0\'.'],
  f: [['Co daje &x?', 'Adres zmiennej x'], ['Co daje *p?', 'Wartość pod adresem p'], ['Inny zapis t[i]', '*(t + i)'], ['Czym kończy się napis w C?', 'Znakiem \'\\0\''], ['Jak porównać napisy?', 'strcmp(a, b) == 0 znaczy, że są równe.'], ['Czy strlen liczy znak \'\\0\'?', 'Nie']] },
'prog-napisy': {
  cz: [
    ['Dwa palce: czytam i piszę', 'Żeby usunąć znaki, nie potrzebujesz drugiej tablicy. Palec i czyta każdy znak, palec j wskazuje, gdzie pisać. Gdy znak ma zostać, przepisujesz go i przesuwasz j. Na końcu dopisz \'\\0\'.', 'int j = 0;\nfor (int i = 0; s[i]; i++)\n    if (s[i] != \' \')\n        s[j++] = s[i];\ns[j] = \'\\0\';'],
    ['Wstawianie: najpierw zrób miejsce', 'Znaki po prawej przesuń o jeden w prawo, zaczynając od końca. Gdybyś zaczął od lewej, nadpisałbyś dane, których jeszcze nie przeniosłeś. Tablica musi mieć wolne miejsce.'],
    ['Wyrazy', 'Schemat jest zawsze ten sam: pomiń spacje, zapamiętaj początek, idź do spacji lub końca. Masz początek i długość wyrazu, a dalej robisz to, czego chce zadanie.'],
    ['Znaki to liczby', 'Cyfra na liczbę: c - \'0\'. Funkcje isdigit, isalpha, isspace, tolower i toupper są w ctype.h. Przekazuj im (unsigned char)c.']],
  prz: { tr: 'Funkcja usuwa z napisu wszystkie cyfry, w miejscu.', kroki: ['i czyta, j pisze.', 'Znak, który nie jest cyfrą, zostaje.', 'Na końcu koniecznie \'\\0\', bo inaczej zostanie stary ogon.'], kod: '#include <stdio.h>\n#include <ctype.h>\n\nvoid usunCyfry(char *s) {\n    int j = 0;\n    for (int i = 0; s[i] != \'\\0\'; i++)\n        if (!isdigit((unsigned char)s[i]))\n            s[j++] = s[i];\n    s[j] = \'\\0\';\n}\n\nint main(void) {\n    char s[] = "a1b22c";\n    usunCyfry(s);\n    printf("%s\\n", s);\n    return 0;\n}', wy: 'abc' },
  py: ['Usunąłeś znaki metodą dwóch indeksów. Co na końcu?', ['s[j] = \'\\0\'', 's[i] = \'\\0\'', 'Nic, napis sam się skróci'], 'Nowy koniec jest tam, gdzie skończyło pisanie, czyli w j.'],
  f: [['Usuwanie znaków w miejscu', 'Dwa indeksy: i czyta, j pisze to, co zostaje. Na końcu s[j] = \'\\0\'.'], ['Wstawianie znaku w środek', 'Przesuń ogon w prawo od końca, razem z \'\\0\', potem wpisz znak.'], ['memmove a memcpy', 'memmove działa też, gdy fragmenty się nakładają.'], ['Cyfra jako znak na liczbę', 'c - \'0\''], ['Jak znaleźć kolejny wyraz?', 'Pomiń spacje, zapamiętaj początek, idź do spacji lub \'\\0\'.'], ['Gdzie są isdigit i toupper?', 'W ctype.h']] },
'prog-struktury': {
  cz: [
    ['Struktura to formularz', 'Łączy kilka pól w jedną rzecz: towar ma nazwę i cenę. Definicję piszesz raz, nad funkcjami. Po klamrze musi być średnik.', 'typedef struct {\n    char nazwa[31];\n    double cena;\n} Towar;'],
    ['Kropka i strzałka', 'Masz samą strukturę: kropka. Masz wskaźnik na nią: strzałka. Element tablicy t[i] to struktura, więc t[i].cena.'],
    ['Napisów nie przypisuj', 'Do pola char nazwa[31] nie wpiszesz tekstu znakiem =. Użyj strcpy, a do porównania strcmp. Całą strukturę skopiujesz zwykłym =, razem z napisem.'],
    ['Usuwanie z tablicy', 'To te same dwa palce co w napisach: przepisuj tylko elementy, które zostają. Na końcu zmniejsz liczbę elementów przez wskaźnik, żeby main o tym wiedział.']],
  prz: { tr: 'Funkcja usuwa towary droższe niż limit i poprawia ich liczbę.', kroki: ['n przychodzi przez adres, bo ma się zmienić.', 'Zostają tylko towary z ceną do limitu.', 'Na końcu *n = j.'], kod: '#include <stdio.h>\n\ntypedef struct {\n    char nazwa[31];\n    double cena;\n} Towar;\n\nvoid usunDrogie(Towar *t, int *n, double limit) {\n    int j = 0;\n    for (int i = 0; i < *n; i++)\n        if (t[i].cena <= limit)\n            t[j++] = t[i];\n    *n = j;\n}\n\nint main(void) {\n    Towar t[3] = {{"mleko", 4.5}, {"kawa", 30.0}, {"chleb", 6.0}};\n    int n = 3;\n    usunDrogie(t, &n, 10.0);\n    for (int i = 0; i < n; i++)\n        printf("%s %.2f\\n", t[i].nazwa, t[i].cena);\n    return 0;\n}', wy: 'mleko 4.50\nchleb 6.00' },
  py: ['Masz Towar *p. Jak odczytać cenę?', ['p->cena', 'p.cena', '*p.cena'], 'Przez wskaźnik używasz strzałki. Zapis *p.cena nie zadziała, bo kropka wiąże mocniej niż gwiazdka.'],
  f: [['Pole elementu tablicy struktur', 't[i].cena'], ['Pole przez wskaźnik', 'p->cena, czyli (*p).cena'], ['Jak wpisać tekst do pola char nazwa[31]?', 'strcpy(t.nazwa, "tekst")'], ['Czy strukturę można skopiować znakiem =?', 'Tak, razem z tablicami w środku.'], ['Co musi stać po klamrze definicji struktury?', 'Średnik (przy typedef najpierw nazwa typu).']] },
'prog-pliki': {
  cz: [
    ['Otwórz, sprawdź, zamknij', 'fopen daje uchwyt do pliku albo NULL, gdy się nie uda. Zawsze to sprawdź. Na końcu fclose, bo inaczej część danych może się nie zapisać.', 'FILE *f = fopen(nazwa, "r");\nif (f == NULL) return -1;\n...\nfclose(f);'],
    ['Tryby', '"r" czyta. "w" tworzy od nowa i kasuje starą zawartość! "a" dopisuje na końcu. Litera b oznacza plik binarny, a plus pozwala i czytać, i pisać.'],
    ['Tekstowy a binarny', 'W tekstowym liczba 1000 to cztery znaki: fscanf i fprintf. W binarnym to surowe bajty z pamięci, zwykle 4 na int: fread i fwrite. Binarnego nie przeczytasz w notatniku.'],
    ['Pętla po pliku', 'Warunkiem niech będzie samo czytanie. Pętla z feof czyta ostatni element dwa razy, bo koniec pliku widać dopiero po nieudanej próbie.', 'while (fread(&x, sizeof x, 1, f) == 1)\n    suma += x;']],
  prz: { tr: 'Program zapisuje trzy liczby binarnie i odczytuje tylko drugą.', kroki: ['Tryb "wb+" tworzy plik do pisania i czytania.', 'fseek przeskakuje jedną liczbę od początku.', 'fread czyta tę, na której stoisz.'], kod: '#include <stdio.h>\n\nint main(void) {\n    int t[3] = {10, 20, 30}, x = 0;\n    FILE *f = fopen("dane.bin", "wb+");\n    if (f == NULL) return 1;\n    fwrite(t, sizeof(int), 3, f);\n    fseek(f, 1 * (long)sizeof(int), SEEK_SET);\n    if (fread(&x, sizeof x, 1, f) == 1)\n        printf("%d\\n", x);\n    fclose(f);\n    remove("dane.bin");\n    return 0;\n}', wy: '20' },
  py: ['Co zrobi fopen("dane.txt", "w"), gdy plik już istnieje?', ['Skasuje jego zawartość', 'Dopisze na końcu', 'Zwróci NULL'], 'Tryb "w" zaczyna od pustego pliku. Do dopisywania jest "a".'],
  f: [['Co zwraca fopen przy błędzie?', 'NULL'], ['Tryb do zmiany istniejącego pliku binarnego', '"r+b"'], ['Czytanie jednej liczby binarnie', 'fread(&x, sizeof x, 1, f) == 1'], ['Skok do liczby o indeksie k', 'fseek(f, k * sizeof(int), SEEK_SET)'], ['Rozmiar pliku w bajtach', 'fseek(f, 0, SEEK_END), potem ftell(f)'], ['Dlaczego nie while (!feof(f))?', 'Ostatni element przetworzy się dwa razy.'], ['Co jest potrzebne między czytaniem a pisaniem?', 'fseek']] },
'prog-pamiec': {
  cz: [
    ['Po co malloc', 'Gdy rozmiar znasz dopiero w trakcie działania, prosisz system o pamięć. malloc daje adres kawałka albo NULL. Ta pamięć zostaje po wyjściu z funkcji, więc możesz ją zwrócić.'],
    ['Zwykłej tablicy nie zwracaj', 'Tablica utworzona w funkcji znika razem z nią. Adres po return prowadzi donikąd. To klasyczna pułapka na kolokwium.', 'int *zle(void) {\n    int t[10];\n    return t;    // błąd\n}'],
    ['Rozmiar w bajtach', 'Liczbę elementów mnożysz przez rozmiar jednego. Dla tekstu dodaj 1 na \'\\0\'.', 'int *t = (int *)malloc(n * sizeof(int));\nchar *k = (char *)malloc(strlen(s) + 1);'],
    ['Każdy malloc ma swój free', 'Brak free to wyciek. Dwa razy free albo użycie po free to błąd. W C++ para to new[] i delete[]. Nie mieszaj ich z malloc i free.']],
  prz: { tr: 'Funkcja tworzy nową tablicę tylko z liczb parzystych.', kroki: ['Przydziel miejsce na najgorszy przypadek: n liczb.', 'Przepisz parzyste i policz je.', 'Liczbę oddaj przez adres, a tablicę przez return.', 'Zwalnia ten, kto wywołał.'], kod: '#include <stdio.h>\n#include <stdlib.h>\n\nint *parzyste(const int *t, int n, int *ile) {\n    int *w = (int *)malloc((size_t)n * sizeof(int));\n    *ile = 0;\n    if (w == NULL) return NULL;\n    for (int i = 0; i < n; i++)\n        if (t[i] % 2 == 0)\n            w[(*ile)++] = t[i];\n    return w;\n}\n\nint main(void) {\n    int t[5] = {1, 4, 6, 7, 8}, ile;\n    int *w = parzyste(t, 5, &ile);\n    if (w == NULL) return 1;\n    for (int i = 0; i < ile; i++) printf("%d ", w[i]);\n    printf("\\n");\n    free(w);\n    return 0;\n}', wy: '4 6 8' },
  py: ['Ile bajtów przydzielić na kopię napisu s?', ['strlen(s) + 1', 'strlen(s)', 'sizeof(s)'], 'Potrzebne jest miejsce na \'\\0\'. sizeof wskaźnika to tylko rozmiar adresu.'],
  f: [['Tablica n liczb int', '(int *)malloc(n * sizeof(int))'], ['Pamięć na kopię tekstu', 'malloc(strlen(s) + 1)'], ['Co sprawdzić po malloc?', 'Czy wynik nie jest NULL.'], ['Para do new int[n]', 'delete[] t'], ['Dlaczego nie zwracać lokalnej tablicy?', 'Znika po wyjściu z funkcji.'], ['Jak bezpiecznie użyć realloc?', 'Wynik do zmiennej pomocniczej, sprawdź NULL, dopiero potem przypisz.'], ['Tablica tekstów', 'char **: najpierw tablica wskaźników, potem każdy tekst osobno.']] },
'tel-podstawy': {
  cz: [
    ['Droga wiadomości', 'Mówisz do telefonu. Głos zamienia się w bity, bity są ściskane, zabezpieczane i zamieniane na falę. Po drugiej stronie wszystko dzieje się w odwrotnej kolejności. To cały łańcuch telekomunikacyjny.'],
    ['Dwa kodowania o przeciwnych celach', 'Kodowanie źródłowe wyrzuca zbędne bity, jak zip. Kodowanie kanałowe dodaje bity, żeby odbiornik zauważył lub poprawił błędy. Najpierw ściskasz, potem zabezpieczasz.'],
    ['Ile zmieści kanał', r`Pasmo $B$ to szerokość drogi, a szum to dziury. Wzór Shannona-Hartleya daje górną granicę szybkości: $$C=B\log_2\left(1+\frac SN\right)$$ $\frac SN$ to zwykły stosunek mocy. Jeśli masz go w dB, najpierw zamień: 30 dB to 1000.`],
    ['Entropia: ile jest niespodzianki', 'Gdy z góry wiesz, co przyjdzie, wiadomość niesie 0 bitów. Najwięcej informacji jest, gdy wszystkie symbole są równie prawdopodobne. Dla 8 takich symboli to 3 bity na symbol.']],
  prz: { tr: r`Kanał ma $B=3$ kHz i $\frac SN=30$ dB. Jaka jest jego przepustowość?`, kroki: [r`30 dB to $10^{3}=1000$ razy.`, r`$C=3000\cdot\log_2(1001)\approx3000\cdot9{,}97$`, r`$C\approx29{,}9$ kb/s`], spr: ['abs(N(3000*log(1001,2))-29900)<20'] },
  py: ['Które kodowanie dodaje nadmiarowe bity?', ['Kanałowe', 'Źródłowe', 'Oba'], 'Źródłowe zmniejsza liczbę bitów, a kanałowe dodaje je dla ochrony przed błędami.'],
  f: [['Co robi kodowanie źródłowe?', 'Zmniejsza liczbę bitów (kompresja).'], ['Co robi kodowanie kanałowe?', 'Dodaje nadmiar, żeby wykryć lub poprawić błędy.'], ['Wzór Shannona-Hartleya', r`$C=B\log_2(1+\frac SN)$`], ['Wzór Nyquista (kanał bez szumu)', r`$C=2B\log_2M$`], ['Kiedy entropia jest największa?', 'Gdy symbole są równie prawdopodobne.'], ['ARQ a FEC', 'ARQ prosi o powtórzenie. FEC poprawia błąd sam dzięki nadmiarowi.']] },
'tel-sygnal': {
  cz: [
    ['Z fali na liczby', 'Komputer nie zapisze ciągłej fali. Mierzy ją więc co chwilę (próbkowanie), zaokrągla każdy pomiar do najbliższego poziomu (kwantowanie) i zapisuje numer poziomu bitami (kodowanie).'],
    ['Jak często mierzyć', r`Co najmniej 2 razy częściej, niż zmienia się najszybszy składnik sygnału: $f_p\ge2f_g$. Rzadziej i odtworzysz inny sygnał, niż był. Nazywa się to aliasingiem.`],
    ['Dlaczego filtr stoi na początku', 'Filtr usuwa częstotliwości powyżej połowy częstotliwości próbkowania. Po próbkowaniu aliasingu nie da się już usunąć.'],
    ['Ile bitów', r`$n$ bitów daje $2^n$ poziomów. Więcej poziomów to mniejszy błąd zaokrąglenia. Szybkość to próbki na sekundę razy bity na próbkę.`]],
  prz: { tr: 'Skąd się bierze 64 kb/s w telefonii?', kroki: ['Głos w telefonie sięga 3400 Hz, więc wystarczy ponad 6800 próbek na sekundę. Przyjęto 8000.', 'Każda próbka ma 8 bitów.', r`$8000\cdot8=64000$ b/s`], spr: ['8000*8-64000'] },
  py: ['Sygnał ma składowe do 20 kHz. Jaka jest najmniejsza częstotliwość próbkowania?', ['40 kHz', '20 kHz', '10 kHz'], 'Dwa razy więcej niż najwyższa częstotliwość.'],
  f: [['Twierdzenie o próbkowaniu', r`$f_p\ge2f_g$`], ['Kolejność zamiany na postać cyfrową', 'Ograniczenie pasma, próbkowanie, kwantowanie, kodowanie'], ['PCM w telefonii', '8 kHz, 8 bitów, 64 kb/s'], [r`Ile poziomów daje $n$ bitów?`, r`$2^n$`], ['Co to aliasing?', 'Fałszywe składowe w sygnale przez zbyt rzadkie próbkowanie.'], ['Pasmo w telefonii', '300–3400 Hz']] },
'tel-modulacje': {
  cz: [
    ['Po co modulacja', 'Samych bitów nie wyślesz anteną. Bierzesz falę nośną o dużej częstotliwości i zmieniasz jedną z jej cech w rytm danych.'],
    ['Co można zmieniać', 'Głośność fali, czyli amplitudę (ASK). Wysokość tonu, czyli częstotliwość (FSK). Moment startu, czyli fazę (PSK). QAM zmienia amplitudę i fazę naraz.'],
    ['Więcej stanów, więcej bitów', r`Dwa stany przenoszą 1 bit na symbol, cztery 2, a szesnaście 4. Ogólnie $\log_2M$. Za dużo stanów szkodzi: leżą blisko siebie i szum łatwo je pomyli.`],
    ['Jak dzielić jedno łącze', 'FDM: każdy ma swoją częstotliwość, jak stacje radiowe. TDM: każdy ma swoją chwilę. CDM: wszyscy naraz, ale każdy ma swój kod. SDM: osobna przestrzeń, np. inna antena lub włókno.']],
  prz: { tr: 'Łącze wysyła 5 milionów symboli na sekundę w 64-QAM. Jaka to szybkość?', kroki: [r`$\log_264=6$ bitów na symbol.`, r`$5\cdot6=30$ Mb/s`], spr: ['log(64,2)*5-30'] },
  py: ['Ile bitów na symbol przenosi 256-QAM?', ['8', '256', '16'], r`$2^8=256$.`],
  f: [['ASK, FSK, PSK', 'Zmienia się amplituda, częstotliwość, faza.'], ['Co zmienia QAM?', 'Amplitudę i fazę'], [r`Bity na symbol przy $M$ stanach`, r`$\log_2M$`], ['QPSK, 16-QAM, 64-QAM', '2, 4 i 6 bitów na symbol'], ['FDM, TDM, CDM, SDM', 'Podział częstotliwości, czasu, kodu, przestrzeni'], ['Wada modulacji o wielu stanach', 'Jest wrażliwsza na szum.']] },
'tel-kodowanie': {
  cz: [
    ['Dwa różne zagrożenia', 'Szum przypadkiem psuje bity: na to jest kodowanie kanałowe. Człowiek celowo podsłuchuje: na to jest szyfrowanie. Nie zastępują się nawzajem.'],
    ['Najprostszy kod', 'Wyślij każdy bit trzy razy: 1 jako 111. Gdy przyjdzie 101, głosowanie większością daje 1. Jeden błąd został poprawiony, ale kosztem trzy razy dłuższej transmisji.'],
    [r`Zapis $(n,k)$ i sprawność`, r`Bierzesz $k$ bitów danych i wysyłasz $n$. Sprawność to $\frac kn$. Dla kodu powtórzeniowego $(3,1)$ to $\frac13$, a dla kodu Hamminga $(7,4)$ to $\frac47$.`],
    ['Odległość to siła kodu', r`Odległość to liczba pozycji, na których różnią się dwa słowa. Im dalej od siebie leżą, tym więcej błędów wytrzymają. Przy najmniejszej odległości $d$ wykryjesz $d-1$ błędów, a poprawisz $\left\lfloor\frac{d-1}2\right\rfloor$.`]],
  prz: { tr: r`Kod ma $d=5$. Ile błędów wykrywa, a ile poprawia?`, kroki: [r`Wykrywa $5-1=4$.`, r`Poprawia $\left\lfloor\frac42\right\rfloor=2$.`], spr: ['floor(Rational(5-1,2))-2'] },
  py: ['Co w nadajniku jest pierwsze: szyfrowanie czy kodowanie kanałowe?', ['Szyfrowanie', 'Kodowanie kanałowe', 'Kolejność dowolna'], 'Odbiornik musi najpierw poprawić błędy, a dopiero potem odszyfrować.'],
  f: [['Kolejność w nadajniku', 'Kompresja, szyfrowanie, kodowanie kanałowe, modulacja'], [r`Sprawność kodu $(n,k)$`, r`$\frac kn$`], [r`Ile błędów wykrywa kod o odległości $d$?`, r`$d-1$`], [r`Ile błędów poprawia?`, r`$\left\lfloor\frac{d-1}2\right\rfloor$`], [r`Liczba słów kodu $(n,k)$`, r`$2^k$`], ['Szyfry z kluczem tajnym', 'DES, AES, IDEA'], ['Szyfr i podpis z kluczem jawnym', 'RSA, DSA'], ['Kod systematyczny', 'Bity danych stoją w słowie bez zmian, a kontrolne są obok.']] },
'tel-media': {
  cz: [
    ['Czym płynie sygnał', 'Skrętka i kabel współosiowy przewodzą prąd, światłowód prowadzi światło, a radio nie potrzebuje kabla. Światłowód ma najmniejsze tłumienie i nie łapie zakłóceń elektrycznych.'],
    ['Dlaczego światło nie ucieka', 'Rdzeń ma większy współczynnik załamania niż płaszcz. Światło padające pod małym kątem do osi odbija się całe z powrotem do rdzenia, jak w rurze z lustra.'],
    ['Jednomodowy i wielomodowy', 'W cienkim rdzeniu (8–10 µm) światło ma jedną drogę: impulsy się nie rozmywają, więc nadaje się na duże odległości. W grubym (50–62,5 µm) dróg jest wiele. Jest tańszy, ale na krótko.'],
    ['Budżet łącza to dodawanie', 'W dB wszystko dodajesz i odejmujesz: moc nadajnika plus zyski anten minus tłumienia. Zostaje moc w odbiorniku. Jeśli jest większa od jego czułości, łącze działa.']],
  prz: { tr: 'Nadajnik 20 dBm, kabel 2 dB, antena 12 dBi, wolna przestrzeń 100 dB, antena odbiorcza 10 dBi. Kabel odbiornika pomijamy. Jaka moc dociera?', kroki: [r`$EIRP=20-2+12=30$ dBm`, r`$30-100+10=-60$ dBm`], spr: ['20-2+12-30', '30-100+10+60'] },
  py: ['Który światłowód wybierzesz na 80 km?', ['Jednomodowy', 'Wielomodowy', 'Bez różnicy'], 'Jeden mod oznacza, że impulsy się nie rozmywają przez różne drogi.'],
  f: [['Okna światłowodowe', '850, 1310, 1550 nm'], ['Co ma większy współczynnik załamania: rdzeń czy płaszcz?', 'Rdzeń'], ['Warunek jednomodowości', r`$V<2{,}405$`], ['Impedancja kabla współosiowego', '50 Ω: pomiary i anteny, 75 Ω: telewizja'], ['Impedancja skrętki strukturalnej', '100 Ω'], ['EIRP', r`$P_n+G_i-A_n$`], ['dBi a dBd', 'dBi = dBd + 2,15 dB']] },
'tel-sieci': {
  cz: [
    ['Po co warstwy', 'Wysyłasz list: piszesz treść, wkładasz do koperty, poczta wozi worki, ktoś prowadzi ciężarówkę. Każdy zna tylko swoją część. Sieć działa tak samo i dzięki temu możesz zmienić Wi-Fi na kabel bez zmiany przeglądarki.'],
    ['Siedem warstw OSI', 'Od dołu: fizyczna, łącza danych, sieci, transportowa, sesji, prezentacji, aplikacji. TCP/IP ma cztery, bo trzy górne łączy w aplikacji, a dwie dolne w dostępie do sieci.'],
    ['Pakowanie', 'Każda warstwa dokłada swój nagłówek. Segment trafia do pakietu, pakiet do ramki, a ramka idzie jako bity.'],
    ['MAC i IP, TCP i UDP', 'MAC to numer karty i działa w sieci lokalnej. IP to adres pocztowy, działa w całym internecie. TCP to list polecony: potwierdza i powtarza. UDP to pocztówka: szybko, ale bez gwarancji. Nadaje się do rozmów i gier.']],
  prz: { tr: 'Co się dzieje, gdy wpisujesz adres strony?', kroki: ['DNS zamienia nazwę na adres IP.', 'TCP nawiązuje połączenie z tym adresem.', 'Przeglądarka wysyła prośbę HTTP lub HTTPS.', 'Routery przekazują pakiety po adresie IP, a w każdej sieci po drodze używany jest adres MAC.'] },
  py: ['W której warstwie OSI działa router?', ['Sieci', 'Łącza danych', 'Transportowej'], 'Router wybiera drogę po adresie IP, a to warstwa 3.'],
  f: [['Warstwy OSI od dołu', 'Fizyczna, łącza danych, sieci, transportowa, sesji, prezentacji, aplikacji'], ['Warstwy TCP/IP', 'Dostępu do sieci, internet, transportowa, aplikacji'], ['Jednostki danych', 'Segment (4), pakiet (3), ramka (2), bity (1)'], ['Długość MAC, IPv4, IPv6', '48, 32 i 128 bitów'], ['TCP a UDP', 'TCP potwierdza i powtarza. UDP nie daje gwarancji, ale ma mniejszy narzut.'], ['Co robi DNS?', 'Zamienia nazwę na adres IP.'], ['Co robi DHCP?', 'Nadaje adresy IP.']] },
'tel-dostep': {
  cz: [
    ['Ostatni kilometr i autostrada', 'Sieć dostępowa łączy Twój dom z operatorem. Sieć szkieletowa łączy miasta i kraje, jak autostrada.'],
    ['Od telefonu do DSL', 'PSTN to zwykła sieć telefoniczna. ISDN przesyłała po tych samych kablach dane cyfrowe. DSL poszło dalej i używa wyższych częstotliwości niż głos, więc telefon i internet działają naraz.'],
    ['Litera A znaczy asymetryczne', 'W ADSL dane do Ciebie płyną szybciej niż od Ciebie, bo zwykle więcej pobierasz. HDSL i SDSL mają obie strony równe.'],
    ['Światło na wiele kolorów', 'WDM wysyła w jednym włóknie wiele długości fali naraz. PON dzieli sygnał rozdzielaczami bez zasilania. FTTH doprowadza włókno do domu, FTTB do budynku, a FTTC do krawężnika.']],
  prz: { tr: 'Ile danych użytkownika przenosi ISDN BRA, a ile PRA?', kroki: [r`BRA to 2B + D: $2\cdot64=128$ kb/s danych i 16 kb/s sygnalizacji.`, r`PRA to 30B + D: $30\cdot64=1920$ kb/s danych i 64 kb/s sygnalizacji.`], spr: ['2*64-128', '30*64-1920'] },
  py: ['Która technologia jest asymetryczna?', ['ADSL', 'HDSL', 'SDSL'], 'A na początku oznacza asymetryczne.'],
  f: [['ISDN BRA', '2B + D: 2 × 64 + 16 kb/s'], ['ISDN PRA', '30B + D: 30 × 64 + 64 kb/s'], ['Do czego są kanały B i D?', 'B: dane użytkownika. D: sygnalizacja.'], ['Asymetryczne xDSL', 'ADSL, VDSL'], ['Symetryczne xDSL', 'IDSL, HDSL, SDSL'], ['WDM', 'Wiele długości fali w jednym włóknie'], ['PON', 'Sieć optyczna bez aktywnych elementów po drodze'], ['FTTH, FTTB, FTTC', 'Do domu, do budynku, do krawężnika']] },
'tel-komorkowe': {
  cz: [
    ['Dlaczego komórki', 'Częstotliwości jest mało. Teren dzieli się na komórki, a te same częstotliwości wracają kawałek dalej, gdzie już nie przeszkadzają. Gdy jedziesz, telefon przechodzi do następnej komórki.'],
    ['Klaster', 'To grupa komórek, w której każda ma inne częstotliwości. Mały klaster: więcej kanałów na komórkę, ale bliższe zakłócenia. Duży klaster: czyściej, ale mniejsza pojemność.'],
    ['Generacje w jednym zdaniu', '1G: analogowy głos. 2G: cyfrowy głos i SMS. 3G: internet w telefonie. 4G: szybki internet, wszystko w pakietach. 5G: bardzo szybko, małe opóźnienia i wydzielone plasterki sieci.'],
    ['Nazwy stacji', '2G BTS, 3G NB (NodeB), 4G eNB, 5G gNB. Osobne sterowniki mają tylko 2G (BSC) i 3G (RNC). Od 4G ich zadania przejęła stacja.']],
  prz: { tr: 'Operator ma 210 kanałów, a klaster ma 7 komórek. Ile kanałów ma jedna komórka? A przy klastrze 3?', kroki: [r`$210:7=30$ kanałów.`, r`$210:3=70$ kanałów, ale te same częstotliwości są bliżej i bardziej się zakłócają.`], spr: ['210/7-30', '210/3-70'] },
  py: ['Jak nazywa się stacja bazowa 5G?', ['gNB', 'eNB', 'BTS'], 'eNB to 4G, a BTS to 2G.'],
  f: [['Stacje bazowe 2G–5G', 'BTS, NB, eNB, gNB'], ['Sterowniki', '2G: BSC, 3G: RNC, w 4G i 5G nie ma'], ['Co wniosło 2G?', 'Cyfrowy głos i SMS'], ['Większy klaster', 'Mniejsze zakłócenia, mniejsza pojemność'], ['Co to handover?', 'Przejście rozmowy do innej komórki bez zerwania.'], ['VoLTE', 'Głos przesyłany pakietami w sieci 4G']] },
'tel-radio': {
  cz: [
    ['Satelity: wysokość decyduje', 'Nisko (LEO) opóźnienie jest małe, ale satelita szybko ucieka z pola widzenia i trzeba ich wielu. Wysoko (GSO, 35786 km) wydaje się wisieć w miejscu, ale sygnał leci długo.'],
    ['Zakrzywiona rura', '„Bent pipe” to satelita, który nic nie rozumie z treści: odbiera, zmienia częstotliwość, wzmacnia i odsyła.'],
    ['Stereo, które działa też w mono', 'Radio nadaje sumę L + P i różnicę L − P. Stary odbiornik bierze samą sumę i gra mono. Nowy dodaje i odejmuje oba sygnały i odzyskuje kanały.'],
    ['Sieci według zasięgu', 'Na ciele WBAN, przy biurku WPAN (Bluetooth), w domu WLAN (Wi-Fi), w mieście WMAN (WiMAX). LPWAN, np. LoRa, sięga daleko i mało zużywa, ale jest wolne. Dobre do czujników.']],
  prz: { tr: 'Ile trwa droga sygnału Ziemia, satelita GSO, Ziemia?', kroki: [r`Droga w górę i w dół: $2\cdot35786=71572$ km.`, r`Światło leci 300000 km/s: $\frac{71572}{300000}\approx0{,}24$ s.`], spr: ['abs(2*35786/300000-0.24)<0.002', '2*35786-71572'] },
  py: ['Odbiornik dostał M = L + P i R = L − P. Jak odzyska L?', [r`$\frac{M+R}2$`, r`$\frac{M-R}2$`, r`$M\cdot R$`], r`$M+R=2L$.`],
  f: [['Wysokość GSO', '35786 km'], ['LEO i MEO', '500–2000 km i 8000–12000 km'], ['Pasmo radia FM', '88–108 MHz'], ['Pilot stereo', '19 kHz'], ['Modulacja w DAB+ i DVB-T', 'OFDM'], ['Przykłady WPAN i LPWAN', 'Bluetooth, ZigBee i LoRa, NB-IoT'], ['Częstotliwości RFID', 'LF 125 kHz, HF 13,56 MHz, UHF 868 MHz'], ['Bent pipe', 'Satelita tylko odbiera, zmienia częstotliwość, wzmacnia i odsyła.']] },
'ti-podstawy': {
  cz: [
    ['Bity i bajty', 'Bit to 0 albo 1. Bajt to 8 bitów. Małe b to bity, duże B to bajty. Łącze 100 Mb/s pobiera więc najwyżej 12,5 MB na sekundę.'],
    ['Tysiąc czy 1024', r`k, M, G to potęgi tysiąca. Ki, Mi, Gi to potęgi 1024. Dysk „1 TB” system pokazuje jako ok. 931 GiB, choć nic nie zginęło.`],
    ['Czas w sieci', 'Komputery synchronizują zegary przez NTP. To protokół warstwy aplikacji, UDP, port 123.']],
  prz: { tr: 'Ile trwa pobranie pliku 1 GB łączem 80 Mb/s?', kroki: [r`$1$ GB $=8000$ Mb.`, r`$8000:80=100$ s.`], spr: ['1000*8/80-100', 'abs(10**12/2**30-931)<1'] },
  py: ['Co jest większe: 1 MB czy 1 MiB?', ['1 MiB', '1 MB', 'Są równe'], r`MiB to $2^{20}=1048576$ bajtów, a MB to milion.`],
  f: [['Ile bitów ma bajt?', '8'], ['Mi a M', r`$2^{20}$ i $10^6$`], ['Port i protokół transportowy NTP', '123, UDP'], ['Jak zamienić Mb/s na MB/s?', 'Podziel przez 8.'], ['Do czego służy NTP?', 'Do synchronizacji czasu.']] },
'ti-latex': {
  cz: [
    ['Piszesz polecenia, nie formatujesz', 'W Wordzie widzisz gotową stronę. W LaTeX-u piszesz zwykły tekst z poleceniami, a program składa z niego PDF. Każdy dokument ma ten sam szkielet.', '\\documentclass{article}\n\\begin{document}\nTekst.\n\\end{document}'],
    ['Wzory', 'W tekście otaczasz je znakami dolara. Osobna linia: \\[ i \\]. Z numerem: środowisko equation.', '\\frac{a}{b}   ułamek\nx^{10}        potęga\na_{12}        indeks\n\\sqrt{x}      pierwiastek'],
    ['Klamry to najczęstsza pułapka', 'Potęga i indeks biorą tylko jeden znak. Zapis x^10 da x do potęgi 1, a obok zero. Dłuższą rzecz zawsze weź w klamry.'],
    ['Beamer: slajdy', 'Klasa beamer, a każdy slajd to środowisko frame. \\pause odkrywa resztę po kliknięciu. Slajd z kodem wymaga opcji fragile.', '\\begin{frame}{Tytuł}\n  Najpierw to \\pause\n  a potem to\n\\end{frame}']],
  prz: { tr: 'Zapisz w LaTeX-u sumę kwadratów od 1 do n.', kroki: ['Znak sumy to \\sum, granice idą do _ i ^.', 'Dolna granica ma kilka znaków, więc klamry: _{k=1}.', r`Wynik: $\sum_{k=1}^{n}k^2$`], kodP: '\\sum_{k=1}^{n} k^2' },
  py: ['Jak zapisać a do potęgi 12?', ['a^{12}', 'a^12', 'a_{12}'], 'Bez klamer do potęgi trafi tylko 1.'],
  f: [['Ułamek', '\\frac{a}{b}'], ['Potęga i indeks z kilku znaków', 'a^{10} i a_{12}'], ['Równanie z numerem', '\\begin{equation} ... \\end{equation}'], ['Etykieta i odnośnik', '\\label{...} i \\ref{...}'], ['Slajd w Beamerze', '\\begin{frame} ... \\end{frame}'], ['Odkrywanie po kolei', '\\pause'], ['Slajd z kodem', '\\begin{frame}[fragile]']] },
'ti-arkusze': {
  cz: [
    ['Adres przesuwa się razem z formułą', 'Formuła =A1*2 skopiowana wiersz niżej staje się =A2*2. Arkusz pamięta „komórka obok”, a nie „komórka A1”.'],
    ['Znak dolara to pinezka', 'Przypina to, przed czym stoi. Przypięta litera nie zmieni się przy kopiowaniu w bok, a przypięty numer przy kopiowaniu w dół. Stawkę VAT z jednej komórki przypinasz w całości.', 'A1      wszystko się przesuwa\n$A1     kolumna stoi\nA$1     wiersz stoi\n$A$1    stoi wszystko'],
    ['Solver', 'Mówisz: chcę największy zysk (komórka celu), możesz zmieniać te ilości (komórki zmieniane), ale nie przekrocz budżetu (ograniczenia). Solver szuka najlepszych liczb.'],
    ['VBA', 'Sub wykonuje czynności. Function zwraca wynik i możesz jej użyć w komórce. Wynik przypisujesz do nazwy funkcji.', 'Function Brutto(n)\n    Brutto = n * 1.23\nEnd Function']],
  prz: { tr: 'W C1 jest formuła z przypiętym wierszem i zwykłym adresem. Co będzie w D3?', kroki: ['Z C1 do D3 to jedna kolumna w bok i dwa wiersze w dół.', 'Pierwszy adres: kolumna A zmienia się na B, a wiersz 1 jest przypięty.', 'Drugi adres: B1 zmienia się na C3.'], kodP: 'C1:  =A$1+B1\nD3:  =B$1+C3' },
  py: ['Czym różni się Function od Sub w VBA?', ['Function zwraca wartość', 'Sub zwraca wartość', 'Niczym'], 'Sub tylko wykonuje czynności.'],
  f: [['Co blokuje znak dolara?', 'To, przed czym stoi: literę kolumny albo numer wiersza.'], ['Trzy elementy Solvera', 'Komórka celu, komórki zmieniane, ograniczenia'], ['Skrót do edytora VBA', 'ALT + F11'], ['Jak Function w VBA zwraca wynik?', 'Przez przypisanie do swojej nazwy.'], ['Gdzie leży optimum programowania liniowego?', 'W wierzchołku obszaru dopuszczalnego (jeśli istnieje).'], ['On Error Resume Next', 'Pomija błąd i wykonuje następną linię.']] },
'ti-sql': {
  cz: [
    ['Baza to tabele, które się wskazują', 'Tabela studentów ma klucz główny id. Tabela ocen ma kolumnę student_id, czyli klucz obcy. Dzięki temu nazwisko zapisujesz tylko raz.'],
    ['Zapytanie czytaj jak zdanie', 'Pokaż te kolumny (SELECT) z tej tabeli (FROM), tylko takie wiersze (WHERE), pogrupuj (GROUP BY), zostaw takie grupy (HAVING), ustaw w kolejności (ORDER BY).', 'SELECT nazwisko, ocena\nFROM studenci\nWHERE ocena >= 4\nORDER BY nazwisko;'],
    ['WHERE a HAVING', 'WHERE odsiewa pojedyncze wiersze przed grupowaniem. HAVING odsiewa całe grupy po policzeniu średniej czy liczby.'],
    ['Transakcja: wszystko albo nic', 'Przelew to dwie zmiany: odejmij i dodaj. Nie może się udać tylko połowa. COMMIT zatwierdza obie, ROLLBACK cofa obie. Cechy transakcji to ACID.']],
  prz: { tr: 'Pokaż kierunki, na których jest więcej niż 50 studentów.', kroki: ['Liczysz osoby na kierunku, więc GROUP BY kierunek.', 'Warunek dotyczy grupy, więc HAVING, a nie WHERE.'], kodP: 'SELECT kierunek, COUNT(*)\nFROM studenci\nGROUP BY kierunek\nHAVING COUNT(*) > 50;' },
  py: ['Gdzie wpiszesz warunek na średnią w grupie?', ['HAVING', 'WHERE', 'ORDER BY'], 'Średnia istnieje dopiero po grupowaniu, a WHERE działa wcześniej.'],
  f: [['Kolejność w zapytaniu', 'SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY'], ['WHERE a HAVING', 'WHERE filtruje wiersze, HAVING grupy.'], ['DDL', 'CREATE, ALTER, DROP'], ['DML', 'INSERT, UPDATE, DELETE (na wykładzie także SELECT)'], ['DCL', 'GRANT, REVOKE'], ['ACID', 'Niepodzielność, spójność, izolacja, trwałość'], ['Klucz główny a obcy', 'Główny wskazuje wiersz w swojej tabeli, obcy klucz w innej.'], ['Uwierzytelnienie a autoryzacja', 'Kim jesteś a co Ci wolno']] },
'ti-obliczenia': {
  cz: [
    ['Dokładnie czy w przybliżeniu', r`Obliczenia symboliczne działają jak Ty na kartce: $\sqrt2$ zostaje $\sqrt2$. Numeryczne od razu dają 1,4142. Pierwsze są dokładne, drugie szybkie i działają tam, gdzie wzoru nie ma.`],
    [r`Dlaczego $0{,}1+0{,}2\ne0{,}3$`, 'Komputer zapisuje ułamki dwójkowo i 0,1 nie da się zapisać dokładnie. Dlatego liczb zmiennoprzecinkowych nie porównuj przez ==. Sprawdź, czy różnica jest bardzo mała.'],
    ['Narzędzia', 'Mathematica i WolframAlpha liczą symbolicznie. MATLAB liczy numerycznie na wektorach i macierzach, a Simulink modeluje układy zmienne w czasie.'],
    ['Kropka w MATLAB-ie', 'Operator z kropką działa na każdym elemencie osobno. Bez kropki to działanie na macierzach.', 'x = [1 2 3];\nx.^2     % 1 4 9\nx^2      % błąd: x nie jest kwadratowa']],
  prz: { tr: 'Jakie liczby da linspace(0, 1, 5)?', kroki: ['Pięć punktów to cztery odstępy.', r`Krok: $\frac{1-0}{4}=0{,}25$.`, '0, 0,25, 0,5, 0,75, 1'], spr: ['Rational(1,4)-(1-0)/Integer(5-1)'] },
  py: ['Które narzędzie jest głównie symboliczne?', ['Mathematica', 'MATLAB', 'Simulink'], 'MATLAB i Simulink liczą przede wszystkim numerycznie.'],
  f: [['Obliczenia symboliczne a numeryczne', 'Dokładne na wzorach a przybliżone na liczbach'], ['Czym jest WolframAlpha?', 'Witryną, która jest interfejsem do Mathematiki.'], ['Do czego służy Simulink?', 'Do modelowania obiektów dynamicznych.'], ['x.^2 a x^2 w MATLAB-ie', 'Kwadrat każdego elementu a mnożenie macierzy'], ['Jak porównywać liczby zmiennoprzecinkowe?', 'Sprawdź, czy różnica jest mniejsza od małej liczby.']] },
'ti-systemy': {
  cz: [
    ['System to kierownik', 'Decyduje, kto dostaje procesor, pamięć i dysk. Zwykły program nie rusza sprzętu sam. Prosi jądro przez wywołanie systemowe.'],
    ['Proces i wątek', 'Proces to mieszkanie z własną pamięcią. Wątki to współlokatorzy: dzielą pamięć, więc łatwo wymieniają dane, ale mogą sobie przeszkadzać.'],
    ['Prawa w Linuksie', 'Trzy cyfry: właściciel, grupa, inni. Każda to suma: czytanie 4, zapis 2, uruchamianie 1. Dlatego 7 to wszystko, a 5 to czytanie i uruchamianie.'],
    ['Gdy brakuje RAM-u i gdy wszyscy czekają', 'Pamięć wirtualna odkłada rzadko używane strony na dysk. Jest wolniej, ale działa. Zakleszczenie: A trzyma drukarkę i czeka na skaner, a B odwrotnie. Żaden nie ruszy.']],
  prz: { tr: 'Co znaczą prawa 640?', kroki: ['6 = 4 + 2: właściciel czyta i zapisuje.', '4: grupa tylko czyta.', '0: inni nic nie mogą.', 'Zapis literowy: rw-r-----'] },
  py: ['Co dzielą wątki jednego procesu?', ['Pamięć', 'Nic', 'Tylko pliki na dysku'], 'Osobną pamięć mają procesy, a nie wątki.'],
  f: [['Wartości r, w, x', '4, 2, 1'], ['Prawa 755', 'rwxr-xr-x'], ['Proces a wątek', 'Proces ma własną pamięć. Wątki procesu ją dzielą.'], ['Co to deadlock?', 'Procesy czekają na zasoby, które trzymają nawzajem.'], ['Pamięć wirtualna w Windows i Linuksie', 'Plik wymiany i partycja swap'], ['Jak program dostaje się do sprzętu?', 'Przez wywołanie systemowe.'], ['Co robi potok | ?', 'Przekazuje wynik jednego programu do drugiego.'], ['Spooling', 'Buforowanie całego zadania, np. wydruku']] },
'ti-skrypty': {
  cz: [
    ['Skrypt to lista poleceń w pliku', 'Zamiast klikać to samo sto razy, zapisujesz polecenia i uruchamiasz jednym ruchem. Każda powłoka ma swój język.'],
    ['Ta sama rzecz w trzech powłokach', 'Zwróć uwagę, jak odczytujesz zmienną: w cmd procenty z obu stron, w PowerShellu i Bashu znak dolara.', 'cmd:         SET x=5     echo %x%\nPowerShell:  $x = 5      Write-Host $x\nBash:        x=5         echo $x'],
    ['Bash: spacje mają znaczenie', 'Przy przypisaniu spacji nie ma. W warunku spacje przy nawiasach są obowiązkowe. To dwa najczęstsze błędy.', 'x=5\nif [ $x -gt 3 ]; then\n    echo duzo\nfi'],
    ['Porównania słowami', 'W Bashu i PowerShellu liczby porównujesz przez -eq (równe), -gt (większe), -lt (mniejsze). Znak > zapisuje wynik do pliku.']],
  prz: { tr: 'Skrypt w Bashu wypisuje swoje argumenty po kolei.', kroki: ['Pierwsza linia mówi, czym uruchomić skrypt.', 'Lista argumentów to dolar i małpa, w cudzysłowie.', 'Pętla zaczyna się od do, a kończy na done.'], kodP: '#!/bin/bash\nfor a in "$@"; do\n    echo "Argument: $a"\ndone' },
  py: ['Które przypisanie w Bashu jest poprawne?', ['x=5', 'x = 5', 'SET x=5'], 'Ze spacjami Bash uzna x za nazwę programu.'],
  f: [['Pierwsza linia skryptu Bash', '#!/bin/bash'], ['Odczyt zmiennej w cmd', '%nazwa%'], ['Argumenty skryptu w cmd', '%1, %2, %3'], ['-eq, -gt, -lt', 'Równe, większe, mniejsze'], ['Wypisywanie w PowerShellu', 'Write-Host'], ['Znak & na końcu w Bashu', 'Uruchamia program w tle.'], ['Domyślna powłoka macOS', 'zsh'], ['Zmienna pętli FOR w pliku .bat', '%%I']] },
'ti-python': {
  cz: [
    ['Wcięcie zamiast klamer', 'Python poznaje, co jest w środku pętli, po wcięciu. Po for, if, while i def stoi dwukropek. Typów nie podajesz.', 'for i in range(3):\n    print(i)     # w pętli\nprint("koniec")  # poza pętlą'],
    ['Koniec nie wchodzi', 'range(1, 5) daje 1, 2, 3, 4. Wycinek t[1:4] daje elementy 1, 2, 3. Ta sama zasada w obu miejscach.'],
    ['Lista w jednej linii', 'List comprehension czytaj od środka: dla każdego x z listy, jeśli warunek, daj to.', 'a = [1, 2, 3, 4]\n[x**2 for x in a if x > 2]   # [9, 16]'],
    ['Lista i słownik', 'W liście szukasz po numerze, w słowniku po kluczu. t[-1] to ostatni element listy.', 'oceny = {"Ola": 5, "Jan": 4}\noceny["Ola"]   # 5']],
  prz: { tr: 'Program liczy, ile razy występuje każda litera.', kroki: ['Zacznij od pustego słownika.', 'get(z, 0) daje dotychczasowy licznik albo 0.', 'Dodaj 1 i zapisz.'], kod: 'licznik = {}\nfor z in "kajak":\n    licznik[z] = licznik.get(z, 0) + 1\nprint(licznik)', jezyk: 'py', wy: "{'k': 2, 'a': 2, 'j': 1}" },
  py: ['Co da range(2, 9, 3)?', ['2, 5, 8', '2, 5, 8, 9', '3, 6, 9'], 'Od 2 co 3, a 9 już nie wchodzi.'],
  f: [['range(1, 10, 3)', '1, 4, 7'], ['Ostatni element listy', 't[-1]'], ['t[1:4]', 'Elementy o indeksach 1, 2, 3'], ['Potęga', '**'], ['List comprehension z warunkiem', '[x**2 for x in a if x > 2]'], ['Środowisko wirtualne', 'python -m venv .venv'], ['Biblioteka do tabel danych', 'pandas']] },
'ti-bezp': {
  cz: [
    ['Jeden klucz czy dwa', 'Symetryczne: ten sam klucz zamyka i otwiera. Szybkie, ale trzeba go bezpiecznie przekazać. Asymetryczne: klucz publiczny jak otwarta kłódka, którą rozdajesz, i prywatny, który masz tylko Ty. Wolne.'],
    ['W praktyce oba naraz', 'HTTPS najpierw asymetrycznie uzgadnia wspólny klucz, a potem szyfruje dane szybkim AES.'],
    ['Podpis odwraca role', 'Liczysz skrót dokumentu i podpisujesz go kluczem prywatnym. Każdy sprawdzi podpis Twoim kluczem publicznym. Dowodzi to, że dokument jest od Ciebie i nikt go nie zmienił. Nie ukrywa treści.'],
    ['Poczta', 'SMTP wysyła. POP3 zabiera listy na jeden komputer. IMAP zostawia je na serwerze, więc widzisz to samo na telefonie i laptopie.']],
  prz: { tr: 'Ala chce wysłać Bobowi tajną i podpisaną wiadomość. Jakich kluczy użyje?', kroki: ['Tajność: szyfruje kluczem publicznym Boba, bo tylko Bob ma pasujący prywatny.', 'Podpis: używa swojego klucza prywatnego.', 'Bob odszyfruje swoim prywatnym, a podpis sprawdzi publicznym Ali.'] },
  py: ['Którym kluczem sprawdzasz podpis elektroniczny?', ['Publicznym nadawcy', 'Prywatnym nadawcy', 'Prywatnym odbiorcy'], 'Prywatnego nadawcy nikt poza nim nie zna.'],
  f: [['Szyfry symetryczne', 'DES, AES'], ['Szyfr asymetryczny', 'RSA'], ['Długość klucza DES i AES', '56 bitów i 128, 192 lub 256'], ['Jak powstaje podpis?', 'Skrót dokumentu + klucz prywatny nadawcy'], ['SMTP, POP3, IMAP', 'Wysyła, pobiera i usuwa z serwera, zostawia na serwerze'], ['Czy skrót da się odwrócić?', 'Nie'], ['SSO', 'Jedno logowanie do wielu usług, np. Kerberos'], ['B2B, B2C, C2C', 'Firma-firma, firma-klient, klient-klient']] },
'ti-struktury': {
  cz: [
    ['Stos i kolejka', 'Stos to talerze: bierzesz ten, który położyłeś ostatni (LIFO). Kolejka jak w sklepie: pierwszy przyszedł, pierwszy wychodzi (FIFO).'],
    ['Tablica czy lista', r`W tablicy od razu trafiasz do elementu numer 500: $O(1)$. Ale wstawienie w środek przesuwa resztę. W liście wstawienie na początek jest natychmiastowe, za to do elementu trzeba dojść po kolei: $O(n)$.`],
    ['Kopiec: najmniejszy zawsze na górze', 'To drzewo, w którym ojciec nigdy nie jest większy od synów. Nie jest całe posortowane, ale minimum masz od razu w korzeniu.'],
    ['Wstawianie i usuwanie', r`Nowy element dajesz na koniec i podnosisz, dopóki jest mniejszy od ojca (upheap). Przy usuwaniu minimum na górę idzie ostatni element i spada, zamieniany z mniejszym synem (downheap). Drzewo ma wysokość ok. $\log n$, więc oba są szybkie.`]],
  prz: { tr: 'Kopiec w tablicy od indeksu 1: 2, 5, 3, 9. Wstaw 1.', kroki: ['1 trafia na koniec, pod indeks 5: 2, 5, 3, 9, 1.', 'Ojciec to indeks 2, wartość 5. 1 jest mniejsze, zamiana: 2, 1, 3, 9, 5.', 'Ojciec to indeks 1, wartość 2. Zamiana: 1, 2, 3, 9, 5.', 'Korzeń: koniec.'], spr: ['(lambda h: (__import__("heapq").heappush(h,1), h)[1])([2,5,3,9]) == [1,2,3,9,5]'] },
  py: ['Gdzie w tablicy są synowie elementu 3?', ['6 i 7', '4 i 5', '3 i 4'], r`$2i$ i $2i+1$.`],
  f: [['Stos', 'LIFO: push, pop, top'], ['Kolejka', 'FIFO'], [r`Synowie i ojciec elementu $i$ w kopcu`, r`$2i$, $2i+1$ i $\lfloor i/2\rfloor$`], ['insert i removeMin w kopcu', r`$O(\log n)$`], ['Odczyt minimum', r`$O(1)$`], ['Budowa kopca bottom-up', r`$O(n)$`], ['Sortowanie przez kopcowanie', r`$O(n\log n)$`], ['Usunięcie ostatniego z listy jednokierunkowej', r`$O(n)$`]] },
'ti-protokoly': {
  cz: [
    ['Ramka Ethernet', 'To paczka w sieci lokalnej: adres MAC odbiorcy, MAC nadawcy, dane i suma kontrolna. Dane mają od 46 do 1500 bajtów. Krótsze trzeba dopełnić.'],
    ['Hub i switch', 'Hub krzyczy do wszystkich i dwa komputery mogą mówić naraz: kolizja. Wykrywa to CSMA/CD. Switch wysyła tylko do właściwego portu, a w full-duplex kolizji nie ma.'],
    ['IP: bez gwarancji', 'Każdy pakiet idzie osobno i może zginąć. TTL chroni przed krążeniem bez końca: każdy router odejmuje 1, a przy zerze pakiet wypada i wraca komunikat ICMP. Na tym działa traceroute.'],
    ['Maska: ile bitów na sieć', r`/24 znaczy, że 24 bity to sieć, a 8 zostaje na urządzenia. To $2^8=256$ adresów. Dwa odpadają: adres sieci i rozgłoszeniowy.`]],
  prz: { tr: 'Ile urządzeń zmieści sieć /26?', kroki: [r`$32-26=6$ bitów na hosta.`, r`$2^6=64$ adresy.`, r`$64-2=62$ urządzenia.`], spr: ['2**(32-26)-2-62'] },
  py: ['Znasz IP komputera w sieci lokalnej, a potrzebujesz MAC. Co go znajdzie?', ['ARP', 'DNS', 'DHCP'], 'DNS zamienia nazwy na IP, a DHCP nadaje adresy.'],
  f: [['Dane w ramce Ethernet', '46–1500 bajtów'], ['Co robi ARP?', 'Znajduje MAC dla adresu IP.'], ['Co robi NAT?', 'Tłumaczy adresy prywatne na publiczne.'], ['Co się dzieje z TTL?', 'Maleje o 1 na każdym routerze. Przy 0 pakiet jest odrzucany.'], ['Kiedy działa CSMA/CD?', 'Tylko w half-duplex'], ['Urządzenia w sieci /29', r`$2^3-2=6$`], ['Podwarstwy łącza danych', 'LLC i MAC']] },
'ti-neuro': {
  cz: [
    ['Neuron to głosowanie', r`Każde wejście ma wagę, czyli ważność głosu. Neuron mnoży, sumuje, dodaje próg i przepuszcza wynik przez prostą funkcję: $$y=f(w_1x_1+\dots+w_nx_n+b)$$`],
    ['Po co funkcja aktywacji', 'Bez niej wiele warstw dałoby to samo co jedna: zwykłą prostą zależność. Zagięcie, np. w ReLU, pozwala uczyć się złożonych kształtów.'],
    ['Uczenie to schodzenie z góry we mgle', 'Funkcja straty mówi, jak bardzo sieć się myli. Gradient mówi, w którą stronę jest pod górę. Robisz mały krok w dół, poprawiasz wagi i powtarzasz.'],
    ['Przeuczenie', 'Sieć wykuła przykłady na pamięć: na zbiorze uczącym świetnie, na nowych danych słabo. Dlatego część danych zostawia się tylko do sprawdzenia.']],
  prz: { tr: r`Neuron ma wagi 2 i $-1$, próg 1 i ReLU. Wejścia to 3 i 5. Jaki jest wynik? A dla wejść 1 i 5?`, kroki: [r`$2\cdot3-1\cdot5+1=2$, a ReLU zostawia 2.`, r`$2\cdot1-1\cdot5+1=-2$, a ReLU zamienia liczbę ujemną na 0.`], spr: ['Max(0,2*3-5+1)-2', 'Max(0,2*1-5+1)'] },
  py: ['Warstwa gęsta ma 10 wejść i 4 neurony. Ile ma parametrów?', ['44', '40', '14'], r`$10\cdot4=40$ wag i 4 progi.`],
  f: [['Wzór neuronu', r`$y=f(w_1x_1+\dots+w_nx_n+b)$`], ['ReLU', r`$\max(0,z)$`], ['Sigmoid i jego zakres', r`$\frac1{1+e^{-z}}$, od 0 do 1`], [r`Parametry warstwy gęstej: $n$ wejść, $m$ neuronów`, r`$n\cdot m+m$`], ['Epoka', 'Jedno przejście przez cały zbiór uczący'], ['Co liczy propagacja wsteczna?', 'Gradient funkcji straty względem wag'], ['Przeuczenie', 'Dobry wynik na danych uczących, słaby na nowych']] },
'mier-dc': {
  cz: [
    ['Prąd jak woda', 'Napięcie to ciśnienie, prąd to przepływ, a rezystor to zwężenie. Prawo Ohma: $U=IR$. Pilnuj jednostek: wolty przez kiloomy dają miliampery.'],
    ['Dwa prawa Kirchhoffa', 'W węźle: ile wpływa, tyle wypływa. W oczku: napięcia się bilansują, czyli źródło rozkłada się na rezystory.'],
    ['Szeregowo i równolegle', r`Szeregowo dodajesz: $R_1+R_2$. Równolegle: $\frac{R_1R_2}{R_1+R_2}$ i wynik zawsze jest mniejszy od mniejszego z nich. Dwa równe dają połowę.`],
    ['Dzielnik', r`Dwa rezystory szeregowo dzielą napięcie proporcjonalnie do siebie: $U_2=E\frac{R_2}{R_1+R_2}$. Gdy coś podłączysz do $R_2$, najpierw policz połączenie równoległe, bo napięcie spadnie.`],
    ['Thevenin: zamień wszystko na jedno', 'Dowolny układ źródeł napięcia, prądu i rezystorów widziany z dwóch zacisków zachowuje się jak jedno źródło z jednym rezystorem. $U_T$ to napięcie na otwartych zaciskach. $R_T$ liczysz po zwarciu źródeł napięcia i rozwarciu źródeł prądu.']],
  prz: { tr: r`$E=12$ V, $R_1=R_2=2$ kΩ. Wyznacz źródło Thevenina widziane z zacisków $R_2$.`, kroki: [r`$U_T=12\cdot\frac{2}{2+2}=6$ V.`, r`Zwierasz $E$: $R_1$ i $R_2$ są równolegle, więc $R_T=1$ kΩ.`, r`Kontrola: prąd zwarcia $\frac{12}{2}=6$ mA, a $\frac{6}{1}=6$ mA.`], spr: ['12*Rational(2,4)-6', 'Rational(2*2,2+2)-1', 'Rational(12,2)-Rational(6,1)'] },
  py: ['Dwa rezystory po 10 kΩ połączone równolegle dają:', ['5 kΩ', '20 kΩ', '10 kΩ'], 'Dwa równe równolegle to połowa jednego.'],
  f: [['Dzielnik napięcia', r`$U_2=E\frac{R_2}{R_1+R_2}$`], ['Równolegle', r`$\frac{R_aR_b}{R_a+R_b}$`], [r`Jak znaleźć $U_T$?`, 'Napięcie na otwartych zaciskach'], [r`Jak znaleźć $R_T$?`, 'Zewrzyj źródła napięcia, rozewrzyj źródła prądu i policz opór z zacisków.'], ['Związek Thevenina i Nortona', r`$R_T=R_N$, $I_N=\frac{U_T}{R_T}$`], ['Wolty przez kiloomy', 'Miliampery']] },
'mier-bledy': {
  cz: [
    ['Każdy pomiar jest trochę zły', 'Dlatego podajesz wynik i niepewność. Zapis 5,00 ± 0,02 V mówi, jak bardzo można mu ufać.'],
    ['Typ A i typ B', 'Typ A: mierzysz wiele razy i patrzysz na rozrzut. Typ B: masz jeden pomiar i bierzesz dokładność miernika z instrukcji.'],
    ['Z dokładności na niepewność', r`Miernik podaje granicę błędu $\Delta$. Niepewność standardowa to $u=\frac{\Delta}{\sqrt3}$. Rozszerzona, zwykle z $k=2$, to $U=2u$.`],
    ['Zapis wyniku', 'Według wykładu: niepewność do dwóch cyfr znaczących, zawsze w górę. Wynik zaokrąglasz normalnie, do tego samego miejsca po przecinku.']],
  prz: { tr: r`Wynik to 12,3456 V, a niepewność 0,02314 V. Zapisz poprawnie.`, kroki: ['Dwie cyfry znaczące w górę: 0,02314 staje się 0,024.', 'To trzy miejsca po przecinku.', 'Wynik do trzech miejsc: 12,346.', 'Zapis: (12,346 ± 0,024) V'], spr: ['ceiling(Rational(2314,100))-24', 'floor(Rational(123456,10)+Rational(1,2))-12346'] },
  py: ['Mierzysz raz i znasz tylko dokładność miernika. Jaki to typ niepewności?', ['Typ B', 'Typ A', 'Żaden'], 'Typ A wymaga serii pomiarów.'],
  f: [['Typ A a typ B', 'Ze statystyki serii a z innych informacji, np. dokładności miernika'], ['Niepewność z dokładności miernika', r`$u=\frac{\Delta}{\sqrt3}$`], ['Niepewność rozszerzona', r`$U=k\cdot u$, zwykle $k=2$`], ['Zaokrąglanie niepewności', 'W górę, do dwóch cyfr znaczących'], ['Zaokrąglanie wyniku', 'Normalnie, do tego samego miejsca co niepewność'], ['Niepewność złożona', r`$u_c=\sqrt{\sum\left(\frac{\partial y}{\partial x_i}u(x_i)\right)^2}$`]] },
'mier-db': {
  cz: [
    ['Po co decybele', 'Sygnał może zmaleć miliard razy. W dB to po prostu −90. A zamiast mnożyć wzmocnienia, dodajesz.'],
    ['Moc i napięcie', r`Moc: $10\log\frac{P_2}{P_1}$. Napięcie: $20\log\frac{U_2}{U_1}$, bo moc rośnie z kwadratem napięcia. Pomylenie 10 z 20 to najczęstszy błąd.`],
    ['Dwie liczby na pamięć', r`Moc $\times2$ to ok. 3 dB, a $\times10$ to dokładnie 10 dB. Resztę złożysz: $\times20$ to $10+3=13$ dB, $\times5$ to $10-3=7$ dB.`],
    ['dBm to już nie stosunek', 'dB mówi „ile razy”. dBm mówi „ile”, bo porównuje z 1 mW. 0 dBm to 1 mW, 20 dBm to 100 mW. Do dBm możesz dodać dB, ale dwóch dBm nie dodawaj.']],
  prz: { tr: 'Na wejściu jest 0 dBm. Dalej wzmacniacz 23 dB i kabel z tłumieniem 3 dB. Jaka moc wychodzi?', kroki: [r`$0+23-3=20$ dBm.`, r`$10^{\frac{20}{10}}=100$ mW.`], spr: ['10**Rational(0+23-3,10)-100', 'abs(N(10*log(20,10))-13)<0.02', 'abs(N(10*log(5,10))-7)<0.02'] },
  py: ['Napięcie wzrosło 10 razy. Ile to dB?', ['20 dB', '10 dB', '100 dB'], r`Dla napięcia $20\log10=20$.`],
  f: [['Decybele dla mocy', r`$10\log\frac{P_2}{P_1}$`], ['Decybele dla napięcia', r`$20\log\frac{U_2}{U_1}$`], ['Moc ×2 i ×10', '3 dB i 10 dB'], ['Napięcie ×2 i ×10', '6 dB i 20 dB'], ['0 dBm i 30 dBm', '1 mW i 1 W'], ['Kaskada wzmacniaczy', 'dB dodajesz, tłumienie odejmujesz']] },
'mier-teoria': {
  cz: [
    ['Średnia i skuteczna', 'Prąd z gniazdka ma średnią 0, a jednak grzeje. Wartość skuteczna mówi, jaki prąd stały grzałby tak samo. Liczysz ją od końca nazwy RMS: kwadrat, średnia, pierwiastek.'],
    ['Sinus', r`$U_{RMS}=\frac{U_m}{\sqrt2}$. W gniazdku 230 V to wartość skuteczna, a szczyt ma ok. 325 V. Dla przebiegu prostokątnego $\pm U_m$ skuteczna to samo $U_m$.`],
    ['TRMS', 'Tani miernik mierzy coś prostszego i mnoży tak, żeby zgadzało się dla sinusa. Przy innym kształcie pokazuje źle. TRMS liczy naprawdę i działa dla dowolnego kształtu w swoim paśmie.'],
    ['Fourier', 'Każdy okresowy przebieg to suma sinusów o częstotliwościach f, 2f, 3f i dalej. Widmo pokazuje, ile jest każdego. Moc całości to suma mocy składników.']],
  prz: { tr: 'Prostokąt ma przez pół okresu 10 V, a przez pół 0 V. Ile wynosi średnia i skuteczna?', kroki: [r`Średnia: $\frac{10+0}2=5$ V.`, r`Kwadraty: 100 i 0, średnia 50.`, r`$U_{RMS}=\sqrt{50}\approx7{,}07$ V.`], spr: ['abs(N(sqrt(50))-7.07)<0.005', 'abs(N(230*sqrt(2))-325)<1'] },
  py: ['Mierzysz przebieg prostokątny. Który miernik pokaże dobrą wartość skuteczną?', ['TRMS', 'Zwykły', 'Oba'], 'Zwykły jest wyskalowany tylko dla sinusa.'],
  f: [['Wartość skuteczna', r`$\sqrt{\frac1T\int_0^Tx^2(t)dt}$`], ['Wartość średnia', r`$\frac1T\int_0^Tx(t)dt$`], ['RMS sinusa', r`$\frac{U_m}{\sqrt2}$`], ['Co mierzy TRMS?', 'Prawdziwą wartość skuteczną dla dowolnego kształtu'], ['Moc ze współczynników Fouriera', 'Suma kwadratów ich modułów']] }
}); })();
