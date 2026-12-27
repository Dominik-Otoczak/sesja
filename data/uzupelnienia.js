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
})();
