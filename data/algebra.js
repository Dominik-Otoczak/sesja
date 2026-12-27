// Zadania własne na wzór egzaminów 2025 i 2026. spr.py: wyrażenie sympy liczone z danych odczytanych z treści (M macierze, P punkty, L proste, PL płaszczyzny, E układ, F wyrażenie).
(() => {
const r = String.raw, D = (id, zrodlo, teoria, metoda, pulapki, zadania) => BAZA.dodajDzial({ id, przedmiot: 'alg', zrodlo, teoria, metody: metoda.length ? [{ nazwa: metoda[0], kroki: metoda.slice(1) }] : [], pulapki, zadania });

D('alg-indukcja', 'Dział z programu wykładu', [
  r`Dwumian Newtona: $$(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k,\qquad \binom nk=\frac{n!}{k!(n-k)!}$$`,
  r`Indukcja: sprawdzasz pierwszy przypadek, zakładasz wzór dla $n$ i dowodzisz go dla $n+1$.` ],
 ['Szukanie jednego wyrazu z dwumianu', r`Zapisz ogólny wyraz $\binom nk a^{n-k}b^k$.`, r`Zbierz potęgę $x$ i przyrównaj ją do szukanej.`, r`Wylicz $k$, podstaw i pilnuj znaku.`],
 [ r`Minus należy do $b$. Przy nieparzystym $k$ wyraz jest ujemny.`, r`W $(2x)^4$ potęgujesz też dwójkę.`, r`W kroku indukcyjnym musisz użyć założenia. Bez tego to nie jest dowód.` ],
 [
  { id: 'alg-ind-01', typ: 'dwumian', poziom: 1, polecenie: r`Podaj współczynnik przy $x^4$ w rozwinięciu wyrażenia.`, wzor: r`(2x-1)^6`, odp: '240', odpTex: '240', spr: { py: 'Poly(expand(F),x).coeff_monomial(x**4)' },
    wskazowka: r`Ogólny wyraz: $\binom6k(2x)^{6-k}(-1)^k$. Kiedy potęga $x$ równa się 4?`, kroki: [ r`$6-k=4$, więc $k=2$.`, { t: r`$\binom62\cdot2^4\cdot(-1)^2=15\cdot16=240$.`, py: '15*16==240 and binomial(6,2)==15' } ] },
  { id: 'alg-ind-02', typ: 'dwumian', poziom: 2, polecenie: r`Podaj wyraz wolny (bez $x$) w rozwinięciu wyrażenia.`, wzor: r`\left(x^2-\frac{1}{x}\right)^9`, odp: '84', odpTex: '84', spr: { py: 'expand(F).coeff(x,0)' },
    wskazowka: r`Zbierz potęgę: $x^{2(9-k)}\cdot x^{-k}$.`, kroki: [ r`Potęga $x$ to $18-3k$. Zero daje $k=6$.`, { t: r`$\binom96(-1)^6=84$.`, py: 'binomial(9,6)==84' } ] },
  { id: 'alg-ind-03', typ: 'indukcja', poziom: 2, polecenie: r`Udowodnij indukcyjnie na kartce wzór poniżej, a potem podaj z niego wartość sumy dla $n=20$.`, wzor: r`1\cdot2+2\cdot3+\dots+n(n+1)=\frac{n(n+1)(n+2)}{3}`, opisowe: true, odp: '3080', odpTex: '3080', spr: { py: 'Sum(n*(n+1),(n,1,20)).doit()' },
    wskazowka: r`W kroku indukcyjnym do obu stron dodaj $(n+1)(n+2)$ i wyłącz wspólny czynnik.`, kroki: [ r`Dla $n=1$: $1\cdot2=2$ oraz $\frac{1\cdot2\cdot3}{3}=2$. Zgadza się.`,
      { t: r`Krok: $\frac{n(n+1)(n+2)}{3}+(n+1)(n+2)=(n+1)(n+2)\left(\frac n3+1\right)=\frac{(n+1)(n+2)(n+3)}{3}$.`, py: 'simplify(n*(n+1)*(n+2)/3+(n+1)*(n+2)-(n+1)*(n+2)*(n+3)/3)==0' }, r`To wzór dla $n+1$, co kończy dowód. Dla $n=20$: $\frac{20\cdot21\cdot22}{3}=3080$.` ] }
 ]);

D('alg-zespolone', 'Typy z egzaminów 2025 i 2026: potęga, pierwiastki, równanie kwadratowe', [
  r`Postać trygonometryczna: $z=|z|(\cos\varphi+i\sin\varphi)$, gdzie $|z|=\sqrt{a^2+b^2}$.`,
  r`Wzór de Moivre’a: $$z^n=|z|^n(\cos n\varphi+i\sin n\varphi)$$`,
  r`Pierwiastki stopnia $n$: jest ich dokładnie $n$, $$w_k=\sqrt[n]{|z|}\left(\cos\frac{\varphi+2k\pi}{n}+i\sin\frac{\varphi+2k\pi}{n}\right),\quad k=0,\dots,n-1$$` ],
 ['Wysoka potęga', r`Policz moduł i kąt. Kąt odczytaj z ćwiartki, w której leży punkt.`, r`Podnieś moduł do potęgi, a kąt pomnóż przez $n$.`, r`Odejmij wielokrotność $2\pi$ i wróć do postaci algebraicznej.`],
 [ r`$\operatorname{arctg}\frac ba$ daje dobry kąt tylko dla $a>0$. Narysuj punkt.`, r`Pierwiastek z liczby zespolonej to zbiór $n$ liczb, a nie jedna.`, r`W równaniu $\sqrt\Delta$ szukaj jako $x+yi$ z $(x+yi)^2=\Delta$.` ],
 [
  { id: 'alg-zesp-01', typ: 'potega-C', poziom: 2, polecenie: 'Oblicz. Wynik podaj w postaci algebraicznej.', wzor: r`(1-\sqrt{3}i)^{10}`, odp: '-512+512sqrt(3)i', odpTex: r`-512+512\sqrt3\,i`, spr: { py: 'expand(F)' },
    wskazowka: r`Moduł to 2, punkt leży w IV ćwiartce, więc $\varphi=-\frac\pi3$.`, kroki: [ r`$|z|=\sqrt{1+3}=2$, $\varphi=-\frac\pi3$.`, r`$z^{10}=2^{10}$ z kątem $-\frac{10\pi}{3}$. Po dodaniu $4\pi$: $\frac{2\pi}{3}$.`, { t: r`$1024\left(-\frac12+\frac{\sqrt3}{2}i\right)=-512+512\sqrt3\,i$.`, py: 'cos(2*pi/3)==-Rational(1,2) and cos(-10*pi/3)==cos(2*pi/3)' } ] },
  { id: 'alg-zesp-02', typ: 'potega-C', poziom: 1, polecenie: 'Oblicz. Wynik podaj w postaci algebraicznej.', wzor: r`(-1+i)^{14}`, odp: '128i', odpTex: r`128i`, spr: { py: 'expand(F)' },
    wskazowka: r`Można też policzyć $(-1+i)^2$ i podnieść do siódmej.`, kroki: [ { t: r`$(-1+i)^2=1-2i-1=-2i$.`, py: 'expand((-1+I)**2)==-2*I' }, { t: r`$(-2i)^7=-128\,i^7=-128\cdot(-i)=128i$.`, py: '(-2*I)**7==128*I' } ] },
  { id: 'alg-zesp-03', typ: 'pierwiastki-C', poziom: 2, polecenie: 'Oblicz w zbiorze liczb zespolonych. Podaj wszystkie wartości w postaci algebraicznej.', wzor: r`\sqrt[3]{8i}`, typOdp: 'zbior', odp: 'sqrt(3)+i; -sqrt(3)+i; -2i', odpTex: r`\sqrt3+i,\quad -\sqrt3+i,\quad -2i`, spr: { py: 'solveC(x**3-8*I)' },
    wskazowka: r`$8i$ ma moduł 8 i kąt $\frac\pi2$. Kolejne pierwiastki różnią się o $\frac{2\pi}{3}$.`, kroki: [ r`Moduł każdego pierwiastka: $\sqrt[3]8=2$.`, r`Kąty: $\frac\pi6,\ \frac{5\pi}6,\ \frac{3\pi}2$.`, r`$2(\cos\frac\pi6+i\sin\frac\pi6)=\sqrt3+i$, $2(\cos\frac{5\pi}6+i\sin\frac{5\pi}6)=-\sqrt3+i$, $2\cdot(-i)=-2i$.` ] },
  { id: 'alg-zesp-04', typ: 'pierwiastki-C', poziom: 2, polecenie: 'Oblicz w zbiorze liczb zespolonych. Podaj wszystkie wartości w postaci algebraicznej.', wzor: r`\sqrt[4]{-16}`, typOdp: 'zbior', odp: 'sqrt(2)+sqrt(2)i; -sqrt(2)+sqrt(2)i; -sqrt(2)-sqrt(2)i; sqrt(2)-sqrt(2)i', odpTex: r`\pm\sqrt2\pm\sqrt2\,i\ \text{(cztery liczby)}`, spr: { py: 'solveC(x**4+16)' },
    wskazowka: r`$-16$ ma kąt $\pi$. Pierwszy pierwiastek ma kąt $\frac\pi4$.`, kroki: [ r`Moduł: $\sqrt[4]{16}=2$. Kąty: $\frac\pi4,\frac{3\pi}4,\frac{5\pi}4,\frac{7\pi}4$.`, r`$2\cos\frac\pi4=\sqrt2$, więc pierwiastki to wszystkie kombinacje znaków $\pm\sqrt2\pm\sqrt2i$.` ] },
  { id: 'alg-zesp-05', typ: 'rownanie-C', poziom: 2, polecenie: 'Rozwiąż równanie w zbiorze liczb zespolonych.', wzor: r`x^2+(1-2i)x-3-i=0`, typOdp: 'zbior', odp: '1+i; -2+i', odpTex: r`x_1=1+i,\quad x_2=-2+i`, spr: { py: 'solveC(F)' },
    wskazowka: r`Policz deltę tak jak zwykle. Tu wychodzi liczba rzeczywista.`, kroki: [ { t: r`$\Delta=(1-2i)^2+12+4i=-3-4i+12+4i=9$.`, py: 'expand((1-2*I)**2+12+4*I)==9' }, { t: r`$x=\frac{-1+2i\pm3}{2}$, czyli $1+i$ oraz $-2+i$.`, py: 'expand((-1+2*I+3)/2)==1+I' } ] },
  { id: 'alg-zesp-06', typ: 'rownanie-C', poziom: 3, polecenie: 'Rozwiąż równanie w zbiorze liczb zespolonych.', wzor: r`x^2-(3+i)x+2+6i=0`, typOdp: 'zbior', odp: '2i; 3-i', odpTex: r`x_1=3-i,\quad x_2=2i`, spr: { py: 'solveC(F)' },
    wskazowka: r`Delta wychodzi urojona. Pierwiastek z niej szukaj jako $a+bi$.`, kroki: [ { t: r`$\Delta=(3+i)^2-8-24i=8+6i-8-24i=-18i$.`, py: 'expand((3+I)**2-8-24*I)==-18*I' }, { t: r`$(a+bi)^2=-18i$ daje $a^2=b^2$ i $2ab=-18$, stąd $\sqrt\Delta=\pm(3-3i)$.`, py: 'expand((3-3*I)**2)==-18*I' }, { t: r`$x=\frac{3+i\pm(3-3i)}{2}$, czyli $3-i$ oraz $2i$.`, py: 'expand((3+I+3-3*I)/2)==3-I' } ] }
 ]);

D('alg-wielomiany', 'Typy z egzaminów: wielomian z danym pierwiastkiem zespolonym, ułamki proste', [
  r`Wielomian o współczynnikach rzeczywistych ma pierwiastki zespolone w parach: gdy $a+bi$, to też $a-bi$.`,
  r`Para sprzężona daje czynnik $$(x-a)^2+b^2=x^2-2ax+a^2+b^2$$`,
  r`Ułamki proste: czynnik $(x-a)^k$ daje $\frac{A_1}{x-a}+\dots+\frac{A_k}{(x-a)^k}$, a nierozkładalny $x^2+px+q$ daje $\frac{Bx+C}{x^2+px+q}$.` ],
 ['Rozkład na ułamki proste', 'Rozłóż mianownik na czynniki.', 'Zapisz ułamki z niewiadomymi licznikami.', 'Pomnóż przez mianownik. Podstaw pierwiastki mianownika, a resztę wyznacz z porównania współczynników.'],
 [ 'Nad czynnikiem kwadratowym bez pierwiastków licznik to Bx + C, a nie sama liczba.', 'Dla pierwiastka podwójnego potrzebne są dwa ułamki.', 'Gdy stopień licznika nie jest mniejszy od stopnia mianownika, najpierw podziel wielomiany.' ],
 [
  { id: 'alg-wiel-01', typ: 'wielomian', poziom: 2, polecenie: r`Wyznacz pozostałe pierwiastki równania, wiedząc, że jednym z nich jest $1+2i$.`, wzor: r`x^4-x^3-3x^2+17x-30=0`, typOdp: 'zbior', odp: '1-2i; 2; -3', odpTex: r`1-2i,\quad 2,\quad -3`, spr: { py: '[s for s in solveC(F) if not rowne(s,1+2*I)]' },
    wskazowka: r`Drugi pierwiastek znasz od razu. Podziel wielomian przez $x^2-2x+5$.`, kroki: [ r`Sprzężony pierwiastek to $1-2i$. Czynnik: $(x-1)^2+4=x^2-2x+5$.`, { t: r`Dzielenie daje $x^2+x-6$.`, py: 'expand((x**2-2*x+5)*(x**2+x-6)-F)==0' }, r`$x^2+x-6=(x-2)(x+3)$, więc zostają $2$ i $-3$.` ] },
  { id: 'alg-wiel-02', typ: 'wielomian', poziom: 2, polecenie: r`Wyznacz pozostałe pierwiastki równania, wiedząc, że jednym z nich jest $2-i$.`, wzor: r`x^4-4x^3+9x^2-16x+20=0`, typOdp: 'zbior', odp: '2+i; 2i; -2i', odpTex: r`2+i,\quad 2i,\quad -2i`, spr: { py: '[s for s in solveC(F) if not rowne(s,2-I)]' },
    wskazowka: r`Czynnik z pary sprzężonej: $(x-2)^2+1$.`, kroki: [ r`Drugi pierwiastek: $2+i$. Czynnik: $x^2-4x+5$.`, { t: r`Dzielenie daje $x^2+4$.`, py: 'expand((x**2-4*x+5)*(x**2+4)-F)==0' }, r`$x^2=-4$ daje $\pm2i$.` ] },
  { id: 'alg-wiel-03', typ: 'ulamki', poziom: 2, polecenie: r`Rozłóż funkcję na ułamki proste $\frac{A}{x-1}+\frac{Bx+C}{x^2+1}$. Podaj kolejno $A;\ B;\ C$.`, wzor: r`\frac{3x^2-4x+5}{x^3-x^2+x-1}`, typOdp: 'wektor', odp: '2;1;-3', odpTex: r`\frac{2}{x-1}+\frac{x-3}{x^2+1}`, spr: { py: 'wsp(F, a/(x-1)+(b*x+c)/(x**2+1))' },
    wskazowka: r`Podstaw $x=1$ po pomnożeniu przez mianownik. Od razu masz $A$.`, kroki: [ r`$3x^2-4x+5=A(x^2+1)+(Bx+C)(x-1)$.`, r`$x=1$: $4=2A$, więc $A=2$.`, r`Przy $x^2$: $3=A+B$, więc $B=1$. Wyraz wolny: $5=A-C$, więc $C=-3$.` ] },
  { id: 'alg-wiel-04', typ: 'ulamki', poziom: 3, polecenie: r`Rozłóż funkcję na ułamki proste $\frac{A}{x+2}+\frac{B}{x-1}+\frac{C}{(x-1)^2}$. Podaj kolejno $A;\ B;\ C$.`, wzor: r`\frac{5x+1}{(x+2)(x-1)^2}`, typOdp: 'wektor', odp: '-1;1;2', odpTex: r`-\frac{1}{x+2}+\frac{1}{x-1}+\frac{2}{(x-1)^2}`, spr: { py: 'wsp(F, a/(x+2)+b/(x-1)+c/(x-1)**2)' },
    wskazowka: r`$x=1$ daje $C$, $x=-2$ daje $A$. $B$ policz z porównania przy $x^2$.`, kroki: [ r`$5x+1=A(x-1)^2+B(x+2)(x-1)+C(x+2)$.`, r`$x=1$: $6=3C$, $C=2$. $x=-2$: $-9=9A$, $A=-1$.`, r`Przy $x^2$: $0=A+B$, więc $B=1$.` ] }
 ]);

D('alg-macierze', 'Typ z egzaminu 2026: równanie macierzowe', [
  r`Mnożenie: wiersz razy kolumna. Wynik istnieje, gdy liczba kolumn pierwszej równa się liczbie wierszy drugiej. Na ogół $AB\ne BA$.`,
  r`Macierz odwrotna $2\times2$: $$\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$$`,
  r`$AX=B\Rightarrow X=A^{-1}B$, ale $XA=B\Rightarrow X=BA^{-1}$.` ],
 ['Równanie macierzowe', 'Zobacz, po której stronie X stoi znana macierz.', 'Pomnóż przez odwrotną z tej samej strony.', 'Gdy X jest kolumną, szybciej rozwiążesz zwykły układ równań.', 'Sprawdź wynik mnożeniem.'],
 [ r`$X=BA^{-1}$ i $X=A^{-1}B$ to zwykle różne macierze.`, r`$(AB)^{-1}=B^{-1}A^{-1}$, w odwróconej kolejności.`, r`Dla macierzy $3\times3$ dopełnienia trzeba jeszcze transponować.` ],
 [
  { id: 'alg-mac-01', typ: 'macierzowe', poziom: 2, polecenie: r`Rozwiąż równanie. Podaj elementy kolumny $X$ od góry.`, wzor: r`\begin{bmatrix}1&2&1\\2&1&-1\\1&-1&1\end{bmatrix}X=\begin{bmatrix}3\\0\\3\end{bmatrix}`, typOdp: 'wektor', odp: '1;0;2', odpTex: r`X=\begin{bmatrix}1\\0\\2\end{bmatrix}`, spr: { py: 'list(M[0].inv()*M[1])' },
    wskazowka: 'To układ trzech równań. Dodaj pierwsze równanie do drugiego.', kroki: [ r`Suma I i II: $3x+3y=3$, czyli $x+y=1$.`, r`I minus III: $3y=0$, więc $y=0$ i $x=1$.`, r`Z pierwszego: $z=3-1-0=2$.` ] },
  { id: 'alg-mac-02', typ: 'macierzowe', poziom: 2, polecenie: r`Rozwiąż równanie. Podaj elementy $X$ wierszami.`, wzor: r`X\begin{bmatrix}1&2\\3&5\end{bmatrix}=\begin{bmatrix}2&3\\1&4\end{bmatrix}`, typOdp: 'wektor', odp: '-1;1;7;-2', odpTex: r`X=\begin{bmatrix}-1&1\\7&-2\end{bmatrix}`, spr: { py: 'list(M[1]*M[0].inv())' },
    wskazowka: r`Macierz stoi po prawej, więc $X=BA^{-1}$.`, kroki: [ { t: r`$\det A=5-6=-1$, $A^{-1}=\begin{bmatrix}-5&2\\3&-1\end{bmatrix}$.`, py: 'M[0].inv()==Matrix([[-5,2],[3,-1]])' }, r`$X=\begin{bmatrix}2&3\\1&4\end{bmatrix}\begin{bmatrix}-5&2\\3&-1\end{bmatrix}=\begin{bmatrix}-1&1\\7&-2\end{bmatrix}$.` ] },
  { id: 'alg-mac-03', typ: 'dzialania', poziom: 1, polecenie: r`Oblicz $AB-BA$. Podaj elementy wierszami.`, wzor: r`A=\begin{bmatrix}1&2\\0&1\end{bmatrix},\quad B=\begin{bmatrix}3&0\\1&2\end{bmatrix}`, typOdp: 'wektor', odp: '2;-2;0;-2', odpTex: r`\begin{bmatrix}2&-2\\0&-2\end{bmatrix}`, spr: { py: 'list(M[0]*M[1]-M[1]*M[0])' },
    wskazowka: 'Policz oba iloczyny osobno. Nie są równe.', kroki: [ { t: r`$AB=\begin{bmatrix}5&4\\1&2\end{bmatrix}$, $BA=\begin{bmatrix}3&6\\1&4\end{bmatrix}$.`, py: 'M[0]*M[1]==Matrix([[5,4],[1,2]]) and M[1]*M[0]==Matrix([[3,6],[1,4]])' }, 'Odejmij element po elemencie.' ] }
 ]);

D('alg-wyznaczniki', 'Typ z egzaminu 2025: wyznacznik X z równania AX = B', [
  r`$2\times2$: $ad-bc$. Dla $3\times3$ schemat Sarrusa albo rozwinięcie Laplace’a.`,
  r`Własności dla macierzy stopnia $n$: $$\det(AB)=\det A\cdot\det B,\quad \det A^{-1}=\frac1{\det A},\quad \det(cA)=c^n\det A,\quad \det A^T=\det A$$`,
  'Dodanie wielokrotności wiersza do innego nie zmienia wyznacznika. Zamiana wierszy zmienia znak.' ],
 ['Wyznacznik 4×4', 'Znajdź wiersz lub kolumnę z największą liczbą zer.', 'Dorób zera, dodając wielokrotności wierszy.', 'Rozwiń względem tego wiersza. Pilnuj znaku (−1) do potęgi i + j.', 'Policz mniejsze wyznaczniki.'],
 [ r`$\det(2A)=2^n\det A$, a nie $2\det A$.`, 'Schemat Sarrusa działa tylko dla 3×3.', r`$\det(A+B)$ to na ogół nie $\det A+\det B$.` ],
 [
  { id: 'alg-wyz-01', typ: 'wyznacznik', poziom: 1, polecenie: 'Oblicz wyznacznik macierzy.', wzor: r`\begin{bmatrix}2&-1&3\\0&4&1\\5&2&-2\end{bmatrix}`, odp: '-85', odpTex: '-85', spr: { py: 'M[0].det()' }, wskazowka: 'Rozwiń względem drugiego wiersza albo pierwszej kolumny, bo mają zero.',
    kroki: [ r`Pierwszy wiersz: $2(4\cdot(-2)-1\cdot2)-(-1)(0\cdot(-2)-1\cdot5)+3(0\cdot2-4\cdot5)$.`, { t: r`$=-20-5-60=-85$.`, py: '2*(-10)+1*(-5)+3*(-20)==-85' } ] },
  { id: 'alg-wyz-02', typ: 'wyznacznik', poziom: 2, polecenie: r`Znajdź wyznacznik macierzy $X$, wiedząc, że zachodzi równość.`, wzor: r`\begin{bmatrix}1&2&0\\3&1&1\\0&2&1\end{bmatrix}X=\begin{bmatrix}2&1&1\\0&3&1\\1&0&2\end{bmatrix}`, odp: '-10/7', odpTex: r`-\frac{10}{7}`, spr: { py: 'M[1].det()/M[0].det()' }, wskazowka: r`Nie licz $X$. Użyj $\det(AX)=\det A\cdot\det X$.`,
    kroki: [ { t: r`$\det A=1(1-2)-2(3-0)=-7$.`, py: 'M[0].det()==-7' }, { t: r`$\det B=2\cdot6-1\cdot(-1)+1\cdot(-3)=10$.`, py: 'M[1].det()==10' }, r`$\det X=\frac{10}{-7}$.` ] },
  { id: 'alg-wyz-03', typ: 'wyznacznik', poziom: 2, polecenie: r`Macierz $A$ ma wymiar $3\times3$ i $\det A=-2$. Oblicz wyznacznik.`, wzor: r`\det\left(2A^TA\right)`, odp: '32', odpTex: '32', spr: { py: '(2*diag(-2,1,1).T*diag(-2,1,1)).det()' }, wskazowka: r`Dwójkę wyciągnij jako $2^3$.`,
    kroki: [ r`$\det(2A^TA)=2^3\cdot\det A^T\cdot\det A$.`, r`$8\cdot(-2)\cdot(-2)=32$.` ] },
  { id: 'alg-wyz-04', typ: 'wyznacznik', poziom: 3, polecenie: 'Oblicz wyznacznik macierzy.', wzor: r`\begin{bmatrix}1&0&2&0\\3&1&0&1\\0&2&0&1\\1&0&1&2\end{bmatrix}`, odp: '23', odpTex: '23', spr: { py: 'M[0].det()' }, wskazowka: 'Pierwszy wiersz ma dwa zera. Zostają tylko dwa wyznaczniki 3×3.',
    kroki: [ { t: r`Element 1 (miejsce 1,1), znak $+$: $\begin{vmatrix}1&0&1\\2&0&1\\0&1&2\end{vmatrix}=1$.`, py: 'M[0].minor(0,0)==1' }, { t: r`Element 2 (miejsce 1,3), znak $+$: $\begin{vmatrix}3&1&1\\0&2&1\\1&0&2\end{vmatrix}=11$.`, py: 'M[0].minor(0,2)==11' }, r`$1\cdot1+2\cdot11=23$.` ] }
 ]);

D('alg-uklady', 'Typy z egzaminów: układ 3×3 i układ z parametrem', [
  r`Układ kwadratowy: $\det A\ne0$ daje dokładnie jedno rozwiązanie.`,
  r`Twierdzenie Kroneckera-Capellego: rozwiązanie istnieje, gdy $r(A)=r(A|B)$. Gdy ten rząd równa się liczbie niewiadomych, jest jedno, a gdy jest mniejszy, nieskończenie wiele.`,
  r`Układ jednorodny ($B=0$) zawsze ma rozwiązanie zerowe. Niezerowe istnieją dokładnie wtedy, gdy $\det A=0$.` ],
 ['Układ z parametrem', r`Policz $\det A$ jako funkcję $p$.`, r`Rozwiąż $\det A=0$. Dla pozostałych $p$ jest jedno rozwiązanie.`, r`Każdą wartość z $\det A=0$ podstaw do układu i sprawdź osobno: sprzeczny czy nieskończenie wiele.`],
 [ r`$\det A=0$ nie oznacza od razu układu sprzecznego.`, 'Po rozwiązaniu wstaw liczby do wszystkich równań, także tych, których nie użyłeś na końcu.' ],
 [
  { id: 'alg-ukl-01', typ: 'uklad', poziom: 1, polecenie: r`Rozwiąż układ równań. Podaj $x;\ y;\ z$.`, wzor: r`\begin{cases}x+2y-z=-3\\2x-y+3z=14\\3x+y-2z=-1\end{cases}`, typOdp: 'wektor', odp: '2;-1;3', odpTex: r`x=2,\ y=-1,\ z=3`, spr: { py: 'uklad(E)' }, wskazowka: r`Wylicz $z$ z pierwszego równania i podstaw do pozostałych.`,
    kroki: [ r`$z=x+2y+3$.`, { t: r`Drugie: $5x+5y=5$. Trzecie: $x-3y=5$.`, py: 'expand(2*x-y+3*(x+2*y+3)-14)==5*x+5*y-5 and expand(3*x+y-2*(x+2*y+3)+1)==x-3*y-5' }, r`$x=1-y$, więc $1-4y=5$, $y=-1$, $x=2$, $z=3$.` ] },
  { id: 'alg-ukl-02', typ: 'uklad', poziom: 2, polecenie: r`Układ ma nieskończenie wiele rozwiązań. Podaj to, w którym $z=1$, jako $x;\ y;\ z$.`, wzor: r`\begin{cases}x+y-z=2\\2x-y+4z=1\\3x+3z=3\end{cases}`, typOdp: 'wektor', odp: '0;3;1', odpTex: r`(x,y,z)=(1-t,\ 1+2t,\ t),\ \text{dla } t=1:\ (0,3,1)`, spr: { py: 'uklad(E+[z-1])' }, wskazowka: r`Trzecie równanie to suma dwóch pierwszych. Przyjmij $z=t$.`,
    kroki: [ r`Trzecie równanie nic nie wnosi: $I+II=III$.`, r`$z=t$, $x=1-t$, $y=2-x+z=1+2t$.`, r`Dla $t=1$: $(0,3,1)$.` ] },
  { id: 'alg-ukl-03', typ: 'parametr', poziom: 2, polecenie: r`Wyznacz wszystkie wartości $p$, dla których układ ma rozwiązanie niezerowe.`, wzor: r`\begin{cases}x+y+pz=0\\x+py+z=0\\px+y+z=0\end{cases}`, typOdp: 'zbior', odp: '1;-2', odpTex: r`p=1\ \text{lub}\ p=-2`, spr: { py: 'solve(linear_eq_to_matrix(E,[x,y,z])[0].det(),p)' }, wskazowka: r`Układ jednorodny ma niezerowe rozwiązanie, gdy $\det A=0$.`,
    kroki: [ { t: r`$\det A=-p^3+3p-2$.`, py: 'expand(linear_eq_to_matrix(E,[x,y,z])[0].det()-(-p**3+3*p-2))==0' }, { t: r`$-p^3+3p-2=-(p-1)^2(p+2)$.`, py: 'expand(-(p-1)**2*(p+2)-(-p**3+3*p-2))==0' }, r`Dokładnie jedno rozwiązanie jest dla $p\ne1$ i $p\ne-2$.` ] },
  { id: 'alg-ukl-04', typ: 'parametr', poziom: 2, polecenie: r`Dla jakiej wartości $p$ układ jest sprzeczny?`, wzor: r`\begin{cases}2x+py=4\\px+8y=8\end{cases}`, odp: '-4', odpTex: r`p=-4`, spr: { py: '[q for q in solve(linear_eq_to_matrix(E,[x,y])[0].det(),p) if linsolve([e.subs(p,q) for e in E],[x,y])==S.EmptySet][0]' }, wskazowka: r`$\det A=0$ daje dwie wartości. Sprawdź obie.`,
    kroki: [ r`$\det A=16-p^2=0$, więc $p=\pm4$.`, r`$p=4$: $2x+4y=4$ i $4x+8y=8$, to samo równanie, nieskończenie wiele rozwiązań.`, r`$p=-4$: $2x-4y=4$ i $-4x+8y=8$, czyli $x-2y=2$ i $x-2y=-2$. Sprzeczność.` ] }
 ]);

D('alg-rzad', 'Typ z egzaminu 2025: rząd macierzy z parametrem', [
  'Rząd to największa liczba liniowo niezależnych wierszy. Tyle samo jest niezależnych kolumn.',
  r`Macierz $n\times n$ ma rząd mniejszy od $n$ dokładnie wtedy, gdy $\det A=0$.`,
  'Operacje na wierszach nie zmieniają rzędu. Po sprowadzeniu do postaci schodkowej rząd to liczba niezerowych wierszy.' ],
 ['Rząd z parametrem', 'Dla macierzy kwadratowej policz wyznacznik i przyrównaj go do zera.', 'Przed liczeniem odejmij wiersze tak, żeby dostać zera.', 'Dla macierzy prostokątnej sprowadź ją do postaci schodkowej.'],
 [ 'Nie dziel wiersza przez wyrażenie z parametrem, które może być zerem.', 'Rząd macierzy 3×4 to najwyżej 3.' ],
 [
  { id: 'alg-rzad-01', typ: 'parametr', poziom: 2, polecenie: r`Dla jakich wartości $p$ rząd macierzy jest mniejszy niż 3?`, wzor: r`\begin{bmatrix}1&2&3\\2&p&6\\p&4&6\end{bmatrix}`, typOdp: 'zbior', odp: '2;4', odpTex: r`p=2\ \text{lub}\ p=4`, spr: { py: 'solve(M[0].det(),p)' }, wskazowka: r`Rząd mniejszy niż 3 oznacza $\det=0$. Od drugiego wiersza odejmij dwa razy pierwszy.`,
    kroki: [ r`Drugi wiersz po odjęciu: $(0,\ p-4,\ 0)$.`, { t: r`$\det=(p-4)(6-3p)$.`, py: 'expand(M[0].det()-(p-4)*(6-3*p))==0' }, r`Zera: $p=4$ i $p=2$.` ] },
  { id: 'alg-rzad-02', typ: 'rzad', poziom: 1, polecenie: 'Podaj rząd macierzy.', wzor: r`\begin{bmatrix}1&2&-1&3\\2&4&1&0\\3&6&0&3\end{bmatrix}`, odp: '2', odpTex: '2', spr: { py: 'M[0].rank()' }, wskazowka: 'Porównaj trzeci wiersz z sumą dwóch pierwszych.', kroki: [ 'Trzeci wiersz to suma pierwszego i drugiego, więc odpada.', 'Dwa pierwsze nie są proporcjonalne, więc rząd to 2.' ] },
  { id: 'alg-rzad-03', typ: 'parametr', poziom: 3, polecenie: r`Dla jakich wartości $p$ rząd macierzy jest mniejszy niż 4?`, wzor: r`\begin{bmatrix}1&1&2&1\\2&2&4&p\\p&1&4&2\\0&1&1&1\end{bmatrix}`, typOdp: 'zbior', odp: '2;3', odpTex: r`p=2\ \text{lub}\ p=3`, spr: { py: 'solve(M[0].det(),p)' }, wskazowka: 'Od drugiego wiersza odejmij dwa razy pierwszy. Zostanie jeden niezerowy element.',
    kroki: [ r`Drugi wiersz: $(0,0,0,\ p-2)$. Rozwijasz względem niego.`, { t: r`Zostaje $\begin{vmatrix}1&1&2\\p&1&4\\0&1&1\end{vmatrix}=p-3$.`, py: 'expand(Matrix([[1,1,2],[p,1,4],[0,1,1]]).det())==p-3' }, r`Wyznacznik to $\pm(p-2)(p-3)$, więc $p=2$ lub $p=3$.` ] }
 ]);

D('alg-wlasne', 'Typy z egzaminów: wartości i wektory własne', [
  r`Wartości własne to pierwiastki równania $\det(A-\lambda I)=0$. Dla $2\times2$: $$\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$$`,
  r`Wektor własny to niezerowe $v$, dla którego $(A-\lambda I)v=0$. Każda jego niezerowa wielokrotność też jest wektorem własnym.`,
  'Kontrola: suma wartości własnych równa się śladowi, a iloczyn wyznacznikowi.' ],
 ['Wartości i wektory własne', r`Odejmij $\lambda$ na przekątnej i policz wyznacznik.`, 'Rozwiąż równanie, dla 3×3 szukaj czynnika przez rozwinięcie.', r`Dla każdej $\lambda$ rozwiąż układ $(A-\lambda I)v=0$.`, 'Sprawdź sumę i iloczyn.'],
 [ 'Wektor zerowy nigdy nie jest wektorem własnym.', r`Na egzaminie podaj całą rodzinę: $t\cdot[1,1]$, $t\ne0$.` ],
 [
  { id: 'alg-wla-01', typ: 'wlasne', poziom: 1, polecenie: 'Znajdź wartości własne macierzy. Na kartce wyznacz też wektory własne.', wzor: r`\begin{bmatrix}2&1\\4&-1\end{bmatrix}`, typOdp: 'zbior', odp: '3;-2', odpTex: r`\lambda_1=3,\ \lambda_2=-2`, spr: { py: 'list(M[0].eigenvals())' }, wskazowka: r`Ślad to 1, wyznacznik to $-6$.`,
    kroki: [ r`$\lambda^2-\lambda-6=0$, więc $\lambda=3$ lub $\lambda=-2$.`, { t: r`$\lambda=3$: $-x+y=0$, wektory $t[1,1]$, $t\ne0$.`, py: 'M[0]*Matrix([1,1])==3*Matrix([1,1])' }, { t: r`$\lambda=-2$: $4x+y=0$, wektory $t[1,-4]$, $t\ne0$.`, py: 'M[0]*Matrix([1,-4])==-2*Matrix([1,-4])' } ] },
  { id: 'alg-wla-02', typ: 'wlasne', poziom: 2, polecenie: r`Podaj wektor własny macierzy dla $\lambda=2$, którego pierwsza współrzędna równa się 1.`, wzor: r`\begin{bmatrix}4&1\\2&3\end{bmatrix}`, typOdp: 'wektor', odp: '1;-2', odpTex: r`[1,-2]`, spr: { py: '(lambda v: list(v/v[0]))((M[0]-2*eye(2)).nullspace()[0])' }, wskazowka: r`Rozwiąż $(A-2I)v=0$.`,
    kroki: [ r`$A-2I=\begin{bmatrix}2&1\\2&1\end{bmatrix}$, czyli $2x+y=0$.`, r`Dla $x=1$: $y=-2$.` ] },
  { id: 'alg-wla-03', typ: 'wlasne', poziom: 2, polecenie: 'Znajdź wartości własne macierzy.', wzor: r`\begin{bmatrix}1&2&0\\2&1&0\\0&1&4\end{bmatrix}`, typOdp: 'zbior', odp: '3;-1;4', odpTex: r`3,\ -1,\ 4`, spr: { py: 'list(M[0].eigenvals())' }, wskazowka: 'Rozwiń względem trzeciej kolumny. Ma dwa zera.',
    kroki: [ { t: r`$\det(A-\lambda I)=(4-\lambda)\big((1-\lambda)^2-4\big)$.`, py: 'expand((M[0]-n*eye(3)).det()-(4-n)*((1-n)**2-4))==0' }, r`$(1-\lambda)^2=4$ daje $\lambda=-1$ lub $\lambda=3$.`, 'Kontrola: suma 3 − 1 + 4 = 6 to ślad.' ] }
 ]);

D('alg-diag', 'Typ z egzaminu 2025: ślad wysokiej potęgi macierzy', [
  r`Gdy $A$ ma $n$ niezależnych wektorów własnych, to $A=PDP^{-1}$: w kolumnach $P$ stoją wektory własne, na przekątnej $D$ wartości własne.`,
  r`Potęga: $A^n=PD^nP^{-1}$, a wartości własne $A^n$ to $\lambda^n$. Stąd $$\operatorname{tr}A^n=\lambda_1^n+\dots+\lambda_k^n$$` ],
 ['Ślad wysokiej potęgi', 'Wyznacz wartości własne A z krotnościami.', 'Podnieś każdą do potęgi.', 'Dodaj. Samej potęgi macierzy nie licz.'],
 [ r`$\operatorname{tr}(A^n)\ne(\operatorname{tr}A)^n$.`, 'Kolejność wektorów w P musi odpowiadać kolejności wartości w D.', 'Różne wartości własne gwarantują diagonalizację. Powtórzona wartość wymaga sprawdzenia liczby wektorów.' ],
 [
  { id: 'alg-diag-01', typ: 'slad', poziom: 2, polecenie: 'Wyznacz ślad macierzy.', wzor: r`\begin{bmatrix}2&1\\1&2\end{bmatrix}^{6}`, odp: '730', odpTex: r`3^6+1=730`, spr: { py: '(M[0]**6).trace()' }, wskazowka: 'Wartości własne to 3 i 1.', kroki: [ r`$\lambda^2-4\lambda+3=0$, więc $\lambda=3$ i $\lambda=1$.`, r`$3^6+1^6=729+1=730$.` ] },
  { id: 'alg-diag-02', typ: 'slad', poziom: 3, polecenie: 'Wyznacz ślad macierzy. Możesz zostawić potęgi.', wzor: r`\begin{bmatrix}3&0&0\\0&1&3\\0&3&1\end{bmatrix}^{10}`, odp: '3^10+4^10+2^10', odpTex: r`3^{10}+4^{10}+2^{10}`, spr: { py: '(M[0]**10).trace()' }, wskazowka: r`Macierz jest blokowa: osobno 3, osobno $\begin{bmatrix}1&3\\3&1\end{bmatrix}$.`, kroki: [ r`Blok $2\times2$: $(1-\lambda)^2=9$, więc $\lambda=4$ i $\lambda=-2$.`, r`$(-2)^{10}=2^{10}$, więc ślad to $3^{10}+4^{10}+2^{10}$.` ] },
  { id: 'alg-diag-03', typ: 'potega-macierzy', poziom: 3, polecenie: r`Oblicz $A^3$ przez diagonalizację. Podaj elementy wierszami.`, wzor: r`A=\begin{bmatrix}4&1\\2&3\end{bmatrix}`, typOdp: 'wektor', odp: '86;39;78;47', odpTex: r`\begin{bmatrix}86&39\\78&47\end{bmatrix}`, spr: { py: 'list(M[0]**3)' }, wskazowka: r`Wartości własne: 5 z wektorem $[1,1]$ i 2 z wektorem $[1,-2]$.`,
    kroki: [ { t: r`$P=\begin{bmatrix}1&1\\1&-2\end{bmatrix}$, $D=\begin{bmatrix}5&0\\0&2\end{bmatrix}$, $P^{-1}=\frac13\begin{bmatrix}2&1\\1&-1\end{bmatrix}$.`, py: 'Matrix([[1,1],[1,-2]])*diag(5,2)*Matrix([[2,1],[1,-1]])/3==M[0]' }, { t: r`$A^3=P\begin{bmatrix}125&0\\0&8\end{bmatrix}P^{-1}=\frac13\begin{bmatrix}258&117\\234&141\end{bmatrix}$.`, py: 'M[0]**3*3==Matrix([[258,117],[234,141]])' } ] },
  { id: 'alg-diag-04', typ: 'diagonalizacja', poziom: 2, polecenie: 'Której macierzy nie da się zdiagonalizować?', opcje: [r`$\begin{bmatrix}2&1\\0&2\end{bmatrix}$`, r`$\begin{bmatrix}1&2\\2&1\end{bmatrix}$`, r`$\begin{bmatrix}3&0\\0&3\end{bmatrix}$`, r`$\begin{bmatrix}0&1\\4&0\end{bmatrix}$`], dobre: [0], spr: { py: '[k for k,m in enumerate(M) if not m.is_diagonalizable()]' },
    wyjasnienie: r`Pierwsza macierz ma podwójną wartość własną 2, ale tylko jeden niezależny wektor własny $[1,0]$. Druga i czwarta mają różne wartości własne, a trzecia już jest diagonalna.` }
 ]);

D('alg-wektory', 'Typy z egzaminów: iloczyn wektorowy, objętość czworościanu', [
  r`Iloczyn skalarny: $u\cdot v=u_1v_1+u_2v_2+u_3v_3=|u||v|\cos\varphi$.`,
  r`Iloczyn wektorowy: $$u\times v=\begin{vmatrix}i&j&k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}$$ Jest prostopadły do obu wektorów. $|u\times v|$ to pole równoległoboku.`,
  r`Objętość czworościanu: $$V=\frac16\left|\det\begin{bmatrix}\overrightarrow{AB}\\\overrightarrow{AC}\\\overrightarrow{AD}\end{bmatrix}\right|$$` ],
 ['Objętość czworościanu', 'Policz trzy wektory z jednego wierzchołka.', 'Wpisz je w wiersze i policz wyznacznik.', 'Weź wartość bezwzględną i podziel przez 6.'],
 [ r`Środkowa współrzędna iloczynu wektorowego ma minus z rozwinięcia. Sprawdź: $u\cdot(u\times v)=0$.`, 'Pole trójkąta to połowa długości iloczynu wektorowego.', 'Dzielisz przez 6, a nie przez 3 ani przez 2.' ],
 [
  { id: 'alg-wek-01', typ: 'wektorowy', poziom: 1, polecenie: 'Wyznacz iloczyn wektorowy wektorów (pierwszy razy drugi).', wzor: r`[1,-2,3],\ [2,0,-1]`, typOdp: 'wektor', odp: '2;7;4', odpTex: r`[2,7,4]`, spr: { py: 'list(P[0].cross(P[1]))' }, wskazowka: 'Każda współrzędna to wyznacznik 2×2 po skreśleniu kolumny. Środkowa ze zmienionym znakiem.',
    kroki: [ r`$i$: $(-2)(-1)-3\cdot0=2$.`, r`$j$: $-\big(1\cdot(-1)-3\cdot2\big)=7$.`, r`$k$: $1\cdot0-(-2)\cdot2=4$.`, { t: r`Kontrola: $[1,-2,3]\cdot[2,7,4]=2-14+12=0$.`, py: 'P[0].dot(Matrix([2,7,4]))==0' } ] },
  { id: 'alg-wek-02', typ: 'wektorowy', poziom: 2, polecenie: 'Oblicz pole trójkąta o wierzchołkach A, B, C.', wzor: r`A=(1,0,2),\ B=(3,1,2),\ C=(1,2,3)`, odp: 'sqrt(21)/2', odpTex: r`\frac{\sqrt{21}}{2}`, spr: { py: '(P[1]-P[0]).cross(P[2]-P[0]).norm()/2' }, wskazowka: r`$P=\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$.`,
    kroki: [ r`$\overrightarrow{AB}=[2,1,0]$, $\overrightarrow{AC}=[0,2,1]$.`, { t: r`$\overrightarrow{AB}\times\overrightarrow{AC}=[1,-2,4]$.`, py: '(P[1]-P[0]).cross(P[2]-P[0])==Matrix([1,-2,4])' }, r`Długość: $\sqrt{1+4+16}=\sqrt{21}$, pole to połowa.` ] },
  { id: 'alg-wek-03', typ: 'czworoscian', poziom: 2, polecenie: 'Oblicz objętość czworościanu o wierzchołkach A, B, C, D.', wzor: r`\begin{gathered}A=(1,0,1),\ B=(2,2,1)\\C=(0,1,3),\ D=(3,1,2)\end{gathered}`, odp: '3/2', odpTex: r`\frac32`, spr: { py: 'abs(Matrix.hstack(P[1]-P[0],P[2]-P[0],P[3]-P[0]).det())/6' }, wskazowka: 'Trzy wektory z punktu A, wyznacznik, dzielenie przez 6.',
    kroki: [ r`$\overrightarrow{AB}=[1,2,0]$, $\overrightarrow{AC}=[-1,1,2]$, $\overrightarrow{AD}=[2,1,1]$.`, { t: r`Wyznacznik: $1(1-2)-2(-1-4)+0=9$.`, py: 'Matrix([[1,2,0],[-1,1,2],[2,1,1]]).det()==9' }, r`$V=\frac96=\frac32$.` ] },
  { id: 'alg-wek-04', typ: 'czworoscian', poziom: 1, polecenie: 'Oblicz objętość czworościanu o wierzchołkach A, B, C, D.', wzor: r`\begin{gathered}A=(0,0,0),\ B=(2,1,1)\\C=(1,3,0),\ D=(1,1,4)\end{gathered}`, odp: '3', odpTex: '3', spr: { py: 'abs(Matrix.hstack(P[1]-P[0],P[2]-P[0],P[3]-P[0]).det())/6' }, wskazowka: 'A to początek układu, więc wektory to same punkty.',
    kroki: [ { t: r`Wyznacznik: $2(12-0)-1(4-0)+1(1-3)=18$.`, py: '2*12-4-2==18' }, r`$V=\frac{18}{6}=3$.` ] },
  { id: 'alg-wek-05', typ: 'skalarny', poziom: 1, polecenie: 'Oblicz kąt między wektorami (w radianach).', wzor: r`[1,1,0],\ [0,1,1]`, odp: 'pi/3', odpTex: r`\frac\pi3`, spr: { py: 'acos(P[0].dot(P[1])/P[0].norm()/P[1].norm())' }, wskazowka: r`$\cos\varphi=\frac{u\cdot v}{|u||v|}$.`, kroki: [ r`$u\cdot v=1$, $|u|=|v|=\sqrt2$.`, r`$\cos\varphi=\frac12$, więc $\varphi=\frac\pi3$.` ] }
 ]);

D('alg-sferyczne', 'Konwencja z wykładu 13: θ mierzysz od płaszczyzny OXY, kolejność (R, θ, φ)', [
  r`Sferyczne $(R,\theta,\varphi)$: $$(x,y,z)=(R\cos\theta\cos\varphi,\ R\cos\theta\sin\varphi,\ R\sin\theta)$$ $\varphi\in[0,2\pi)$, $\theta\in[-\frac\pi2,\frac\pi2]$.`,
  r`W drugą stronę: $R=\sqrt{x^2+y^2+z^2}$, $\sin\theta=\frac zR$, a $\varphi$ odczytujesz z $\cos\varphi=\frac xr$, $\sin\varphi=\frac yr$, gdzie $r=\sqrt{x^2+y^2}$.`,
  r`Cylindryczne $(r,\varphi,z)$: $(x,y,z)=(r\cos\varphi,\ r\sin\varphi,\ z)$.` ],
 ['Z kartezjańskich na sferyczne', r`Policz $r$ i $R$.`, r`$\theta$ z $\sin\theta=\frac zR$. Ujemne $z$ daje ujemne $\theta$.`, r`$\varphi$ z ćwiartki, w której leży $(x,y)$. Wynik podaj w $[0,2\pi)$.`],
 [ r`W innych książkach $\theta$ mierzy się od osi OZ. Na tym egzaminie obowiązuje konwencja z wykładu.`, r`$\varphi=-\frac\pi4$ nie mieści się w $[0,2\pi)$. Zapisz $\frac{7\pi}{4}$.` ],
 [
  { id: 'alg-sfe-01', typ: 'sferyczne', poziom: 2, polecenie: r`Znajdź współrzędne sferyczne punktu. Podaj $R;\ \theta;\ \varphi$.`, wzor: r`A=(-1,\sqrt{3},2)`, typOdp: 'wektor', odp: '2sqrt(2);pi/4;2pi/3', odpTex: r`R=2\sqrt2,\ \theta=\frac\pi4,\ \varphi=\frac{2\pi}{3}`, spr: { py: 'sfer(P[0])' }, wskazowka: r`$(x,y)$ leży w II ćwiartce.`,
    kroki: [ r`$r=\sqrt{1+3}=2$, $R=\sqrt{4+4}=2\sqrt2$.`, r`$\sin\theta=\frac{2}{2\sqrt2}=\frac{\sqrt2}2$, więc $\theta=\frac\pi4$.`, r`$\cos\varphi=-\frac12$, $\sin\varphi=\frac{\sqrt3}2$, więc $\varphi=\frac{2\pi}3$.` ] },
  { id: 'alg-sfe-02', typ: 'sferyczne', poziom: 2, polecenie: r`Znajdź współrzędne sferyczne punktu. Podaj $R;\ \theta;\ \varphi$.`, wzor: r`A=(0,-2,-2\sqrt{3})`, typOdp: 'wektor', odp: '4;-pi/3;3pi/2', odpTex: r`R=4,\ \theta=-\frac\pi3,\ \varphi=\frac{3\pi}{2}`, spr: { py: 'sfer(P[0])' }, wskazowka: r`$z$ jest ujemne, więc $\theta$ też.`,
    kroki: [ r`$r=2$, $R=\sqrt{4+12}=4$.`, r`$\sin\theta=-\frac{\sqrt3}2$, więc $\theta=-\frac\pi3$.`, r`$(0,-2)$ leży na ujemnej półosi OY, więc $\varphi=\frac{3\pi}2$.` ] },
  { id: 'alg-sfe-03', typ: 'cylindryczne', poziom: 1, polecenie: r`Znajdź współrzędne cylindryczne punktu. Podaj $r;\ \varphi;\ z$.`, wzor: r`A=(-2,2,5)`, typOdp: 'wektor', odp: '2sqrt(2);3pi/4;5', odpTex: r`r=2\sqrt2,\ \varphi=\frac{3\pi}4,\ z=5`, spr: { py: '[sqrt(P[0][0]**2+P[0][1]**2), atan2(P[0][1],P[0][0]), P[0][2]]' }, wskazowka: r`$z$ przepisujesz bez zmian.`, kroki: [ r`$r=\sqrt{4+4}=2\sqrt2$.`, r`II ćwiartka i $|x|=|y|$, więc $\varphi=\frac{3\pi}4$.` ] },
  { id: 'alg-sfe-04', typ: 'sferyczne', poziom: 2, polecenie: r`Punkt ma współrzędne sferyczne $R=4$, $\theta=\frac\pi6$, $\varphi=\frac{5\pi}6$. Podaj współrzędne kartezjańskie $x;\ y;\ z$.`, typOdp: 'wektor', odp: '-3;sqrt(3);2', odpTex: r`(-3,\sqrt3,2)`, spr: { py: '[4*cos(pi/6)*cos(5*pi/6), 4*cos(pi/6)*sin(5*pi/6), 4*sin(pi/6)]' }, wskazowka: r`Najpierw $R\cos\theta$, to odległość od osi OZ.`, kroki: [ r`$R\cos\theta=4\cdot\frac{\sqrt3}2=2\sqrt3$, $z=4\cdot\frac12=2$.`, r`$x=2\sqrt3\cdot\left(-\frac{\sqrt3}2\right)=-3$, $y=2\sqrt3\cdot\frac12=\sqrt3$.` ] }
 ]);

D('alg-r3', 'Typy z egzaminów: kąt między płaszczyznami, odległość punktu od prostej, proste skośne', [
  r`Płaszczyzna $Ax+By+Cz+D=0$ ma wektor normalny $n=[A,B,C]$. Kąt między płaszczyznami: $$\cos\varphi=\frac{|n_1\cdot n_2|}{|n_1||n_2|}$$`,
  r`Prosta $\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}$ przechodzi przez $P_0$ i ma kierunek $v=[a,b,c]$.`,
  r`Odległość punktu $P$ od prostej: $d=\dfrac{|\overrightarrow{P_0P}\times v|}{|v|}$. Odległość prostych skośnych: $$d=\frac{|\overrightarrow{P_1P_2}\cdot(v_1\times v_2)|}{|v_1\times v_2|}$$` ],
 ['Odległości w przestrzeni', 'Odczytaj punkt i kierunek każdej prostej.', 'Policz wektor między punktami.', 'Policz iloczyn wektorowy i podstaw do wzoru.'],
 [ r`W zapisie $\frac{x+3}{2}$ punkt ma $x_0=-3$, a nie $3$.`, r`Kąt między płaszczyznami jest ostry, stąd wartość bezwzględna.`, r`Wzór na proste skośne nie działa dla równoległych, bo $v_1\times v_2=0$.` ],
 [
  { id: 'alg-r3-01', typ: 'kat', poziom: 1, polecenie: 'Oblicz kąt między płaszczyznami (w radianach).', wzor: r`2x+y+z-3=0\quad\text{i}\quad x+2y-z+1=0`, odp: 'pi/3', odpTex: r`\frac\pi3`, spr: { py: 'acos(abs(PL[0].dot(PL[1]))/PL[0].norm()/PL[1].norm())' }, wskazowka: r`$n_1=[2,1,1]$, $n_2=[1,2,-1]$.`, kroki: [ r`$n_1\cdot n_2=2+2-1=3$, $|n_1|=|n_2|=\sqrt6$.`, r`$\cos\varphi=\frac36=\frac12$.` ] },
  { id: 'alg-r3-02', typ: 'kat', poziom: 1, polecenie: 'Oblicz kąt między płaszczyznami (w radianach).', wzor: r`x-y+4=0\quad\text{i}\quad 2x-y+2z-1=0`, odp: 'pi/4', odpTex: r`\frac\pi4`, spr: { py: 'acos(abs(PL[0].dot(PL[1]))/PL[0].norm()/PL[1].norm())' }, wskazowka: r`W pierwszej nie ma $z$, więc $n_1=[1,-1,0]$.`, kroki: [ r`$n_1\cdot n_2=2+1+0=3$, $|n_1|=\sqrt2$, $|n_2|=3$.`, r`$\cos\varphi=\frac{3}{3\sqrt2}=\frac{\sqrt2}2$.` ] },
  { id: 'alg-r3-03', typ: 'punkt-prosta', poziom: 2, polecenie: r`Wyznacz odległość punktu $(2,1,3)$ od prostej.`, wzor: r`\frac{x-1}{2}=\frac{y}{1}=\frac{z-1}{2}`, odp: 'sqrt(5)/3', odpTex: r`\frac{\sqrt5}{3}`, spr: { py: '(P[0]-L[0][0]).cross(L[0][1]).norm()/L[0][1].norm()' }, wskazowka: r`$P_0=(1,0,1)$, $v=[2,1,2]$.`, kroki: [ r`$\overrightarrow{P_0P}=[1,1,2]$.`, { t: r`$[1,1,2]\times[2,1,2]=[0,2,-1]$, długość $\sqrt5$.`, py: 'Matrix([1,1,2]).cross(Matrix([2,1,2]))==Matrix([0,2,-1])' }, r`$|v|=3$, więc $d=\frac{\sqrt5}3$.` ] },
  { id: 'alg-r3-04', typ: 'punkt-prosta', poziom: 2, polecenie: r`Wyznacz odległość punktu $(1,3,0)$ od prostej.`, wzor: r`\frac{x+1}{1}=\frac{y-1}{2}=\frac{z-2}{-2}`, odp: '2sqrt(2)/3', odpTex: r`\frac{2\sqrt2}{3}`, spr: { py: '(P[0]-L[0][0]).cross(L[0][1]).norm()/L[0][1].norm()' }, wskazowka: r`$P_0=(-1,1,2)$.`, kroki: [ r`$\overrightarrow{P_0P}=[2,2,-2]$, $v=[1,2,-2]$.`, { t: r`Iloczyn wektorowy: $[0,2,2]$, długość $2\sqrt2$.`, py: 'Matrix([2,2,-2]).cross(Matrix([1,2,-2]))==Matrix([0,2,2])' }, r`$|v|=3$, więc $d=\frac{2\sqrt2}3$.` ] },
  { id: 'alg-r3-05', typ: 'skosne', poziom: 3, polecenie: 'Wyznacz odległość prostych skośnych.', wzor: r`\begin{gathered}\frac{x-1}{1}=\frac{y}{2}=\frac{z+1}{1}\\\frac{x}{2}=\frac{y-1}{1}=\frac{z-2}{-1}\end{gathered}`, odp: '1/sqrt(3)', odpTex: r`\frac{1}{\sqrt3}=\frac{\sqrt3}{3}`, spr: { py: 'skosne(L)' }, wskazowka: r`$P_1=(1,0,-1)$, $P_2=(0,1,2)$.`,
    kroki: [ { t: r`$v_1\times v_2=[1,2,1]\times[2,1,-1]=[-3,3,-3]$, długość $3\sqrt3$.`, py: 'L[0][1].cross(L[1][1])==Matrix([-3,3,-3])' }, { t: r`$\overrightarrow{P_1P_2}=[-1,1,3]$, iloczyn skalarny: $3+3-9=-3$.`, py: '(L[1][0]-L[0][0]).dot(Matrix([-3,3,-3]))==-3' }, r`$d=\frac{3}{3\sqrt3}=\frac1{\sqrt3}$.` ] },
  { id: 'alg-r3-06', typ: 'skosne', poziom: 3, polecenie: 'Wyznacz odległość prostych skośnych.', wzor: r`\begin{gathered}\frac{x-2}{2}=\frac{y+1}{1}=\frac{z}{2}\\\frac{x}{1}=\frac{y-1}{2}=\frac{z+2}{2}\end{gathered}`, odp: '6/sqrt(17)', odpTex: r`\frac{6}{\sqrt{17}}`, spr: { py: 'skosne(L)' }, wskazowka: r`$P_1=(2,-1,0)$, $P_2=(0,1,-2)$.`,
    kroki: [ { t: r`$v_1\times v_2=[-2,-2,3]$, długość $\sqrt{17}$.`, py: 'L[0][1].cross(L[1][1])==Matrix([-2,-2,3])' }, { t: r`$\overrightarrow{P_1P_2}=[-2,2,-2]$, iloczyn skalarny: $4-4-6=-6$.`, py: '(L[1][0]-L[0][0]).dot(Matrix([-2,-2,3]))==-6' }, r`$d=\frac6{\sqrt{17}}$.` ] },
  { id: 'alg-r3-07', typ: 'plaszczyzna', poziom: 2, polecenie: r`Płaszczyzna przechodzi przez punkty $(1,1,0)$, $(2,0,1)$, $(0,1,2)$. Zapisz ją jako $2x+By+Cz+D=0$ i podaj $B;\ C;\ D$.`, typOdp: 'wektor', odp: '3;1;-5', odpTex: r`2x+3y+z-5=0`, spr: { py: '(lambda q: [q[1]*2/q[0], q[2]*2/q[0], -q.dot(P[0])*2/q[0]])((P[1]-P[0]).cross(P[2]-P[0]))' }, wskazowka: 'Wektor normalny to iloczyn wektorowy dwóch wektorów leżących w płaszczyźnie.',
    kroki: [ r`$[1,-1,1]\times[-1,0,2]=[-2,-3,-1]$, czyli $n=[2,3,1]$.`, r`Punkt $(1,1,0)$: $2+3+0+D=0$, więc $D=-5$.` ] }
 ]);
})();
