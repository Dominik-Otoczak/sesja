// Uzupełnienia po przejrzeniu tegorocznych wykładów i typów z poprzednich lat. Zadania własne.
// Plik ładuje się po pozostałych danych: dopisuje zadania do istniejących działów i dodaje dwa nowe.
(() => {
const r = String.raw;
const Q = (id, polecenie, opcje, wyjasnienie, n = 1, spr) => ({ id, typ: 'test', poziom: 1, polecenie, opcje, dobre: [...Array(n).keys()], wyjasnienie, ...(spr ? { spr: { py: spr } } : {}) });
const dodaj = (id, teoria, zadania) => { const d = BAZA.dzialy[id]; d.teoria.push(...teoria); d.zadania.push(...BAZA.normuj(zadania)); };

/* ---------- telekomunikacja ---------- */
BAZA.dodajDzial({ id: 'tel-kodowanie', przedmiot: 'tel', zrodlo: 'Wykład 4a z 2026/27', metody: [],
  teoria: [
    r`Kolejność w nadajniku: kompresja → szyfrowanie → kodowanie kanałowe → modulacja. Odbiornik robi to samo od końca.`,
    r`Szyfrowanie chroni przed człowiekiem: daje poufność i integralność. Kodowanie kanałowe chroni przed szumem i zakłóceniami.`,
    r`Kod blokowy $(n,k)$: $k$ bitów informacji, $n$ bitów słowa. Sprawność $R=\frac kn$, nadmiar $1-R$. Słów kodowych jest $2^k$, a wszystkich ciągów $2^n$.`,
    r`Odległość minimalna $d$ to najmniejsza liczba pozycji, na których różnią się dwa słowa kodowe. Kod wykrywa $d-1$ błędów, a poprawia $\left\lfloor\frac{d-1}2\right\rfloor$.`,
    r`Kod systematyczny: bity informacji stoją w słowie bez zmian, a bity kontrolne są dopisane obok.`,
    r`Klucz tajny (symetryczne): DES, AES, IDEA. Klucz jawny (niesymetryczne): RSA, DSA. Kryptologia to kryptografia i kryptoanaliza.` ],
  pulapki: [ 'Zdolność korekcyjna zależy od odległości minimalnej, a nie od samej długości słowa.', 'Trzykrotne powtórzenie bitu poprawia jeden błąd, a dwukrotne tylko go wykrywa.' ],
  zadania: [
  Q('tel-kod-01', r`Kod ma odległość minimalną $d=5$. Ile błędów w słowie na pewno poprawi?`, ['2', '4', '5', '1'], r`$\left\lfloor\frac{5-1}2\right\rfloor=2$. Wykryje do 4 błędów.`, 1, '[0] if (5-1)//2==2 else [9]'),
  Q('tel-kod-02', 'Dlaczego szyfruje się przed kodowaniem kanałowym, a nie po nim?', ['Odbiornik najpierw poprawia błędy, a dopiero potem odszyfrowuje bezbłędny ciąg', 'Szyfrowanie usuwa bity nadmiarowe', 'Kodowanie kanałowe wymaga klucza', 'Kolejność wynika tylko z tradycji'], 'Przekłamany szyfrogram może się odszyfrować w bezsens, więc błędy trzeba usunąć wcześniej.'),
  Q('tel-kod-03', 'Ile jest słów kodowych w binarnym kodzie (7, 4)?', ['16', '128', '7', '28'], r`$2^k=2^4=16$. Wszystkich ciągów siedmiobitowych jest $2^7=128$.`, 1, '[0] if 2**4==16 and 2**7==128 else [9]'),
  Q('tel-kod-04', 'Jaką odległość mają słowa 1011010 i 1001110?', ['2', '1', '3', '4'], 'Różnią się tylko na pozycji trzeciej i piątej.', 1, "[0] if sum(p!=q for p,q in zip('1011010','1001110'))==2 else [9]"),
  Q('tel-kod-05', 'Jaką sprawność ma kod (15, 12)?', ['0,8', '1,25', '0,2', '3'], r`$R=\frac{12}{15}=0{,}8$. Nadmiar to 0,2.`, 1, '[0] if Rational(12,15)==Rational(4,5) else [9]'),
  Q('tel-kod-06', 'Po czym poznasz kod systematyczny?', ['Bity informacji są w słowie kodowym bez zmian', 'Wszystkie słowa mają parzystą liczbę jedynek', 'Nie ma bitów kontrolnych', 'Słowa mają różną długość'], 'Bity kontrolne są po prostu dopisane, więc informację odczytasz wprost.'),
  Q('tel-kod-07', 'Każdy bit wysyłasz trzy razy i odbierasz 101. Co zrobi dekoder FEC?', ['Uzna, że wysłano 1', 'Uzna, że wysłano 0', 'Zawsze poprosi o powtórzenie', 'Odrzuci bit bez decyzji'], '101 różni się od 111 na jednej pozycji, a od 000 na dwóch. Wygrywa bliższe słowo.', 1, "[0] if '101'.count('1')>1 else [1]"),
  Q('tel-kod-08', 'Szyfr przestawieniowy: wpisujesz TELEKOMUNIKA wierszami po 4 litery i odczytujesz kolumnami. Co wychodzi?', ['TKNEOILMKEUA', 'TELEKOMUNIKA', 'AKINUMOKELET', 'TNKEIOLKMEAU'], 'Wiersze to TELE, KOMU, NIKA. Pierwsza kolumna daje TKN, druga EOI, trzecia LMK, czwarta EUA.', 1, "[0] if ''.join('TELEKOMUNIKA'[k::4] for k in range(4))=='TKNEOILMKEUA' else [9]"),
  Q('tel-kod-09', 'Które algorytmy używają jednego wspólnego, tajnego klucza?', ['AES', 'DES', 'RSA', 'DSA'], 'RSA i DSA mają parę kluczy: jawny i prywatny.', 2),
  Q('tel-kod-10', r`Kanał ma pasmo 3 kHz i $S/N=30$ dB. Jaka jest w przybliżeniu jego pojemność?`, ['30 kb/s', '15 kb/s', '90 kb/s', '3 kb/s'], r`30 dB to 1000 razy. $C=3000\cdot\log_2(1001)\approx3000\cdot10=30$ kb/s.`, 1, '[0] if abs(N(3000*log(1001,2))-30000)<200 else [9]') ] });

/* ---------- technologie informacyjne ---------- */
BAZA.dodajDzial({ id: 'ti-neuro', przedmiot: 'ti', zrodlo: 'Temat z planu wykładu 2026/27. Treść z ogólnych podstaw, nie ze slajdów', metody: [],
  uwaga: 'Sieci neuronowe są w tegorocznym planie wykładu, ale 27 grudnia slajdów jeszcze nie było na ePortalu. Porównaj ten dział z wykładem, gdy się pojawi.',
  teoria: [
    r`Neuron liczy sumę ważoną wejść, dodaje próg (bias) i przepuszcza wynik przez funkcję aktywacji: $$y=f(w_1x_1+\dots+w_nx_n+b)$$`,
    r`Funkcje aktywacji: ReLU $\max(0,z)$, sigmoid $\frac1{1+e^{-z}}$ (wynik od 0 do 1), tanh (od −1 do 1).`,
    r`Warstwa gęsta z $n$ wejściami i $m$ neuronami ma $n\cdot m$ wag i $m$ progów.`,
    r`Uczenie to zmniejszanie funkcji straty. Propagacja wsteczna liczy gradient, a metoda gradientu prostego poprawia wagi. Epoka to jedno przejście przez cały zbiór uczący.` ],
  pulapki: [ 'Mały błąd na danych uczących nie wystarcza. Liczy się błąd na danych, których sieć nie widziała.', 'Bez nieliniowej aktywacji wiele warstw działa jak jedna.' ],
  zadania: [
  Q('ti-neu-01', 'Co oblicza pojedynczy neuron?', ['Funkcję aktywacji od sumy ważonej wejść z progiem', 'Średnią wszystkich wejść', 'Największe z wejść', 'Losową liczbę od 0 do 1'], 'Wagi i próg zmieniają się w czasie uczenia, a funkcja aktywacji jest stała.'),
  Q('ti-neu-02', r`Neuron ma wagi $2$ i $-1$, próg $1$ i aktywację ReLU. Co zwróci dla wejść $3$ i $4$?`, ['3', '0', '10', '2'], r`$2\cdot3-1\cdot4+1=3$, a ReLU liczby dodatniej to ta sama liczba.`, 1, '[0] if max(0,2*3-4+1)==3 else [9]'),
  Q('ti-neu-03', r`Ile wynosi ReLU$(-5)$?`, ['0', '5', '−5', '1'], r`$\max(0,-5)=0$.`, 1, '[0] if max(0,-5)==0 else [9]'),
  Q('ti-neu-04', 'Ile parametrów ma warstwa gęsta z 3 wejściami i 4 neuronami z progami?', ['16', '12', '7', '15'], r`$3\cdot4=12$ wag i 4 progi, razem 16.`, 1, '[0] if 3*4+4==16 else [9]'),
  Q('ti-neu-05', 'Po co w sieci nieliniowa funkcja aktywacji?', ['Bez niej cała sieć byłaby jednym przekształceniem liniowym', 'Żeby zmniejszyć liczbę wag', 'Żeby dane zajmowały mniej miejsca', 'Żeby uczenie nie wymagało danych'], 'Złożenie funkcji liniowych jest liniowe, więc dodatkowe warstwy nic by nie dawały.'),
  Q('ti-neu-06', 'Sieć ma mały błąd na danych uczących i duży na testowych. Co się stało?', ['Przeuczenie', 'Niedouczenie', 'Zbyt mała liczba wag', 'Błąd zaokrągleń'], 'Sieć zapamiętała przykłady zamiast znaleźć ogólną zależność.'),
  Q('ti-neu-07', 'Co robi propagacja wsteczna?', ['Liczy gradient funkcji straty względem wag', 'Usuwa zbędne neurony', 'Cofa ostatnią zmianę wag', 'Dzieli dane na zbiór uczący i testowy'], 'Gradient mówi, w którą stronę zmienić każdą wagę, żeby strata zmalała.'),
  Q('ti-neu-08', r`Jaką wartość ma sigmoid dla $z=0$?`, ['0,5', '0', '1', '−1'], r`$\frac1{1+e^0}=\frac12$.`, 1, '[0] if 1/(1+exp(0))==Rational(1,2) else [9]') ].map(z => ({ ...z, wiele: true })) });

/* ---------- algebra ---------- */
dodaj('alg-zespolone', [], [
  { id: 'alg-zesp-07', typ: 'potega-C', poziom: 2, polecenie: 'Oblicz. Wynik podaj w postaci algebraicznej.', wzor: r`(\sqrt{3}+i)^{9}`, odp: '-512i', odpTex: r`-512i`, spr: { py: 'expand(F)' },
    wskazowka: r`Moduł to 2, a kąt $\frac\pi6$.`, kroki: [ r`$\sqrt3+i=2\left(\cos\frac\pi6+i\sin\frac\pi6\right)$.`, r`Kąt po podniesieniu do potęgi: $9\cdot\frac\pi6=\frac{3\pi}2$, moduł: $2^9=512$.`, { t: r`$512\left(\cos\frac{3\pi}2+i\sin\frac{3\pi}2\right)=-512i$.`, py: 'expand((sqrt(3)+I)**9)==-512*I' } ] } ]);
dodaj('alg-wektory', [], [
  { id: 'alg-wek-06', typ: 'pole-trojkata', poziom: 1, polecenie: 'Oblicz pole trójkąta rozpiętego na wektorach.', wzor: r`[2,2,1],\ [1,-2,2]`, odp: '9/2', odpTex: r`\frac92`, spr: { py: 'P[0].cross(P[1]).norm()/2' }, wskazowka: 'Połowa długości iloczynu wektorowego.',
    kroki: [ { t: r`$[2,2,1]\times[1,-2,2]=[6,-3,-6]$.`, py: 'P[0].cross(P[1])==Matrix([6,-3,-6])' }, r`Długość: $\sqrt{36+9+36}=9$, więc pole to $\frac92$.` ] },
  { id: 'alg-wek-07', typ: 'pole-trojkata', poziom: 2, polecenie: 'Oblicz pole trójkąta rozpiętego na wektorach.', wzor: r`[1,2,0],\ [0,1,2]`, odp: 'sqrt(21)/2', odpTex: r`\frac{\sqrt{21}}2`, spr: { py: 'P[0].cross(P[1]).norm()/2' }, wskazowka: 'Połowa długości iloczynu wektorowego.',
    kroki: [ { t: r`$[1,2,0]\times[0,1,2]=[4,-2,1]$.`, py: 'P[0].cross(P[1])==Matrix([4,-2,1])' }, r`Długość: $\sqrt{16+4+1}=\sqrt{21}$, pole to połowa.` ] } ]);
const RZUT = '(lambda P,F: (lambda v: list(P[0]-v*F.subs({x:P[0][0],y:P[0][1],z:P[0][2]})/v.dot(v)))(Matrix([F.coeff(x),F.coeff(y),F.coeff(z)])))(P,F)';
dodaj('alg-r3', [ r`Rzut punktu na płaszczyznę: poprowadź prostą przez punkt w kierunku wektora normalnego i znajdź jej przecięcie z płaszczyzną. Proste są prostopadłe, gdy $v_1\cdot v_2=0$.` ], [
  { id: 'alg-r3-08', typ: 'rzut', poziom: 2, polecenie: r`Podaj współrzędne rzutu prostokątnego punktu $(3,1,2)$ na płaszczyznę.`, wzor: r`x+2y-2z+8=0`, typOdp: 'wektor', odp: '2;-1;4', odpTex: r`(2,-1,4)`, spr: { py: RZUT }, wskazowka: r`Prosta przez punkt: $(3+t,\ 1+2t,\ 2-2t)$.`,
    kroki: [ r`Wektor normalny $n=[1,2,-2]$ to kierunek prostej.`, { t: r`Podstaw do płaszczyzny: $(3+t)+2(1+2t)-2(2-2t)+8=9t+9=0$, więc $t=-1$.`, py: 'solve((3+t)+2*(1+2*t)-2*(2-2*t)+8,t)==[-1]' }, r`Rzut: $(3-1,\ 1-2,\ 2+2)=(2,-1,4)$.` ] },
  { id: 'alg-r3-09', typ: 'rzut', poziom: 2, polecenie: r`Podaj współrzędne rzutu prostokątnego punktu $(4,0,3)$ na płaszczyznę.`, wzor: r`2x-y+z-5=0`, typOdp: 'wektor', odp: '2;1;2', odpTex: r`(2,1,2)`, spr: { py: RZUT }, wskazowka: r`Prosta przez punkt: $(4+2t,\ -t,\ 3+t)$.`,
    kroki: [ { t: r`$2(4+2t)-(-t)+(3+t)-5=6t+6=0$, więc $t=-1$.`, py: 'solve(2*(4+2*t)+t+(3+t)-5,t)==[-1]' }, r`Rzut: $(4-2,\ 1,\ 3-1)=(2,1,2)$.` ] },
  { id: 'alg-r3-10', typ: 'prostopadle', poziom: 1, polecenie: r`Dla jakiej wartości $b$ proste są prostopadłe?`, wzor: r`\begin{gathered}\frac{x-1}{b}=\frac{y+2}{3}=\frac{z}{-1}\\\frac{x}{2}=\frac{y-1}{b}=\frac{z+3}{5}\end{gathered}`, odp: '1', odpTex: r`b=1`, spr: { py: 'solve(L[0][1].dot(L[1][1]),b)[0]' }, wskazowka: 'Iloczyn skalarny wektorów kierunkowych ma być zerem.',
    kroki: [ r`Wektory kierunkowe: $[b,3,-1]$ i $[2,b,5]$.`, { t: r`$2b+3b-5=0$, więc $b=1$.`, py: 'solve(2*b+3*b-5,b)==[1]' } ] } ]);

/* ---------- analiza ---------- */
dodaj('an-oznaczona', [], [
  { id: 'an-ozn-09', typ: 'dlugosc-krzywej', poziom: 2, polecenie: r`Oblicz długość krzywej dla $x\in[1,2]$.`, wzor: r`f(x)=\frac{x^3}{6}+\frac{1}{2x}`, odp: '17/12', odpTex: r`\frac{17}{12}`, spr: { py: 'dlugosc(F,1,2)' }, wskazowka: r`$1+(f')^2$ zwija się do pełnego kwadratu.`,
    kroki: [ r`$f'(x)=\frac{x^2}2-\frac1{2x^2}$.`, { t: r`$1+(f')^2=\left(\frac{x^2}2+\frac1{2x^2}\right)^2$.`, py: 'simplify(1+diff(F,x)**2-(x**2/2+1/(2*x**2))**2)==0' }, r`$L=\left[\frac{x^3}6-\frac1{2x}\right]_1^2=\frac{13}{12}+\frac13=\frac{17}{12}$.` ] },
  { id: 'an-ozn-10', typ: 'calka-oznaczona', poziom: 2, polecenie: 'Oblicz całkę oznaczoną.', wzor: r`\int_{1}^{e}x^2\ln x\,dx`, odp: '(2e^3+1)/9', odpTex: r`\frac{2e^3+1}9`, spr: { py: 'integrate(F,(x,A,B))' }, wskazowka: r`Przez części: $u=\ln x$.`,
    kroki: [ { t: r`Funkcja pierwotna: $\frac{x^3\ln x}3-\frac{x^3}9$.`, py: 'simplify(diff(x**3*log(x)/3-x**3/9,x)-F)==0' }, r`Granice: $\left(\frac{e^3}3-\frac{e^3}9\right)-\left(0-\frac19\right)=\frac{2e^3+1}9$.` ] } ]);
dodaj('an-wielu', [], [
  { id: 'an-wie-08', typ: 'mieszana', poziom: 2, polecenie: r`Oblicz pochodną cząstkową drugiego rzędu $\frac{\partial^2f}{\partial x\partial y}$.`, wzor: r`f(x,y)=xe^{x+y^2}`, zm: ['x','y'], punkty: [[0.3,0.7],[1.1,-0.5],[-0.4,1.2],[0.9,0.9]], odp: '2y*(1+x)*e^(x+y^2)', odpTex: r`2(1+x)y\,e^{x+y^2}`, spr: { py: 'diff(F,x,y)' }, wskazowka: r`Zacznij od $y$, wtedy $x$ jest stałą.`,
    kroki: [ { t: r`$f_y=2xy\,e^{x+y^2}$.`, py: 'simplify(diff(F,y)-2*x*y*exp(x+y**2))==0' }, r`Po $x$ ze wzoru na iloczyn: $2y\,e^{x+y^2}+2xy\,e^{x+y^2}=2y(1+x)e^{x+y^2}$.` ] } ]);

/* ---------- programowanie ---------- */
const LINIA = r`static void linia(char *s, int n) {
    if (!fgets(s, n, stdin)) s[0] = '\0';
    s[strcspn(s, "\n")] = '\0';
}
`;
const napis = w => LINIA + r`int main(void) {
    char s[200];
    linia(s, 100);
    ${w}
    return 0;
}`;
dodaj('prog-napisy', [], [
  { id: 'prog-napisy-07', typ: 'prog-napisy', poziom: 3, nazwa: 'Usuń ostatnie wystąpienie', polecenie: 'Napisz funkcję usuwającą z tekstu s ostatnie wystąpienie słowa podanego jako drugi parametr. Zwraca 1, gdy coś usunęła, a 0, gdy słowa nie ma. Zmiana w miejscu. Słowo nie jest puste.', minZnakow: 100,
    rozwKod: r`#include <stdio.h>
#include <string.h>

int usunOstatnie(char *s, const char *slowo) {
    char *ost = NULL, *p = strstr(s, slowo);
    while (p != NULL) {
        ost = p;
        p = strstr(p + 1, slowo);
    }
    if (ost == NULL)
        return 0;
    char *ogon = ost + strlen(slowo);
    memmove(ost, ogon, strlen(ogon) + 1);
    return 1;
}`, main: napis(r`int w = usunOstatnie(s, "C++");
    printf("%d [%s]\n", w, s);`),
    testy: [{ we: 'C++ i C++ oraz C', wy: '1 [C++ i  oraz C]' }, { we: 'tylko C', wy: '0 [tylko C]' }, { we: 'C++', wy: '1 []' }, { we: '', wy: '0 []' }],
    wskazowka: 'strstr znajduje pierwsze wystąpienie. Szukaj dalej od następnego znaku i pamiętaj ostatnie trafienie.', kroki: ['Pętla przesuwa p na kolejne wystąpienia, a ost trzyma ostatnie z nich.', 'Ogon zaczyna się tuż za usuwanym słowem.', 'strlen(ogon) + 1 przenosi także znak \'\\0\'.'] },
  { id: 'prog-napisy-08', typ: 'prog-napisy', poziom: 3, nazwa: 'Długość przedostatniego wyrazu', polecenie: 'Napisz funkcję zwracającą długość przedostatniego wyrazu w tekście albo 0, gdy wyrazów jest mniej niż dwa. Wyrazy rozdziela jedna lub więcej spacji. Nie zmieniaj tekstu.', minZnakow: 100,
    rozwKod: r`#include <stdio.h>
#include <string.h>

int przedostatni(const char *s) {
    int poprz = 0, ost = 0, i = 0;
    while (s[i] != '\0') {
        while (s[i] == ' ')
            i++;
        int dl = 0;
        while (s[i] != '\0' && s[i] != ' ') {
            dl++;
            i++;
        }
        if (dl > 0) {
            poprz = ost;
            ost = dl;
        }
    }
    return poprz;
}`, main: napis(r`printf("%d\n", przedostatni(s));`),
    testy: [{ we: 'ala ma kota', wy: '2' }, { we: '  jeden   dwa  ', wy: '5' }, { we: 'sam', wy: '0' }, { we: '', wy: '0' }],
    wskazowka: 'Idź po wyrazach od lewej i pamiętaj długości dwóch ostatnich.', kroki: ['Pomiń spacje, potem policz długość wyrazu.', 'Nowy wyraz: dotychczasowy ostatni staje się przedostatnim.', 'Warunek dl > 0 pomija spacje na końcu tekstu.'] },
  { id: 'prog-napisy-09', typ: 'prog-napisy', poziom: 2, nazwa: 'Kropki na początku', polecenie: 'Napisz funkcję, która wstawia n kropek na początku tekstu, np. dla n = 3 „ala” zmienia na „...ala”. Zmiana w miejscu. Tablica ma wystarczający zapas.', minZnakow: 60,
    rozwKod: r`#include <stdio.h>
#include <string.h>

void kropki(char *s, int n) {
    for (int i = (int)strlen(s); i >= 0; i--)
        s[i + n] = s[i];
    for (int i = 0; i < n; i++)
        s[i] = '.';
}`, main: napis(r`kropki(s, 3);
    printf("[%s]\n", s);`),
    testy: [{ we: 'ala', wy: '[...ala]' }, { we: 'a b', wy: '[...a b]' }, { we: '', wy: '[...]' }],
    wskazowka: 'Najpierw zrób miejsce, przesuwając tekst w prawo od końca.', kroki: ['Pętla zaczyna od strlen(s), więc przenosi też znak \'\\0\'.', 'Dopiero w wolne miejsce wpisujesz kropki.'] } ]);
dodaj('prog-struktury', [], [
  { id: 'prog-struktury-07', typ: 'prog-struktury', poziom: 2, nazwa: 'Która grupa ma więcej', polecenie: 'Zdefiniuj strukturę Bilet (rodzaj: znak „n” normalny lub „u” ulgowy, cena). Napisz funkcję porównującą średnie ceny obu rodzajów. Zwraca „n” lub „u” dla wyższej średniej, a „=”, gdy są równe lub gdy brakuje któregoś rodzaju.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>

typedef struct {
    char rodzaj;
    double cena;
} Bilet;

char drozsze(const Bilet t[], int n) {
    double sn = 0, su = 0;
    int in = 0, iu = 0;
    for (int i = 0; i < n; i++)
        if (t[i].rodzaj == 'n') {
            sn += t[i].cena;
            in++;
        } else {
            su += t[i].cena;
            iu++;
        }
    if (in == 0 || iu == 0 || sn / in == su / iu)
        return '=';
    return sn / in > su / iu ? 'n' : 'u';
}`, main: r`int main(void) {
    Bilet t[4] = {{'n', 4}, {'u', 2}, {'n', 6}, {'u', 10}};
    int n;
    if (scanf("%d", &n) != 1) return 1;
    printf("%c\n", drozsze(t, n));
    return 0;
}`, testy: [{ we: '3', wy: 'n' }, { we: '4', wy: 'u' }, { we: '1', wy: '=' }, { we: '0', wy: '=' }],
    wskazowka: 'Dwie sumy i dwa liczniki. Przed dzieleniem sprawdź, czy licznik nie jest zerem.', kroki: ['Jedno przejście po tablicy wystarcza.', 'Warunek z zerem stoi pierwszy, więc dzielenie wykona się tylko, gdy jest bezpieczne.'] } ]);
const BIN = r`static void zrob(const char *n) {
    FILE *f = fopen(n, "wb");
    int x;
    while (scanf("%d", &x) == 1) fwrite(&x, sizeof x, 1, f);
    fclose(f);
}
`;
const plik = w => BIN + r`int main(void) {
    zrob("d.bin");
    printf("%ld\n", (long)${w});
    return 0;
}`;
dodaj('prog-pliki', [], [
  { id: 'prog-pliki-07', typ: 'prog-pliki', poziom: 2, nazwa: 'Czy pierwsza liczba się powtarza', polecenie: 'Plik binarny zawiera nieznaną liczbę liczb int. Napisz funkcję sprawdzającą, czy pierwsza liczba występuje w nim jeszcze raz. Zwraca 1 lub 0, a dla pustego pliku lub błędu 0. Bez tablicy.', minZnakow: 120,
    rozwKod: r`#include <stdio.h>

int powtarzaSie(const char *nazwa) {
    FILE *f = fopen(nazwa, "rb");
    if (f == NULL)
        return 0;
    int pierwsza, x, jest = 0;
    if (fread(&pierwsza, sizeof pierwsza, 1, f) == 1)
        while (!jest && fread(&x, sizeof x, 1, f) == 1)
            if (x == pierwsza)
                jest = 1;
    fclose(f);
    return jest;
}`, main: plik('powtarzaSie("d.bin")'), testy: [{ we: '4 1 4 2', wy: '1' }, { we: '4 1 2', wy: '0' }, { we: '4', wy: '0' }, { we: '', wy: '0' }],
    wskazowka: 'Pierwszą liczbę wczytaj przed pętlą.', kroki: ['Pierwszy fread zapamiętuje wzorzec.', 'Pętla czyta dalej i kończy się przy pierwszym trafieniu.', 'fclose wykona się w każdym przypadku po otwarciu pliku.'] },
  { id: 'prog-pliki-08', typ: 'prog-pliki', poziom: 2, nazwa: 'Pozycja pierwszej ujemnej', polecenie: 'Plik binarny zawiera nieznaną liczbę liczb int. Napisz funkcję zwracającą pozycję (od 0) pierwszej liczby ujemnej albo -1, gdy takiej nie ma lub nie da się otworzyć pliku. Bez tablicy.', minZnakow: 110,
    rozwKod: r`#include <stdio.h>

long pierwszaUjemna(const char *nazwa) {
    FILE *f = fopen(nazwa, "rb");
    if (f == NULL)
        return -1;
    int x;
    long i = 0, poz = -1;
    while (poz == -1 && fread(&x, sizeof x, 1, f) == 1) {
        if (x < 0)
            poz = i;
        i++;
    }
    fclose(f);
    return poz;
}`, main: plik('pierwszaUjemna("d.bin")'), testy: [{ we: '3 0 -2 -7', wy: '2' }, { we: '-1', wy: '0' }, { we: '1 2', wy: '-1' }, { we: '', wy: '-1' }],
    wskazowka: 'Licz wczytane liczby i zatrzymaj się na pierwszej ujemnej.', kroki: ['poz == -1 oznacza, że jeszcze nic nie znaleziono.', 'Warunek w pętli kończy czytanie zaraz po trafieniu.'] },
  { id: 'prog-pliki-09', typ: 'prog-pliki', poziom: 2, nazwa: 'Podwójne litery w pliku', polecenie: 'Napisz funkcję liczącą, ile razy w pliku tekstowym dwa sąsiednie znaki są takie same, np. w „aabbb” są 3 takie pary. Bez tablicy. Dla błędu zwróć -1.', minZnakow: 100,
    rozwKod: r`#include <stdio.h>

int pary(const char *nazwa) {
    FILE *f = fopen(nazwa, "r");
    if (f == NULL)
        return -1;
    int poprz = EOF, z, ile = 0;
    while ((z = fgetc(f)) != EOF) {
        if (z == poprz)
            ile++;
        poprz = z;
    }
    fclose(f);
    return ile;
}`, main: r`int main(void) {
    FILE *f = fopen("t.txt", "w");
    int z;
    while ((z = getchar()) != EOF && z != '\n') fputc(z, f);
    fclose(f);
    printf("%d\n", pary("t.txt"));
    return 0;
}`, testy: [{ we: 'aabbb', wy: '3' }, { we: 'abab', wy: '0' }, { we: '', wy: '0' }],
    wskazowka: 'Pamiętaj poprzedni znak.', kroki: ['fgetc zwraca int, bo musi pomieścić także EOF.', 'poprz zaczyna od EOF, więc pierwszy znak nie tworzy pary.'] } ]);
dodaj('prog-pamiec', [], [
  { id: 'prog-pamiec-07', typ: 'prog-pamiec', poziom: 3, nazwa: 'Wczytaj n wyrazów', polecenie: 'Napisz funkcję, która tworzy dynamiczną tablicę n wskaźników, wczytuje z klawiatury n wyrazów (każdy do 30 znaków) i zwraca adres tablicy. Napisz też funkcję zwalniającą pamięć. Możesz założyć, że pamięci wystarczy, a danych jest dość.', minZnakow: 160,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>

char **wczytaj(int n) {
    char **t = (char **)malloc(n * sizeof(char *));
    for (int i = 0; i < n; i++) {
        t[i] = (char *)malloc(31);
        if (scanf("%30s", t[i]) != 1)
            t[i][0] = '\0';
    }
    return t;
}

void zwolnij(char **t, int n) {
    for (int i = 0; i < n; i++)
        free(t[i]);
    free(t);
}`, main: r`int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    char **t = wczytaj(n);
    for (int i = n - 1; i >= 0; i--) printf("%s ", t[i]);
    printf("\n");
    zwolnij(t, n);
    return 0;
}`, testy: [{ we: '3 ala ma kota', wy: 'kota ma ala' }, { we: '1 sam', wy: 'sam' }],
    wskazowka: '30 znaków i \'\\0\' to 31 bajtów na wyraz.', kroki: ['Najpierw tablica wskaźników, potem pamięć na każdy wyraz.', '%30s nie pozwala wpisać więcej, niż mieści bufor.', 'Zwalniasz najpierw wyrazy, a na końcu tablicę.'] } ]);

/* ---------- druga porcja: programy ---------- */
dodaj('prog-napisy', [], [
  { id: 'prog-napisy-10', typ: 'prog-napisy', poziom: 2, nazwa: 'Usuń pierwszą cyfrę', polecenie: 'Napisz funkcję usuwającą z tekstu pierwszą napotkaną cyfrę. Zwraca 1, gdy coś usunęła, a 0, gdy cyfr nie ma. Zmiana w miejscu.', minZnakow: 80,
    rozwKod: r`#include <stdio.h>
#include <string.h>
#include <ctype.h>

int usunCyfre(char *s) {
    int i = 0;
    while (s[i] != '\0' && !isdigit((unsigned char)s[i]))
        i++;
    if (s[i] == '\0')
        return 0;
    memmove(s + i, s + i + 1, strlen(s + i));
    return 1;
}`, main: napis(r`int w = usunCyfre(s);
    printf("%d [%s]\n", w, s);`),
    testy: [{ we: 'ab3c4', wy: '1 [abc4]' }, { we: '7', wy: '1 []' }, { we: 'brak', wy: '0 [brak]' }, { we: '', wy: '0 []' }],
    wskazowka: 'Znajdź pozycję cyfry, a potem przesuń resztę tekstu o jeden znak w lewo.', kroki: ['Pętla kończy się na cyfrze albo na końcu tekstu.', 'strlen(s + i) to długość ogona razem z cyfrą, czyli dokładnie ogon bez cyfry i znak \'\\0\'.', 'Obszary się nakładają, więc memmove, a nie strcpy.'] },
  { id: 'prog-napisy-11', typ: 'prog-napisy', poziom: 2, nazwa: 'Dopełnij do długości n', polecenie: 'Napisz funkcję, która dopisuje na końcu tekstu znaki „_”, aż jego długość wyniesie n. Dłuższego tekstu nie zmienia. Tablica ma wystarczający zapas.', minZnakow: 60,
    rozwKod: r`#include <stdio.h>
#include <string.h>

void dopelnij(char *s, int n) {
    int i = (int)strlen(s);
    if (i >= n)
        return;
    while (i < n)
        s[i++] = '_';
    s[i] = '\0';
}`, main: napis(r`dopelnij(s, 6);
    printf("[%s]\n", s);`),
    testy: [{ we: 'ala', wy: '[ala___]' }, { we: 'dlugi tekst', wy: '[dlugi tekst]' }, { we: '', wy: '[______]' }, { we: 'szesc6', wy: '[szesc6]' }],
    wskazowka: 'Zacznij pisać tam, gdzie stoi znak końca.', kroki: ['Pierwszy podkreślnik zastępuje znak \'\\0\'.', 'Po pętli trzeba dopisać nowy znak końca.'] },
  { id: 'prog-napisy-12', typ: 'prog-napisy', poziom: 2, nazwa: 'Usuń fragment', polecenie: 'Napisz funkcję usuwającą z tekstu znaki od pozycji od do pozycji do włącznie (liczone od 0). Zwraca 1 przy powodzeniu, a 0, gdy zakres jest zły. Wtedy tekst zostaje bez zmian.', minZnakow: 90,
    rozwKod: r`#include <stdio.h>
#include <string.h>

int usunFragment(char *s, int od, int kon) {
    int n = (int)strlen(s);
    if (od < 0 || kon < od || kon >= n)
        return 0;
    memmove(s + od, s + kon + 1, n - kon);
    return 1;
}`, main: LINIA + r`int main(void) {
    char s[200];
    int a, b;
    if (scanf("%d %d ", &a, &b) != 2) return 1;
    linia(s, 100);
    int w = usunFragment(s, a, b);
    printf("%d [%s]\n", w, s);
    return 0;
}`, testy: [{ we: '1 3 abcdef', wy: '1 [aef]' }, { we: '0 2 abc', wy: '1 []' }, { we: '2 9 abcd', wy: '0 [abcd]' }, { we: '3 1 abcd', wy: '0 [abcd]' }],
    wskazowka: 'Najpierw sprawdź zakres, potem przesuń ogon.', kroki: ['Zły zakres: ujemny początek, koniec przed początkiem albo poza tekstem.', 'Za fragmentem zostaje n - kon - 1 znaków. Ze znakiem \'\\0\' to n - kon bajtów.'] },
  { id: 'prog-napisy-13', typ: 'prog-napisy', poziom: 3, nazwa: 'Podmień drugi wyraz', polecenie: 'Napisz funkcję, która zastępuje drugi wyraz tekstu podanym słowem o dowolnej długości. Zwraca 0, gdy tekst ma mniej niż dwa wyrazy. Wyrazy rozdzielają spacje. Tablica ma wystarczający zapas.', minZnakow: 140,
    rozwKod: r`#include <stdio.h>
#include <string.h>

int podmien(char *s, const char *nowe) {
    char *p = s + strspn(s, " ");
    p += strcspn(p, " ");
    p += strspn(p, " ");
    if (*p == '\0')
        return 0;
    size_t stare = strcspn(p, " "), ile = strlen(nowe);
    memmove(p + ile, p + stare, strlen(p + stare) + 1);
    memcpy(p, nowe, ile);
    return 1;
}`, main: napis(r`int w = podmien(s, "KOT");
    printf("%d [%s]\n", w, s);`),
    testy: [{ we: 'to jest dom', wy: '1 [to KOT dom]' }, { we: 'a b', wy: '1 [a KOT]' }, { we: '  ala  malowala plot', wy: '1 [  ala  KOT plot]' }, { we: 'sam ', wy: '0 [sam ]' }, { we: '', wy: '0 []' }],
    wskazowka: 'strspn liczy znaki z podanego zbioru, a strcspn znaki spoza niego. Tak przeskoczysz spacje i wyraz.', kroki: ['Przeskocz spacje, pierwszy wyraz i znowu spacje. Teraz p wskazuje drugi wyraz.', 'Przesuń ogon tak, żeby zrobić miejsce dokładnie na nowe słowo.', 'memcpy wpisuje słowo bez znaku końca, bo ten jest już w ogonie.'] } ]);
dodaj('prog-struktury', [], [
  { id: 'prog-struktury-08', typ: 'prog-struktury', poziom: 2, nazwa: 'Średnia długość lotu', polecenie: 'Zdefiniuj strukturę Lot (cel, linia, czas w minutach). Napisz funkcję zwracającą średni czas lotów podanej linii do podanego celu. Gdy takich lotów nie ma, zwraca -1.', minZnakow: 130,
    rozwKod: r`#include <stdio.h>
#include <string.h>

typedef struct {
    char cel[31];
    char linia[31];
    int czas;
} Lot;

double sredni(const Lot t[], int n, const char *linia, const char *cel) {
    int suma = 0, ile = 0;
    for (int i = 0; i < n; i++)
        if (strcmp(t[i].linia, linia) == 0 && strcmp(t[i].cel, cel) == 0) {
            suma += t[i].czas;
            ile++;
        }
    return ile > 0 ? (double)suma / ile : -1;
}`, main: r`int main(void) {
    Lot t[4] = {{"Rzym", "LOT", 135}, {"Rzym", "Ryan", 140}, {"Rzym", "LOT", 130}, {"Oslo", "LOT", 110}};
    char l[31], c[31];
    if (scanf("%30s %30s", l, c) != 2) return 1;
    printf("%.1f\n", sredni(t, 4, l, c));
    return 0;
}`, testy: [{ we: 'LOT Rzym', wy: '132.5' }, { we: 'Ryan Rzym', wy: '140.0' }, { we: 'Ryan Oslo', wy: '-1.0' }],
    wskazowka: 'Teksty porównuje strcmp, a nie ==.', kroki: ['Oba warunki muszą być spełnione naraz.', 'Bez rzutowania na double dzielenie obcięłoby część ułamkową.'] },
  { id: 'prog-struktury-09', typ: 'prog-struktury', poziom: 3, nazwa: 'Najczęstsza pierwsza litera', polecenie: 'Zdefiniuj strukturę Student (imię, rok). Napisz funkcję zwracającą literę, na którą zaczyna się najwięcej imion. Przy remisie zwróć tę, która pojawia się w tablicy wcześniej. Dla pustej tablicy zwróć „-”.', minZnakow: 120,
    rozwKod: r`#include <stdio.h>

typedef struct {
    char imie[31];
    int rok;
} Student;

char najczestsza(const Student t[], int n) {
    char naj = '-';
    int max = 0;
    for (int i = 0; i < n; i++) {
        int ile = 0;
        for (int j = 0; j < n; j++)
            if (t[j].imie[0] == t[i].imie[0])
                ile++;
        if (ile > max) {
            max = ile;
            naj = t[i].imie[0];
        }
    }
    return naj;
}`, main: r`int main(void) {
    Student t[5] = {{"Ola", 1}, {"Adam", 2}, {"Ania", 1}, {"Olek", 3}, {"Ala", 2}};
    int n;
    if (scanf("%d", &n) != 1) return 1;
    printf("%c\n", najczestsza(t, n));
    return 0;
}`, testy: [{ we: '5', wy: 'A' }, { we: '4', wy: 'O' }, { we: '1', wy: 'O' }, { we: '0', wy: '-' }],
    wskazowka: 'Dla każdego studenta policz, ile imion zaczyna się tak samo jak jego.', kroki: ['Pierwsza litera to imie[0].', 'Ostra nierówność ile > max zostawia wcześniejszą literę przy remisie.'] } ]);
dodaj('prog-pliki', [], [
  { id: 'prog-pliki-10', typ: 'prog-pliki', poziom: 3, nazwa: 'Czy ostatnia liczba była wcześniej', polecenie: 'Plik binarny zawiera nieznaną liczbę liczb int. Napisz funkcję sprawdzającą, czy ostatnia liczba wystąpiła też wcześniej. Zwraca 1 lub 0, a dla pustego pliku lub błędu 0. Bez tablicy.', minZnakow: 140,
    rozwKod: r`#include <stdio.h>

int bylaWczesniej(const char *nazwa) {
    FILE *f = fopen(nazwa, "rb");
    if (f == NULL)
        return 0;
    int ost, x, ile = 0;
    if (fseek(f, -(long)sizeof ost, SEEK_END) == 0 && fread(&ost, sizeof ost, 1, f) == 1) {
        rewind(f);
        while (fread(&x, sizeof x, 1, f) == 1)
            if (x == ost)
                ile++;
    }
    fclose(f);
    return ile > 1;
}`, main: plik('bylaWczesniej("d.bin")'), testy: [{ we: '4 1 2 4', wy: '1' }, { we: '1 2 3', wy: '0' }, { we: '5', wy: '0' }, { we: '', wy: '0' }],
    wskazowka: 'fseek z SEEK_END pozwala od razu przeczytać ostatnią liczbę.', kroki: ['Cofnij się o jeden int od końca i wczytaj wzorzec.', 'rewind wraca na początek.', 'Ostatnia liczba też zostanie policzona, więc szukasz wyniku większego od 1.'] },
  { id: 'prog-pliki-11', typ: 'prog-pliki', poziom: 3, nazwa: 'Podwój ujemne w pliku tekstowym', polecenie: 'Plik tekstowy zawiera liczby całkowite rozdzielone białymi znakami. Napisz funkcję, która każdą ujemną zastępuje jej podwojeniem, a pozostałe zostawia. Użyj pliku pomocniczego, bez tablicy. Zwraca liczbę zmian albo -1 przy błędzie.', minZnakow: 180,
    rozwKod: r`#include <stdio.h>

int podwojUjemne(const char *nazwa) {
    FILE *f = fopen(nazwa, "r");
    if (f == NULL)
        return -1;
    FILE *g = fopen("pom.txt", "w");
    if (g == NULL) {
        fclose(f);
        return -1;
    }
    int x, ile = 0;
    while (fscanf(f, "%d", &x) == 1) {
        if (x < 0) {
            x *= 2;
            ile++;
        }
        fprintf(g, "%d ", x);
    }
    fclose(f);
    fclose(g);
    if (remove(nazwa) != 0 || rename("pom.txt", nazwa) != 0)
        return -1;
    return ile;
}`, main: r`int main(void) {
    FILE *f = fopen("t.txt", "w");
    int x;
    while (scanf("%d", &x) == 1) fprintf(f, "%d ", x);
    fclose(f);
    printf("%d:", podwojUjemne("t.txt"));
    f = fopen("t.txt", "r");
    while (fscanf(f, "%d", &x) == 1) printf(" %d", x);
    printf("\n");
    fclose(f);
    return 0;
}`, testy: [{ we: '1 -2 3 -10', wy: '2: 1 -4 3 -20' }, { we: '5 0', wy: '0: 5 0' }, { we: '', wy: '0:' }],
    wskazowka: 'W pliku tekstowym liczby mają różną długość, więc nie da się ich nadpisać w miejscu.', kroki: ['Czytasz z jednego pliku, a piszesz do drugiego.', 'Oba pliki zamknij przed usunięciem i zmianą nazwy.', 'Gdy drugi plik się nie otworzy, trzeba zamknąć pierwszy.'] } ]);
dodaj('prog-pamiec', [], [
  { id: 'prog-pamiec-08', typ: 'prog-pamiec', poziom: 2, nazwa: 'Nowa tablica bez zer', polecenie: 'Napisz funkcję, która z tablicy n liczb tworzy nową tablicę dynamiczną z samych liczb różnych od zera, dokładnego rozmiaru. Zwraca jej adres, a rozmiar oddaje przez parametr. Gdy takich liczb nie ma albo brakuje pamięci, zwraca NULL i rozmiar 0.', minZnakow: 140,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>

int *bezZer(const int t[], int n, int *ile) {
    int k = 0;
    *ile = 0;
    for (int i = 0; i < n; i++)
        if (t[i] != 0)
            k++;
    if (k == 0)
        return NULL;
    int *w = (int *)malloc(k * sizeof(int));
    if (w == NULL)
        return NULL;
    for (int i = 0; i < n; i++)
        if (t[i] != 0)
            w[(*ile)++] = t[i];
    return w;
}`, main: r`int main(void) {
    int t[50], n = 0, k;
    while (n < 50 && scanf("%d", &t[n]) == 1) n++;
    int *w = bezZer(t, n, &k);
    printf("%d:", k);
    for (int i = 0; i < k; i++) printf(" %d", w[i]);
    printf("\n");
    free(w);
    return 0;
}`, testy: [{ we: '0 3 0 -2', wy: '2: 3 -2' }, { we: '0 0', wy: '0:' }, { we: '', wy: '0:' }],
    wskazowka: 'Dwa przejścia: najpierw policz, potem przydziel pamięć i skopiuj.', kroki: ['Rozmiar musi być znany przed malloc.', '(*ile)++ potrzebuje nawiasów, bo samo *ile++ przesunęłoby wskaźnik.', 'free(NULL) jest bezpieczne.'] },
  { id: 'prog-pamiec-09', typ: 'prog-pamiec', poziom: 3, nazwa: 'Dopisz na końcu tablicy', polecenie: 'Napisz funkcję, która powiększa dynamiczną tablicę o jeden element i wpisuje w nim x. Adres i rozmiar zmienia przez parametry. Zwraca 0, gdy zabraknie pamięci, i wtedy stara tablica ma zostać nienaruszona.', minZnakow: 90,
    rozwKod: r`#include <stdio.h>
#include <stdlib.h>

int dopisz(int **t, int *n, int x) {
    int *nowa = (int *)realloc(*t, (*n + 1) * sizeof(int));
    if (nowa == NULL)
        return 0;
    nowa[*n] = x;
    *t = nowa;
    (*n)++;
    return 1;
}`, main: r`int main(void) {
    int *t = NULL, n = 0, x;
    while (scanf("%d", &x) == 1)
        if (!dopisz(&t, &n, x)) break;
    printf("%d:", n);
    for (int i = 0; i < n; i++) printf(" %d", t[i]);
    printf("\n");
    free(t);
    return 0;
}`, testy: [{ we: '4 5 6', wy: '3: 4 5 6' }, { we: '', wy: '0:' }],
    wskazowka: 'Wynik realloc zapisz najpierw do osobnego wskaźnika.', kroki: ['Zapis *t = realloc(*t, ...) przy braku pamięci zgubiłby stary adres.', 'realloc(NULL, rozmiar) działa jak malloc, więc pusta tablica nie wymaga osobnego kodu.', 'Potrzebny jest wskaźnik na wskaźnik, bo adres tablicy może się zmienić.'] } ]);

/* ---------- druga porcja: miernictwo ---------- */
dodaj('mier-dc', [], [
  { id: 'mier-dc-09', typ: 'dc', poziom: 1, polecenie: r`Do źródła 24 V podłączono szeregowo $R_1=2$ k$\Omega$ i $R_2=1$ k$\Omega$. Podaj prąd w mA oraz napięcia na $R_1$ i $R_2$ w V.`, typOdp: 'wektor', odp: '8;16;8', odpTex: r`I=8\text{ mA},\ U_1=16\text{ V},\ U_2=8\text{ V}`, spr: { py: '[Rational(24,3), Rational(24,3)*2, Rational(24,3)]' }, wskazowka: 'Wolty podzielone przez kiloomy dają miliampery.', kroki: [r`$I=\frac{24}{2+1}=8$ mA.`, r`$U_1=8\cdot2=16$ V, $U_2=8\cdot1=8$ V. Suma to 24 V.`] },
  { id: 'mier-dc-10', typ: 'dc', poziom: 2, polecenie: r`Dzielnik ma $E=18$ V, $R_1=600\ \Omega$, $R_2=300\ \Omega$, a zaciski a-b są na $R_2$. Podaj $U_T$ w V, $R_T$ w $\Omega$ i prąd w mA po podłączeniu do a-b obciążenia 100 $\Omega$.`, typOdp: 'wektor', odp: '6;200;20', odpTex: r`U_T=6\text{ V},\ R_T=200\ \Omega,\ I=20\text{ mA}`, spr: { py: '[18*Rational(300,900), Rational(600*300,900), Rational(6,300)*1000]' }, wskazowka: r`$R_T$ to $R_1\parallel R_2$ po zwarciu źródła.`, kroki: [r`$U_T=18\cdot\frac{300}{900}=6$ V.`, r`$R_T=\frac{600\cdot300}{900}=200\ \Omega$.`, r`$I=\frac{6}{200+100}=20$ mA.`] },
  { id: 'mier-dc-11', typ: 'dc', poziom: 2, polecenie: r`Dzielnik ma $E=9$ V, $R_1=90\ \Omega$, $R_2=45\ \Omega$, a zaciski a-b są na $R_2$. Podaj $I_N$ w mA i $R_N$ w $\Omega$.`, typOdp: 'wektor', odp: '100;30', odpTex: r`I_N=100\text{ mA},\ R_N=30\ \Omega`, spr: { py: '[Rational(9,90)*1000, Rational(90*45,135)]' }, wskazowka: r`Po zwarciu a-b prąd ogranicza tylko $R_1$.`, kroki: [r`$I_N=\frac9{90}=0{,}1$ A.`, r`$R_N=\frac{90\cdot45}{135}=30\ \Omega$.`] },
  { id: 'mier-dc-12', typ: 'dc', poziom: 3, polecenie: r`Źródło $U_1=10$ V przez $R_1=1\ \Omega$ i źródło $U_2=5$ V przez $R_2=1\ \Omega$ zasilają wspólny $R_3=2\ \Omega$. Podaj prądy $I_1$, $I_2$ i $I_3$ w A. Kierunek $I_1$ i $I_2$ przyjmij od źródeł do węzła.`, typOdp: 'wektor', odp: '4;-1;3', odpTex: r`I_1=4\text{ A},\ I_2=-1\text{ A},\ I_3=3\text{ A}`, spr: { py: '(lambda s: [s[a],s[b],s[c]])(solve([a+b-c, 10-a-2*c, 5-b-2*c],[a,b,c]))' }, wskazowka: r`$I_1+I_2=I_3$, $10=I_1+2I_3$, $5=I_2+2I_3$.`, kroki: [r`Odejmij równania oczek: $I_1-I_2=5$.`, r`$I_3=2I_1-5$, więc $10=I_1+4I_1-10$ i $I_1=4$ A.`, r`$I_2=-1$ A. Minus oznacza, że prąd wpływa do słabszego źródła.`] },
  { id: 'mier-dc-13', typ: 'dc', poziom: 2, polecenie: r`Miernik o rezystancji 99 $\Omega$ ma zakres 1 mA. Jaki bocznik rozszerzy go do 100 mA?`, jedn: 'Ω', odp: '1', odpTex: r`R_b=1\text{ }\Omega`, spr: { py: 'Rational(1*99,99)' }, wskazowka: 'Na boczniku jest to samo napięcie co na mierniku.', kroki: [r`Napięcie na mierniku: $1\text{ mA}\cdot99\ \Omega=99$ mV.`, r`Przez bocznik płynie $100-1=99$ mA, więc $R_b=\frac{99}{99}=1\ \Omega$.`] } ]);
dodaj('mier-bledy', [], [
  { id: 'mier-ble-06', typ: 'bledy', poziom: 1, polecenie: 'Woltomierz klasy 0,5 ma zakres 100 V i pokazuje 40 V. Podaj błąd graniczny w V i błąd względny w %.', typOdp: 'wektor', odp: '0,5;1,25', odpTex: r`\Delta=0{,}5\text{ V},\ \delta=1{,}25\%`, spr: { py: '[Rational(5,1000)*100, Rational(5,1000)*100/40*100]' }, wskazowka: 'Klasa to procent zakresu, a nie wskazania.', kroki: [r`$\Delta=0{,}5\%\cdot100=0{,}5$ V.`, r`$\delta=\frac{0{,}5}{40}=1{,}25\%$. Dlatego zakres dobieraj tak, żeby wskazanie było blisko jego końca.`] },
  { id: 'mier-ble-07', typ: 'bledy', poziom: 2, polecenie: 'Multimetr pokazuje 12,00 V. Dokładność to ±(0,5% wskazania + 2 cyfry). Podaj błąd graniczny.', jedn: 'V', odp: '0,08', odpTex: r`\Delta=0{,}08\text{ V}`, spr: { py: 'Rational(5,1000)*12+2*Rational(1,100)' }, wskazowka: 'Jedna cyfra to tutaj 0,01 V, bo tyle wynosi ostatnie miejsce na wyświetlaczu.', kroki: [r`$0{,}5\%\cdot12=0{,}06$ V.`, r`2 cyfry to $0{,}02$ V. Razem $0{,}08$ V.`] },
  { id: 'mier-ble-08', typ: 'bledy', poziom: 3, polecenie: 'Pięć pomiarów napięcia dało: 10,1; 10,2; 10,3; 10,2; 10,2 V. Podaj średnią i niepewność standardową typu A średniej w V.', typOdp: 'wektor', tol: 0.01, odp: '10,2;0,0316', odpTex: r`\bar U=10{,}2\text{ V},\ u_A\approx0{,}032\text{ V}`, spr: { py: '(lambda q: [sum(q)/5, sqrt(sum((v-sum(q)/5)**2 for v in q)/(5*4))])([Rational(v,10) for v in (101,102,103,102,102)])' }, wskazowka: r`$u_A=\sqrt{\frac{\sum(U_i-\bar U)^2}{n(n-1)}}$.`, kroki: [r`Średnia: $\frac{51}5=10{,}2$ V.`, r`Suma kwadratów odchyleń: $0{,}01+0{,}01=0{,}02$.`, r`$u_A=\sqrt{\frac{0{,}02}{5\cdot4}}=\sqrt{0{,}001}\approx0{,}0316$ V.`] },
  { id: 'mier-ble-09', typ: 'bledy', poziom: 2, polecenie: r`Rezystancję liczysz z $R=\frac UI$. Niepewność względna napięcia to 3%, a prądu 4%. Podaj niepewność względną $R$ w %.`, jedn: '%', odp: '5', odpTex: r`5\text{ \%}`, spr: { py: 'sqrt(3**2+4**2)' }, wskazowka: 'Przy mnożeniu i dzieleniu składasz niepewności względne pod pierwiastkiem.', kroki: [r`$\sqrt{3^2+4^2}=5\%$.`] } ]);
dodaj('mier-db', [], [
  { id: 'mier-db-04', typ: 'db', poziom: 1, polecenie: 'Ile dBm to 5 W?', jedn: 'dBm', tol: 0.005, odp: '36,99', odpTex: r`\approx37\text{ dBm}`, spr: { py: '10*log(5000,10)' }, wskazowka: 'Odniesieniem jest 1 mW.', kroki: [r`5 W to 5000 mW. $10\log5000\approx37$ dBm.`, r`W pamięci: 10 W to 40 dBm, połowa to $-3$ dB.`] },
  { id: 'mier-db-05', typ: 'db', poziom: 2, polecenie: 'Sygnał 0 dBm przechodzi przez wzmacniacz +20 dB, kabel tłumiący 3 dB i wzmacniacz +10 dB. Podaj moc na wyjściu w dBm i w mW.', typOdp: 'wektor', tol: 0.01, odp: '27;501', odpTex: r`27\text{ dBm}\approx500\text{ mW}`, spr: { py: '[0+20-3+10, 10**Rational(27,10)]' }, wskazowka: 'Do dBm możesz dodawać dB.', kroki: [r`$0+20-3+10=27$ dBm.`, r`$10^{2{,}7}\approx501$ mW.`] },
  { id: 'mier-db-06', typ: 'db', poziom: 1, polecenie: 'Dzielnik zmniejsza napięcie z 1 V do 50 mV. Ile wynosi jego wzmocnienie w dB?', jedn: 'dB', tol: 0.005, odp: '-26,02', odpTex: r`\approx-26\text{ dB}`, spr: { py: '20*log(Rational(5,100),10)' }, wskazowka: 'Napięcie, więc 20 log.', kroki: [r`$20\log\frac{0{,}05}{1}\approx-26$ dB.`, r`W pamięci: dzielenie przez 10 to $-20$ dB i jeszcze przez 2 to $-6$ dB.`] } ]);
dodaj('mier-teoria', [], [
  Q('mier-teo-16', 'Sinusoida ma wartość międzyszczytową 10 V. Jaka jest jej wartość skuteczna?', ['Ok. 3,54 V', 'Ok. 7,07 V', '5 V', '10 V'], r`Amplituda to 5 V, a $\frac5{\sqrt2}\approx3{,}54$ V.`, 1, '[0] if abs(N(5/sqrt(2))-3.54)<0.01 else [9]'),
  Q('mier-teo-17', 'Jakie harmoniczne ma symetryczny przebieg prostokątny o wypełnieniu 50%?', ['Tylko nieparzyste', 'Tylko parzyste', 'Tylko pierwszą', 'Wszystkie o tej samej amplitudzie'], 'Ich amplitudy maleją jak 1/n.'),
  Q('mier-teo-18', 'Jak włącza się mierniki do obwodu?', ['Amperomierz szeregowo, woltomierz równolegle', 'Amperomierz równolegle, woltomierz szeregowo', 'Oba szeregowo', 'Oba równolegle'], 'Amperomierz ma małą rezystancję, więc włączony równolegle do źródła robi zwarcie.'),
  Q('mier-teo-19', 'Ile wynosi średnia sinusoidy bez składowej stałej za pełny okres?', ['Zero', 'Amplituda podzielona przez √2', 'Połowa amplitudy', 'Amplituda'], 'Dodatnia i ujemna połówka się znoszą. Wartość skuteczna jest różna od zera.') ]);

/* ---------- druga porcja: telekomunikacja ---------- */
dodaj('tel-podstawy', [], [
  Q('tel-pod-09', 'Źródło nadaje cztery symbole, każdy z prawdopodobieństwem 1/4. Ile wynosi entropia?', ['2 bity na symbol', '4 bity na symbol', '1 bit na symbol', '0,25 bitu na symbol'], r`$H=4\cdot\frac14\log_24=2$.`, 1, '[0] if simplify(log(4,2))==2 else [9]'),
  Q('tel-pod-10', 'Pasmo kanału wzrosło dwa razy, a S/N się nie zmieniło. Co się stanie z pojemnością?', ['Wzrośnie dwa razy', 'Wzrośnie cztery razy', 'Nie zmieni się', 'Zmaleje dwa razy'], r`W $C=B\log_2(1+S/N)$ pasmo stoi przed logarytmem.`) ]);
dodaj('tel-sygnal', [], [
  Q('tel-syg-09', 'Mowę próbkujesz z częstotliwością 8 kHz i kwantujesz na 16 poziomach. Jaka jest przepływność?', ['32 kb/s', '128 kb/s', '64 kb/s', '16 kb/s'], '16 poziomów to 4 bity na próbkę, a nie 16.', 1, '[0] if 8*log(16,2).simplify()==32 else [9]'),
  Q('tel-syg-10', 'Ton 5 kHz próbkujesz z częstotliwością 8 kHz bez filtru. Jaki ton usłyszysz po odtworzeniu?', ['3 kHz', '5 kHz', '8 kHz', '13 kHz'], r`Powyżej $\frac{f_s}2=4$ kHz widmo się odbija: $8-5=3$ kHz.`, 1, '[0] if 8-5==3 else [9]'),
  Q('tel-syg-11', 'O ile poprawi się stosunek sygnału do szumu kwantyzacji po dodaniu 2 bitów na próbkę?', ['Ok. 12 dB', 'Ok. 2 dB', 'Ok. 6 dB', 'Ok. 3 dB'], 'Każdy bit to dwa razy mniejszy krok kwantyzacji, czyli około 6 dB.', 1, '[0] if abs(N(20*log(4,10))-12)<0.1 else [9]') ]);
dodaj('tel-modulacje', [], [
  Q('tel-mod-09', 'Modem QPSK nadaje milion symboli na sekundę. Jaka jest szybkość transmisji?', ['2 Mb/s', '1 Mb/s', '4 Mb/s', '500 kb/s'], 'QPSK ma 4 stany, więc symbol niesie 2 bity.', 1, '[0] if simplify(log(4,2))==2 else [9]'),
  Q('tel-mod-10', 'Co jest prawdą o 256-QAM w porównaniu z 16-QAM?', ['Niesie dwa razy więcej bitów w symbolu', 'Wymaga lepszego stosunku sygnału do szumu', 'Jest odporniejsza na zakłócenia', 'Zmienia tylko częstotliwość nośnej'], '256 stanów to 8 bitów, a 16 stanów to 4. Punkty leżą gęściej, więc łatwiej je pomylić.', 2),
  Q('tel-mod-11', 'Czego potrzebuje detekcja koherentna?', ['Odtworzenia fazy nośnej w odbiorniku', 'Dwóch anten nadawczych', 'Sygnału bez nośnej i bez szumu', 'Klucza szyfrującego'], 'Detekcja niekoherentna obywa się bez fazy, ale daje więcej błędów przy tym samym szumie.'),
  Q('tel-mod-12', 'Na czym polega MIMO?', ['Na użyciu wielu anten po obu stronach łącza', 'Na podziale kanału na szczeliny czasowe', 'Na przesyłaniu wielu barw światła w jednym włóknie', 'Na przydzieleniu każdemu osobnego kodu'], 'Anteny tworzą równoległe strumienie w tym samym paśmie. Pozostałe opisy to TDM, WDM i CDM.') ]);
dodaj('tel-media', [], [
  Q('tel-med-09', 'Światłowód tłumi 0,2 dB/km. Ile razy osłabnie moc po 50 km?', ['10 razy', '2 razy', '50 razy', '100 razy'], r`$0{,}2\cdot50=10$ dB, a 10 dB mocy to 10 razy.`, 1, '[0] if 10**(Rational(2,10)*50/10)==10 else [9]'),
  Q('tel-med-10', 'Jaką długość ma fala o częstotliwości 3 GHz w powietrzu?', ['10 cm', '1 m', '1 cm', '30 cm'], r`$\lambda=\frac{3\cdot10^8}{3\cdot10^9}=0{,}1$ m.`, 1, '[0] if Rational(3*10**8,3*10**9)==Rational(1,10) else [9]'),
  Q('tel-med-11', 'Po co skręca się żyły w skrętce?', ['Żeby zmniejszyć przesłuchy i zakłócenia', 'Żeby zwiększyć rezystancję', 'Żeby kabel był krótszy', 'Żeby przesyłać światło'], 'Zakłócenia indukują się w obu żyłach podobnie i w odbiorniku różnicowym się znoszą.') ]);
dodaj('tel-sieci', [], [
  Q('tel-sie-09', 'Jaka jest kolejność jednostek danych przy wysyłaniu, od warstwy transportowej w dół?', ['Segment, pakiet, ramka, bity', 'Ramka, pakiet, segment, bity', 'Pakiet, segment, ramka, bity', 'Bity, ramka, pakiet, segment'], 'Każda niższa warstwa pakuje dane z wyższej i dodaje własny nagłówek.'),
  Q('tel-sie-10', 'Jaki jest adres rozgłoszeniowy sieci 192.168.5.0/24?', ['192.168.5.255', '192.168.5.0', '192.168.5.1', '255.255.255.0'], 'W adresie rozgłoszeniowym wszystkie bity hosta są jedynkami.'),
  Q('tel-sie-11', 'Na podstawie czego przełącznik (switch) kieruje ramki?', ['Adresu MAC odbiorcy', 'Adresu IP odbiorcy', 'Numeru portu TCP', 'Nazwy domenowej'], 'Działa w warstwie łącza danych. Według adresów IP kieruje router.') ]);
dodaj('tel-dostep', [], [
  Q('tel-dos-09', 'Strumień E1 ma 32 szczeliny po 64 kb/s. Jaka jest jego przepływność?', ['2,048 Mb/s', '1,544 Mb/s', '64 kb/s', '8 Mb/s'], r`$32\cdot64=2048$ kb/s. W rozmowach używa się 30 szczelin, bo dwie są na synchronizację i sygnalizację.`, 1, '[0] if 32*64==2048 else [9]'),
  Q('tel-dos-10', 'Od czego najmocniej zależy szybkość łącza xDSL?', ['Od długości linii miedzianej', 'Od liczby komputerów w domu', 'Od pory roku', 'Od koloru przewodów'], 'Tłumienie pary miedzianej rośnie z długością i częstotliwością.') ]);
dodaj('tel-komorkowe', [], [
  Q('tel-kom-09', 'Operator ma 210 kanałów i klaster z 7 komórek. Ile kanałów przypada na komórkę?', ['30', '210', '7', '1470'], r`$\frac{210}7=30$. Większy klaster daje mniej kanałów na komórkę, ale też mniejsze zakłócenia.`, 1, '[0] if 210//7==30 else [9]'),
  Q('tel-kom-10', 'Czym jest handover?', ['Przekazaniem trwającego połączenia do innej komórki', 'Zalogowaniem się do sieci za granicą', 'Zmianą operatora z zachowaniem numeru', 'Szyfrowaniem rozmowy'], 'Korzystanie z obcej sieci to roaming.'),
  Q('tel-kom-11', 'Jaką technikę dostępu stosuje LTE w łączu w dół?', ['OFDMA', 'FDMA z jedną nośną', 'WCDMA', 'CSMA/CD'], 'WCDMA należy do 3G. W łączu w górę LTE używa SC-FDMA.') ]);
dodaj('tel-radio', [], [
  Q('tel-rad-09', 'Ile w przybliżeniu trwa droga sygnału do satelity geostacjonarnego i z powrotem na Ziemię?', ['0,24 s', '0,024 s', '2,4 s', '24 µs'], r`$\frac{2\cdot36\,000}{300\,000}=0{,}24$ s.`, 1, '[0] if Rational(2*36000,300000)==Rational(24,100) else [9]'),
  Q('tel-rad-10', 'Ilu satelitów GPS potrzeba co najmniej do wyznaczenia pozycji w trzech wymiarach?', ['4', '3', '2', '1'], 'Trzy współrzędne i poprawka zegara odbiornika to cztery niewiadome.') ]);

/* ---------- druga porcja: technologie informacyjne ---------- */
const dodajTI = (id, z) => dodaj(id, [], z.map(q => ({ ...q, wiele: true })));
dodajTI('ti-podstawy', [
  Q('ti-pod-07', 'Ile to jest szesnastkowe 2F w systemie dziesiętnym?', ['47', '215', '32', '45'], r`$2\cdot16+15=47$.`, 1, "[0] if int('2F',16)==47 else [9]"),
  Q('ti-pod-08', 'Ile różnych wartości zapiszesz na 10 bitach?', ['1024', '100', '1000', '512'], r`$2^{10}=1024$.`, 1, '[0] if 2**10==1024 else [9]') ]);
dodajTI('ti-latex', [
  Q('ti-lat-16', 'Gdzie w dokumencie LaTeX stoi \\usepackage?', ['Przed \\begin{document}', 'Po \\end{document}', 'W środku każdego akapitu', 'Tylko w pliku .bib'], 'Ta część pliku nazywa się preambułą.'),
  Q('ti-lat-17', 'Co zrobi pusta linia w tekście w LaTeX-u?', ['Zacznie nowy akapit', 'Zacznie nową stronę', 'Zgłosi błąd', 'Nic, zostanie pominięta'], 'Kilka spacji pod rząd LaTeX traktuje jak jedną.') ]);
dodajTI('ti-arkusze', [
  Q('ti-ark-14', 'Formuła =B$2 stoi w C2. Jaka będzie po skopiowaniu do D5?', ['=C$2', '=B$2', '=C$5', '=B$5'], 'Kolumna jest względna, więc przesuwa się o jedną. Wiersz jest zablokowany dolarem.'),
  Q('ti-ark-12', 'W A1:A5 są liczby 1, 4, 3, 5, 7. Co zwróci =LICZ.JEŻELI(A1:A5;">3")?', ['3', '16', '4', '5'], 'Funkcja liczy komórki, a nie sumuje. Warunek spełniają 4, 5 i 7.', 1, '[0] if sum(v>3 for v in (1,4,3,5,7))==3 else [9]'),
  Q('ti-ark-13', 'Co daje FAŁSZ jako ostatni argument WYSZUKAJ.PIONOWO?', ['Szuka dokładnie tej wartości', 'Szuka wartości przybliżonej', 'Wyłącza funkcję', 'Szuka od dołu tabeli'], 'Z PRAWDA pierwsza kolumna musi być posortowana rosnąco.') ]);
dodajTI('ti-sql', [
  Q('ti-sql-13', 'Kolumna x ma wartości 2, 4, NULL. Co zwróci SELECT AVG(x)?', ['3', '2', 'NULL', '6'], 'Funkcje agregujące pomijają NULL, więc dzielisz sumę 6 przez 2.', 1, '[0] if Rational(2+4,2)==3 else [9]'),
  Q('ti-sql-14', 'Co zwróci LEFT JOIN, gdy wiersz z lewej tabeli nie ma pary?', ['Ten wiersz z NULL w kolumnach prawej tabeli', 'Nic, wiersz zostanie pominięty', 'Błąd', 'Wszystkie wiersze prawej tabeli'], 'Taki wiersz pomija INNER JOIN.'),
  Q('ti-sql-15', 'Jakie cechy ma klucz główny?', ['Nie powtarza się', 'Nie może być NULL', 'Musi być liczbą', 'Musi być zaszyfrowany'], 'Może to być też tekst albo kilka kolumn razem.', 2),
  Q('ti-sql-16', 'Czym różni się WHERE od HAVING?', ['WHERE filtruje wiersze przed grupowaniem, HAVING gotowe grupy', 'HAVING filtruje wiersze przed grupowaniem, WHERE gotowe grupy', 'Niczym', 'WHERE działa tylko w DELETE'], 'Dlatego COUNT(*) > 5 piszesz w HAVING.') ]);
dodajTI('ti-obliczenia', [
  Q('ti-obl-09', 'A ma rozmiar 2×3, a B 3×4. Jaki rozmiar ma A*B w MATLAB-ie?', ['2×4', '3×3', '4×2', 'Pojawi się błąd'], 'Liczba kolumn A równa się liczbie wierszy B. Wynik bierze wiersze z A i kolumny z B.', 1, '[0] if (zeros(2,3)*zeros(3,4)).shape==(2,4) else [9]'),
  Q('ti-obl-10', 'Ile elementów ma w MATLAB-ie wektor 1:2:9?', ['5', '9', '4', '2'], 'To 1, 3, 5, 7, 9. Środkowa liczba jest krokiem.', 1, '[0] if len(list(__import__("builtins").range(1,10,2)))==5 else [9]') ]);
dodajTI('ti-systemy', [
  Q('ti-sys-13', 'Jakie prawa daje chmod 755?', ['Właściciel wszystko, reszta odczyt i wykonanie', 'Wszyscy wszystko', 'Właściciel odczyt, reszta nic', 'Właściciel zapis, reszta wykonanie'], '7 to rwx, a 5 to r-x.'),
  Q('ti-sys-14', 'Jesteś w /home/ola/dok. Dokąd zaprowadzi cd ../foto?', ['/home/ola/foto', '/home/foto', '/home/ola/dok/foto', '/foto'], 'Dwie kropki to katalog nadrzędny.') ]);
dodajTI('ti-skrypty', [
  Q('ti-skr-09', 'Co zawiera $? w Bashu?', ['Kod wyjścia ostatniego polecenia', 'Liczbę argumentów', 'Numer procesu', 'Nazwę skryptu'], 'Zero oznacza sukces, a każda inna liczba błąd.'),
  Q('ti-skr-10', 'Po co w pierwszej linii skryptu jest #!/bin/bash?', ['Wskazuje program, który ma go wykonać', 'To zwykły komentarz bez znaczenia', 'Nadaje prawa do wykonania', 'Włącza tryb administratora'], 'Prawo do wykonania nadaje osobno chmod +x.') ]);
dodajTI('ti-python', [
  Q('ti-py-09', 'Co zwróci list(range(2, 10, 3))?', ['[2, 5, 8]', '[2, 5, 8, 11]', '[2, 3]', '[2, 10, 3]'], 'Koniec zakresu nie należy do wyniku.', 1, '[0] if list(__import__("builtins").range(2,10,3))==[2,5,8] else [9]'),
  Q('ti-py-10', 'Co zwróci [x**2 for x in range(4)]?', ['[0, 1, 4, 9]', '[1, 4, 9, 16]', '[0, 2, 4, 6]', '[0, 1, 4, 9, 16]'], 'range(4) daje 0, 1, 2, 3.', 1, '[0] if [q**2 for q in __import__("builtins").range(4)]==[0,1,4,9] else [9]'),
  Q('ti-py-11', 'Które typy w Pythonie są niezmienne?', ['Krotka (tuple)', 'Napis (str)', 'Lista (list)', 'Słownik (dict)'], 'Listę i słownik możesz zmieniać w miejscu.', 2) ]);
dodajTI('ti-bezp', [
  Q('ti-bez-14', 'Czym sprawdzasz podpis elektroniczny pod dokumentem od Jana?', ['Kluczem publicznym Jana', 'Kluczem prywatnym Jana', 'Swoim kluczem prywatnym', 'Hasłem Jana'], 'Podpis powstał kluczem prywatnym Jana, więc pasuje do niego tylko jego klucz publiczny.'),
  Q('ti-bez-15', 'Który zestaw to prawdziwe uwierzytelnianie dwuskładnikowe?', ['Hasło i kod z telefonu', 'Hasło i drugie hasło', 'Login i hasło', 'PIN i pytanie pomocnicze'], 'Składniki muszą być różnego rodzaju: coś, co wiesz, i coś, co masz albo czym jesteś.') ]);
dodajTI('ti-struktury', [
  Q('ti-str-14', 'Do kolejki wstawiono 1, 2, 3 i pobrano jeden element. Co jest teraz na początku?', ['2', '1', '3', 'Kolejka jest pusta'], 'Kolejka działa jak FIFO, więc pierwsza wyszła jedynka.'),
  Q('ti-str-15', 'Kopiec z minimum w korzeniu ma tablicę 2, 5, 3 (od indeksu 1). Jak wygląda po wstawieniu 1?', ['1, 2, 3, 5', '1, 2, 5, 3', '2, 5, 3, 1', '1, 5, 3, 2'], 'Jedynka trafia na indeks 4, zamienia się z ojcem 5, a potem z korzeniem 2.', 1, '[0] if __import__("functools").reduce(lambda h,v: (__import__("heapq").heappush(h,v), h)[1], [1], [2,5,3])==[1,2,3,5] else [9]'),
  Q('ti-str-16', 'Kopiec jest w tablicy od indeksu 1. Jaki indeks ma ojciec elementu 11?', ['5', '6', '10', '22'], r`$\lfloor11/2\rfloor=5$.`, 1, '[0] if 11//2==5 else [9]') ]);
dodajTI('ti-protokoly', [
  Q('ti-pro-09', 'Jak TCP nawiązuje połączenie?', ['SYN, SYN-ACK, ACK', 'SYN, FIN, ACK', 'ACK, SYN, ACK', 'GET, POST, OK'], 'To uzgadnianie trójetapowe. FIN kończy połączenie.'),
  Q('ti-pro-10', 'Ile urządzeń zaadresujesz w sieci z prefiksem /27?', ['30', '32', '27', '62'], r`$2^5-2=30$, bo odpada adres sieci i rozgłoszeniowy.`, 1, '[0] if 2**5-2==30 else [9]'),
  Q('ti-pro-11', 'Który protokół automatycznie przydziela adres IP?', ['DHCP', 'DNS', 'ARP', 'ICMP'], 'DNS zamienia nazwy na adresy, ARP znajduje adres MAC, a ICMP służy między innymi do ping.') ]);
})();
