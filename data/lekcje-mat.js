// Lekcje od zera i fiszki: analiza i algebra. Opis pól: CONTRIBUTING.md
(() => { const r = String.raw;
BAZA.lekcje = Object.assign(BAZA.lekcje || {}, {
'an-funkcje': {
  cz: [
    ['Funkcja to maszynka', r`Wrzucasz $x$, wychodzi $f(x)$. Gdy $f(x)=x^2+1$, to $f(3)=10$. Zamiast liczby możesz wrzucić całe wyrażenie: $f(2t)=(2t)^2+1=4t^2+1$. Zawsze bierz je w nawias, bo tu najłatwiej o błąd.`],
    ['Złożenie: maszynka w maszynce', r`$f(g(x))$ znaczy: najpierw działa $g$, a jej wynik wpada do $f$. Kolejność ma znaczenie. Dla $f(x)=x^2$ i $g(x)=x+1$ masz $f(g(x))=(x+1)^2$, ale $g(f(x))=x^2+1$.`],
    ['Funkcja odwrotna: cofnij', r`Funkcja odwrotna odkręca działanie. Jeśli $f$ mnoży przez 2 i dodaje 3, to odwrotna odejmuje 3 i dzieli przez 2. W rachunkach: zapisz $y=f(x)$, wyznacz $x$, na końcu zamień litery.`],
    ['Dziedzina: co wolno wrzucić', r`Szukaj czterech zakazów: zera w mianowniku, liczby ujemnej pod pierwiastkiem parzystym, liczby niedodatniej w logarytmie i argumentu spoza $[-1,1]$ w $\arcsin$ lub $\arccos$. Każdy daje warunek, a dziedzina to ich część wspólna.`]],
  prz: { tr: r`Wyznacz dziedzinę $f(x)=\frac{\ln(x-1)}{\sqrt{5-x}}$.`, kroki: [r`Logarytm: $x-1>0$, więc $x>1$.`, r`Pierwiastek w mianowniku: $5-x>0$, bo zero też odpada. Stąd $x<5$.`, r`Część wspólna: $x\in(1,5)$.`], spr: ['solveset(x-1>0,x,S.Reals).intersect(solveset(5-x>0,x,S.Reals)) == Interval.open(1,5)'] },
  py: [r`$f(x)=x^2$, $g(x)=x-3$. Ile to $f(g(x))$?`, [r`$(x-3)^2$`, r`$x^2-3$`, r`$x^2(x-3)$`], r`Najpierw działa $g$, więc do kwadratu trafia całe $x-3$.`],
  f: [[r`Jak liczysz $f(g(x))$?`, r`W miejsce każdego $x$ w $f$ wstawiasz całe $g(x)$, w nawiasie.`], ['Jak znaleźć funkcję odwrotną?', r`Z równania $y=f(x)$ wyznacz $x$, a potem zamień litery.`], ['Warunek na argument logarytmu', r`Argument $>0$`], ['Warunek na wyrażenie pod pierwiastkiem kwadratowym', r`$\ge0$, a w mianowniku $>0$`], [r`Jaki argument może mieć $\arcsin$?`, r`Z przedziału $[-1,1]$`]] },
'an-ciagi': {
  cz: [
    ['Granica: dokąd to zmierza', r`Granica ciągu mówi, do jakiej liczby zbliżają się wyrazy, gdy $n$ jest ogromne. $\frac1n\to0$, bo dzielisz 1 na coraz więcej części. Nie musisz tej liczby nigdy osiągnąć.`],
    ['Kto rośnie najszybciej', r`Przy $\infty$ liczy się tylko najszybszy składnik. Kolejność od najwolniejszego: $\ln n$, $n^k$, $a^n$ (dla $a>1$), $n!$. W ułamku podziel licznik i mianownik przez najszybszy składnik. Reszta spadnie do zera.`],
    [r`Skąd się bierze $e$`, r`$1+\frac1n$ zbliża się do 1, ale podnosisz to do coraz większej potęgi. Te dwa efekty walczą i wychodzi $e\approx2{,}718$. Ogólnie $$\lim_{n\to\infty}\left(1+\frac an\right)^n=e^a$$ Gdy widzisz podstawę dążącą do 1 i wykładnik dążący do $\infty$, zawsze myśl o $e$.`],
    ['Różnica pierwiastków', r`$\infty-\infty$ to nie zero, tylko „jeszcze nie wiadomo”. Mnożysz i dzielisz przez sumę pierwiastków. Ze wzoru $(a-b)(a+b)=a^2-b^2$ pierwiastki w liczniku znikają.`]],
  prz: { tr: r`Oblicz $\lim_{n\to\infty}\left(\frac{n+3}{n+1}\right)^{2n}$.`, kroki: [r`Wydziel jedynkę: $\frac{n+3}{n+1}=1+\frac{2}{n+1}$.`, r`Wykładnik razy ten ułamek: $2n\cdot\frac{2}{n+1}=\frac{4n}{n+1}\to4$.`, r`Granica to $e^4$.`], spr: ['limit(((x+3)/(x+1))**(2*x),x,oo)-exp(4)', '(x+3)/(x+1)-1-2/(x+1)'] },
  py: [r`Ile to $\lim_{n\to\infty}\frac{3n^2+n}{n^2-5}$?`, ['3', r`$\infty$`, '0'], r`Dzielisz przez $n^2$. Zostaje $\frac{3+0}{1-0}=3$.`],
  f: [[r`$\lim_{n\to\infty}\left(1+\frac an\right)^n$`, r`$e^a$`], ['Co robisz z ułamkiem z wielomianów w nieskończoności?', 'Dzielisz licznik i mianownik przez najszybciej rosnący składnik.'], [r`Co robisz z $\sqrt{A}-\sqrt{B}$ typu $\infty-\infty$?`, 'Mnożysz i dzielisz przez sumę pierwiastków.'], ['Co rośnie szybciej: potęga $n^{100}$ czy $2^n$?', r`$2^n$`], [r`Podstawa $\to1$, wykładnik $\to\infty$. Jaki to typ?`, r`Typ $1^\infty$: wydziel jedynkę i użyj $e$.`]] },
'an-szeregi': {
  cz: [
    ['Szereg to suma bez końca', r`Dodajesz nieskończenie wiele liczb. Czasem wychodzi zwykła liczba: $\frac12+\frac14+\frac18+\dots=1$. Wtedy szereg jest zbieżny. Gdy suma ucieka do nieskończoności albo skacze, jest rozbieżny.`],
    ['Najpierw tani test', r`Jeśli wyrazy nie dążą do zera, suma nie może się ustalić: szereg jest rozbieżny i koniec zadania. Uwaga: $a_n\to0$ nie wystarcza. $\sum\frac1n$ ma wyrazy dążące do zera, a i tak jest rozbieżny.`],
    ['Które kryterium wybrać', r`Silnia albo $a^n$ razy wielomian: d’Alembert, czyli granica $\left|\frac{a_{n+1}}{a_n}\right|$. Całość do potęgi $n$: Cauchy, czyli granica $\sqrt[n]{|a_n|}$. Same potęgi $n$: porównaj z $\sum\frac1{n^p}$, zbieżnym dla $p>1$.`],
    ['Jak czytać wynik', r`Granica mniejsza od 1: zbieżny. Większa od 1: rozbieżny. Równa 1: kryterium nic nie mówi i trzeba innego.`]],
  prz: { tr: r`Zbadaj zbieżność $\sum\frac{n^2}{3^n}$.`, kroki: [r`Jest $3^n$, więc d’Alembert: $\frac{a_{n+1}}{a_n}=\frac{(n+1)^2}{3^{n+1}}\cdot\frac{3^n}{n^2}$.`, r`Upraszczasz: $\frac13\left(\frac{n+1}{n}\right)^2$.`, r`Granica to $\frac13<1$, więc szereg jest zbieżny.`], spr: ['limit(((x+1)**2/3**(x+1))/(x**2/3**x),x,oo)-Rational(1,3)'] },
  py: [r`Co wiesz o $\sum a_n$, gdy $a_n\to\frac12$?`, ['Jest rozbieżny', 'Jest zbieżny', 'Nic nie wiadomo'], 'Wyrazy nie dążą do zera, więc warunek konieczny nie jest spełniony.'],
  f: [['Warunek konieczny zbieżności szeregu', r`$a_n\to0$. Bez tego szereg jest rozbieżny.`], ['Suma szeregu geometrycznego', r`$\frac{a}{1-q}$ dla $|q|<1$`], [r`Kiedy $\sum\frac1{n^p}$ jest zbieżny?`, r`Dokładnie dla $p>1$`], ['Kryterium d’Alemberta', r`$g=\lim\left|\frac{a_{n+1}}{a_n}\right|$. $g<1$: zbieżny, $g>1$: rozbieżny, $g=1$: nie wiadomo.`], ['Kryterium Cauchy’ego', r`$g=\lim\sqrt[n]{|a_n|}$, czytasz tak samo jak d’Alemberta.`], [r`Czy $\sum\frac1n$ jest zbieżny?`, 'Nie, choć wyrazy dążą do zera.']] },
'an-granice': {
  cz: [
    ['Granica funkcji', r`Pytasz, do czego zbliża się $f(x)$, gdy $x$ podchodzi do punktu. Nieważne, co dzieje się w samym punkcie. Podchodzisz z lewej i z prawej: granica istnieje, gdy oba wyniki są równe.`],
    ['Ciągłość: rysujesz bez odrywania ręki', r`Funkcja jest ciągła w $x_0$, gdy granica z lewej, granica z prawej i wartość $f(x_0)$ są tą samą liczbą. W zadaniu z parametrem przyrównujesz te trzy rzeczy i wyliczasz parametr.`],
    ['Asymptota: linia, do której wykres się tuli', r`Pionowa stoi tam, gdzie funkcja ucieka do $\pm\infty$, zwykle przy zerze mianownika. Pozioma i ukośna opisują wykres daleko od zera. Pozioma to ukośna z $a=0$.`],
    ['Uwaga na skracanie', r`Zero mianownika nie zawsze daje asymptotę. W $\frac{x^2-1}{x-1}$ czynnik się skraca i w $x=1$ jest tylko dziura. Dlatego zawsze policz granicę.`]],
  prz: { tr: r`Znajdź asymptoty $f(x)=\frac{x^2+1}{x-2}$.`, kroki: [r`Zero mianownika: $x=2$. Licznik daje tam 5, więc granica jest nieskończona. Pionowa: $x=2$.`, r`$a=\lim\frac{f(x)}{x}=\lim\frac{x^2+1}{x^2-2x}=1$.`, r`$b=\lim(f(x)-x)=\lim\frac{2x+1}{x-2}=2$.`, r`Ukośna: $y=x+2$.`], spr: ['limit((x**2+1)/(x-2)/x,x,oo)-1', 'limit((x**2+1)/(x-2)-x,x,oo)-2', 'limit((x**2+1)/(x-2)/x,x,-oo)-1'] },
  py: [r`Jaką asymptotę ma $f(x)=\frac{2x+1}{x}$ daleko od zera?`, [r`Poziomą $y=2$`, r`Ukośną $y=2x$`, 'Żadnej'], r`$\frac{2x+1}{x}=2+\frac1x\to2$.`],
  f: [['Kiedy funkcja jest ciągła w punkcie?', r`Gdy granica lewa, granica prawa i wartość $f(x_0)$ są równe.`], ['Gdzie szukać asymptoty pionowej?', 'W punktach spoza dziedziny. Granica musi tam być nieskończona.'], [r`Wzór na $a$ w asymptocie ukośnej`, r`$a=\lim\frac{f(x)}{x}$`], [r`Wzór na $b$ w asymptocie ukośnej`, r`$b=\lim(f(x)-ax)$`], ['Kiedy asymptota ukośna jest poziomą?', r`Gdy $a=0$`]] },
'an-pochodne': {
  cz: [
    ['Pochodna to prędkość zmian', r`$f'(x)$ mówi, jak szybko rośnie funkcja w danym punkcie. Na wykresie to nachylenie stycznej. Dla $f(x)=x^2$ masz $f'(x)=2x$: w $x=3$ wykres rośnie z nachyleniem 6.`],
    ['Złożenie: od zewnątrz do środka', r`Patrz na funkcję jak na cebulę. Różniczkujesz zewnętrzną warstwę, środek przepisujesz, a potem mnożysz przez pochodną środka. $\big(\sin(5x)\big)'=\cos(5x)\cdot5$. Najczęstszy błąd to zapomniane mnożenie przez pochodną środka.`],
    ['Potęga funkcji', r`$\cos^3(2x)$ to $(\cos(2x))^3$, czyli trzy warstwy: potęga, cosinus, $2x$. Wychodzi $3\cos^2(2x)\cdot(-\sin(2x))\cdot2=-6\cos^2(2x)\sin(2x)$.`],
    ['De l’Hospital: gdy wstawienie nic nie daje', r`Wstawiasz punkt i wychodzi $\frac00$ albo $\frac\infty\infty$. Różniczkujesz licznik i mianownik osobno (to nie jest wzór na iloraz!) i próbujesz jeszcze raz. Przed każdym użyciem sprawdź, czy nadal masz $\frac00$ lub $\frac\infty\infty$.`]],
  prz: { tr: r`Oblicz pochodną $f(x)=x^2\ln(3x)$.`, kroki: [r`Iloczyn: $u=x^2$, $v=\ln(3x)$.`, r`$u'=2x$, a $v'=\frac{1}{3x}\cdot3=\frac1x$.`, r`$f'=2x\ln(3x)+x^2\cdot\frac1x=2x\ln(3x)+x$.`], spr: ['diff(x**2*log(3*x),x)-(2*x*log(3*x)+x)', 'diff(cos(2*x)**3,x)+6*cos(2*x)**2*sin(2*x)'] },
  py: [r`Ile to $\left(e^{4x}\right)'$?`, [r`$4e^{4x}$`, r`$e^{4x}$`, r`$4xe^{4x-1}$`], r`Zewnętrzna warstwa $e^{\dots}$ się nie zmienia, a pochodna środka to 4.`],
  f: [[r`$\big(f(g(x))\big)'$`, r`$f'(g(x))\cdot g'(x)$`], [r`$(uv)'$`, r`$u'v+uv'$`], [r`$\left(\frac uv\right)'$`, r`$\frac{u'v-uv'}{v^2}$`], [r`$(\ln x)'$`, r`$\frac1x$`], [r`$(a^x)'$`, r`$a^x\ln a$`], [r`$(\operatorname{tg}x)'$`, r`$\frac{1}{\cos^2x}$`], [r`$(\operatorname{arctg}x)'$`, r`$\frac{1}{1+x^2}$`], [r`$(\sqrt x)'$`, r`$\frac{1}{2\sqrt x}$`], [r`$(\cos x)'$`, r`$-\sin x$`], ['Kiedy wolno użyć de l’Hospitala?', r`Gdy masz $\frac00$ albo $\frac\infty\infty$.`]] },
'an-przebieg': {
  cz: [
    ['Znak pochodnej mówi, dokąd idziesz', r`$f'>0$: wykres idzie w górę. $f'<0$: w dół. Dlatego liczysz pochodną i rozwiązujesz nierówność.`],
    ['Ekstremum to szczyt albo dno', r`W punkcie, gdzie $f'=0$, możesz być na szczycie. Ale musisz sprawdzić zmianę znaku. Z plusa na minus: maksimum. Z minusa na plus: minimum. Bez zmiany, jak w $x^3$ dla $x=0$, nie ma nic.`],
    ['Druga pochodna: jak się wygina', r`$f''>0$: wykres jest wypukły, jak miska. $f''<0$: wklęsły, jak czapka.`],
    ['Typ z egzaminu', r`„Jednocześnie rosnąca i wypukła” to dwa osobne zadania: rozwiąż $f'>0$, rozwiąż $f''>0$ i weź część wspólną. Narysuj oba zbiory jeden pod drugim na osi.`]],
  prz: { tr: r`Gdzie $f(x)=x^3-3x$ jest jednocześnie rosnąca i wypukła?`, kroki: [r`$f'=3x^2-3>0$ dla $x<-1$ lub $x>1$.`, r`$f''=6x>0$ dla $x>0$.`, r`Część wspólna: $(1,\infty)$.`], spr: ['solveset(diff(x**3-3*x,x)>0,x,S.Reals).intersect(solveset(diff(x**3-3*x,x,2)>0,x,S.Reals)) == Interval.open(1,oo)'] },
  py: [r`$f'(2)=0$, a znak $f'$ zmienia się z minusa na plus. Co jest w $x=2$?`, ['Minimum', 'Maksimum', 'Punkt przegięcia'], 'Najpierw w dół, potem w górę, więc to dno.'],
  f: [[r`$f'>0$ oznacza`, 'funkcja rośnie'], [r`$f''>0$ oznacza`, 'funkcja jest wypukła (miska)'], [r`$f''<0$ oznacza`, 'funkcja jest wklęsła (czapka)'], [r`Kiedy w $x_0$ jest maksimum?`, r`$f'(x_0)=0$ i znak $f'$ zmienia się z plusa na minus.`], [r`Czy $f'(x_0)=0$ wystarcza na ekstremum?`, r`Nie, pochodna musi zmienić znak. Przykład: $x^3$ w zerze.`]] },
'an-wielu': {
  cz: [
    ['Dwie zmienne: krajobraz', r`$f(x,y)$ to wysokość terenu w punkcie mapy. Pochodna $f_x$ mówi, jak stromo jest, gdy idziesz tylko w kierunku $x$. Wtedy $y$ się nie zmienia, więc traktujesz go jak zwykłą liczbę.`],
    ['Pochodna mieszana', r`$f''_{xy}$: najpierw różniczkujesz po $x$, a wynik po $y$. Dla $f=x^2y^3$: $f_x=2xy^3$, a potem $f''_{xy}=6xy^2$.`],
    ['Ekstremum: szczyt, dno albo siodło', r`Na szczycie jest płasko w obu kierunkach, więc $f_x=0$ i $f_y=0$. Płasko jest też na przełęczy, czyli w siodle. Rozróżnia je $W=f''_{xx}f''_{yy}-(f''_{xy})^2$.`],
    [r`Jak czytać $W$`, r`$W>0$: jest ekstremum. O rodzaju decyduje $f''_{xx}$: dodatnie to minimum (miska), ujemne to maksimum (czapka). $W<0$: siodło, brak ekstremum. $W=0$: ten test nie rozstrzyga.`]],
  prz: { tr: r`Znajdź ekstrema $f(x,y)=x^2+y^2-4x+2y$.`, kroki: [r`$f_x=2x-4=0$ daje $x=2$. $f_y=2y+2=0$ daje $y=-1$.`, r`$f''_{xx}=2$, $f''_{yy}=2$, $f''_{xy}=0$, więc $W=4>0$.`, r`$f''_{xx}>0$, więc w $(2,-1)$ jest minimum równe $-5$.`], spr: ['(x**2+y**2-4*x+2*y).subs({x:2,y:-1})+5', 'diff(x**2+y**2-4*x+2*y,x).subs(x,2)', 'diff(x**2+y**2-4*x+2*y,y).subs(y,-1)', 'diff(x**2*y**3,x,y)-6*x*y**2'] },
  py: [r`$W=3$ i $f''_{xx}=-1$. Co tu jest?`, ['Maksimum', 'Minimum', 'Siodło'], r`$W>0$ daje ekstremum, a ujemne $f''_{xx}$ oznacza czapkę.`],
  f: [[r`Jak liczysz $f_x$?`, r`Różniczkujesz po $x$, a $y$ traktujesz jak liczbę.`], ['Wyróżnik dla ekstremum dwóch zmiennych', r`$W=f''_{xx}f''_{yy}-(f''_{xy})^2$`], [r`$W>0$ i $f''_{xx}>0$`, 'minimum'], [r`$W>0$ i $f''_{xx}<0$`, 'maksimum'], [r`$W<0$`, 'siodło, brak ekstremum'], ['Pochodna kierunkowa', r`$f_v=\nabla f\cdot v$, gdzie $|v|=1$`]] },
'an-nieoznaczone': {
  cz: [
    ['Całka cofa pochodną', r`Szukasz funkcji, której pochodna jest pod całką. $\int2x\,dx=x^2+C$, bo $(x^2)'=2x$. Stała $C$ jest zawsze, bo znika przy różniczkowaniu. Dlatego każdy wynik sprawdzisz sam: zróżniczkuj go.`],
    ['Podstawienie: cofnięte złożenie', r`Widzisz funkcję i obok jej pochodną? W $\int2x\,e^{x^2}dx$ pochodną $x^2$ jest $2x$. Bierzesz $t=x^2$, $dt=2x\,dx$ i zostaje $\int e^tdt=e^{x^2}+C$.`],
    ['Przez części: cofnięty iloczyn', r`Gdy mnożą się dwie różne funkcje, np. $x$ i $e^x$: $$\int u\,v'\,dx=uv-\int u'v\,dx$$ Wybierz $u$ tak, żeby pochodna była prostsza.`],
    [r`Co brać za $u$`, r`Kolejność: logarytm, arctg, wielomian, na końcu $\sin$, $\cos$, $e^x$. Pierwsze z tej listy, które widzisz, to $u$. Sam $\ln x$ też tak liczysz: $u=\ln x$, $v'=1$.`]],
  prz: { tr: r`Oblicz $\int x\,e^{2x}dx$.`, kroki: [r`$u=x$, $v'=e^{2x}$. Stąd $u'=1$, $v=\frac12e^{2x}$.`, r`$\frac12xe^{2x}-\int\frac12e^{2x}dx$`, r`$=\frac12xe^{2x}-\frac14e^{2x}+C$`], spr: ['diff(x*exp(2*x)/2-exp(2*x)/4,x)-x*exp(2*x)', 'diff(exp(x**2),x)-2*x*exp(x**2)'] },
  py: [r`Co weźmiesz za $u$ w $\int x^2\ln x\,dx$?`, [r`$\ln x$`, r`$x^2$`, r`$x$`], r`Logarytm jest pierwszy na liście. Jego pochodna $\frac1x$ jest prostsza.`],
  f: [['Wzór na całkowanie przez części', r`$\int uv'dx=uv-\int u'v\,dx$`], [r`$\int e^{ax}dx$`, r`$\frac1ae^{ax}+C$`], [r`$\int\sin ax\,dx$`, r`$-\frac1a\cos ax+C$`], [r`$\int\cos ax\,dx$`, r`$\frac1a\sin ax+C$`], [r`$\int x^n\,dx$, $n\ne-1$`, r`$\frac{x^{n+1}}{n+1}+C$`], [r`$\int\frac1x\,dx$`, r`$\ln|x|+C$`], ['Kiedy podstawienie?', 'Gdy pod całką jest funkcja i jej pochodna.'], ['Jak sprawdzić całkę?', 'Zróżniczkuj wynik. Ma wyjść funkcja podcałkowa.']] },
'an-wymierne': {
  cz: [
    ['Najpierw spójrz na stopnie', r`Masz ułamek z wielomianów. Jeśli stopień licznika jest większy lub równy stopniowi mianownika, podziel. Inaczej dalsze kroki nie zadziałają.`],
    ['Mianownik się rozkłada', r`Gdy ma pierwiastki, rozbij ułamek na proste: $\frac{A}{x-a}+\frac{B}{x-b}$. Każdy taki kawałek daje logarytm.`],
    ['Mianownik się nie rozkłada', r`Gdy $\Delta<0$, dopełnij do kwadratu: $x^2+4x+13=(x+2)^2+9$. Potem $$\int\frac{dx}{(x+p)^2+k^2}=\frac1k\operatorname{arctg}\frac{x+p}{k}+C$$`],
    [r`$Bx+C$ w liczniku`, r`Rozbij licznik na dwie części. Jedna to wielokrotność pochodnej mianownika i daje $\ln$. Druga to stała i daje $\operatorname{arctg}$.`]],
  prz: { tr: r`Oblicz $\int\frac{dx}{x^2-4}$.`, kroki: [r`$x^2-4=(x-2)(x+2)$, więc $\frac{1}{x^2-4}=\frac{A}{x-2}+\frac{B}{x+2}$.`, r`$1=A(x+2)+B(x-2)$. Dla $x=2$: $A=\frac14$. Dla $x=-2$: $B=-\frac14$.`, r`Wynik: $\frac14\ln|x-2|-\frac14\ln|x+2|+C$.`], spr: ['diff(log(x-2)/4-log(x+2)/4,x)-1/(x**2-4)', '(x+2)**2+9-(x**2+4*x+13)'] },
  py: [r`Ile to $\int\frac{dx}{x^2+9}$?`, [r`$\frac13\operatorname{arctg}\frac x3+C$`, r`$\operatorname{arctg}\frac x3+C$`, r`$\ln(x^2+9)+C$`], r`$k=3$, więc z przodu stoi $\frac13$.`],
  f: [['Licznik ma stopień nie mniejszy niż mianownik. Co robisz?', 'Dzielisz wielomiany.'], [r`$\int\frac{dx}{x-a}$`, r`$\ln|x-a|+C$`], [r`$\int\frac{dx}{x^2+k^2}$`, r`$\frac1k\operatorname{arctg}\frac xk+C$`], [r`$\int\frac{f'(x)}{f(x)}dx$`, r`$\ln|f(x)|+C$`], [r`Mianownik ma $\Delta<0$. Co robisz?`, 'Dopełniasz do kwadratu i dochodzisz do arctg.']] },
'an-oznaczona': {
  cz: [
    ['Całka oznaczona to pole', r`$\int_a^bf(x)dx$ zlicza pole między wykresem a osią $x$. To, co pod osią, liczy się z minusem. Wynikiem jest liczba, bez $C$.`],
    ['Jak liczysz', r`Znajdujesz funkcję pierwotną $F$, wstawiasz górną granicę i odejmujesz dolną: $F(b)-F(a)$. Przy podstawieniu od razu zmień granice na nową zmienną.`],
    ['Pole między krzywymi', r`Przyrównaj funkcje, żeby znaleźć punkty przecięcia. Sprawdź jednym punktem pomiędzy nimi, która jest wyżej. Całkujesz górną minus dolną.`],
    ['Długość krzywej', r`$$L=\int_a^b\sqrt{1+(f'(x))^2}\,dx$$ Policz $f'$, podnieś do kwadratu, dodaj 1. Na egzaminie zwykle wychodzi pełny kwadrat i pierwiastek znika.`]],
  prz: { tr: r`Oblicz pole między $y=x^2$ i $y=x+2$.`, kroki: [r`$x^2=x+2$ daje $x=-1$ i $x=2$.`, r`Dla $x=0$ prosta ma 2, a parabola 0, więc prosta jest wyżej.`, r`$P=\int_{-1}^{2}(x+2-x^2)dx=\left[\frac{x^2}2+2x-\frac{x^3}3\right]_{-1}^{2}$`, r`$P=\frac{10}3-\left(-\frac76\right)=\frac92$`], spr: ['integrate(x+2-x**2,(x,-1,2))-Rational(9,2)', '(x**2/2+2*x-x**3/3).subs(x,2)-Rational(10,3)', '(x**2/2+2*x-x**3/3).subs(x,-1)+Rational(7,6)'] },
  py: [r`Ile to $\int_0^1 3x^2dx$?`, ['1', '3', r`$x^3+C$`], r`$F(x)=x^3$, więc $1-0=1$.`],
  f: [['Wzór Newtona-Leibniza', r`$\int_a^bf(x)dx=F(b)-F(a)$`], ['Pole między krzywymi', r`$\int_a^b(\text{górna}-\text{dolna})\,dx$`], ['Długość krzywej', r`$L=\int_a^b\sqrt{1+(f'(x))^2}\,dx$`], ['Co robisz z granicami przy podstawieniu?', 'Zmieniasz je na wartości nowej zmiennej.']] },
'an-wielokrotne': {
  cz: [
    ['Całka podwójna to objętość', r`Zwykła całka zlicza pole pod wykresem, a podwójna objętość pod powierzchnią. Liczysz ją jako dwie zwykłe całki, jedną w drugiej.`],
    ['Od środka na zewnątrz', r`W całce wewnętrznej po $y$ traktujesz $x$ jak liczbę. Wynik zależy już tylko od $x$ i całkujesz go po $x$.`],
    ['Skąd wziąć granice', r`Narysuj obszar. $x$ biegnie od lewego do prawego krańca. Dla ustalonego $x$ przeprowadź pionową kreskę: wchodzi w obszar dołem $g(x)$, wychodzi górą $h(x)$. To granice $y$. Zewnętrzne granice zawsze są liczbami.`],
    ['Koło: biegunowe', r`Dla koła i pierścienia weź $x=r\cos\varphi$, $y=r\sin\varphi$. Wtedy $x^2+y^2=r^2$. Pamiętaj o dodatkowym $r$: $dx\,dy=r\,dr\,d\varphi$. To najczęściej gubiony element.`]],
  prz: { tr: r`Oblicz $\iint_Dxy\,dxdy$, gdzie $D$: $0\le x\le1$, $0\le y\le x$.`, kroki: [r`Wewnętrzna po $y$: $\int_0^xxy\,dy=x\cdot\frac{x^2}2=\frac{x^3}2$.`, r`Zewnętrzna: $\int_0^1\frac{x^3}2dx=\frac18$.`], spr: ['integrate(x*y,(y,0,x),(x,0,1))-Rational(1,8)'] },
  py: [r`Czym zastępujesz $dx\,dy$ we współrzędnych biegunowych?`, [r`$r\,dr\,d\varphi$`, r`$dr\,d\varphi$`, r`$r^2dr\,d\varphi$`], r`Dalej od środka ten sam kąt obejmuje większy kawałek, stąd dodatkowe $r$.`],
  f: [['Współrzędne biegunowe', r`$x=r\cos\varphi$, $y=r\sin\varphi$`], [r`$dx\,dy$ w biegunowych`, r`$r\,dr\,d\varphi$`], [r`$x^2+y^2$ w biegunowych`, r`$r^2$`], ['Którą całkę liczysz pierwszą?', 'Wewnętrzną. Drugą zmienną traktujesz jak liczbę.'], ['Jakie mogą być granice zewnętrznej całki?', 'Tylko liczby.']] },
'alg-indukcja': {
  cz: [
    ['Indukcja to domino', r`Chcesz udowodnić wzór dla każdego $n$. Pokazujesz, że pierwsza kostka się przewraca, i że każda przewraca następną. Wtedy przewrócą się wszystkie.`],
    ['Trzy kroki', r`1) Sprawdź wzór dla pierwszego $n$. 2) Załóż, że działa dla pewnego $n$. 3) Pokaż, że wtedy działa dla $n+1$. W trzecim kroku musisz użyć założenia. Jeśli go nie użyłeś, coś jest źle.`],
    ['Symbol Newtona', r`$\binom nk$ to liczba sposobów wyboru $k$ rzeczy z $n$. Liczysz go skracając: $\binom63=\frac{6\cdot5\cdot4}{3\cdot2\cdot1}=20$.`],
    ['Jeden wyraz z dwumianu', r`Każdy wyraz $(a+b)^n$ ma postać $\binom nka^{n-k}b^k$. Nie rozpisujesz wszystkiego. Zapisujesz ten wzór, zbierasz potęgi $x$, przyrównujesz do szukanej i masz $k$.`]],
  prz: { tr: r`Znajdź współczynnik przy $x^3$ w $(x+2)^5$.`, kroki: [r`Wyraz ogólny: $\binom5kx^{5-k}2^k$.`, r`$5-k=3$ daje $k=2$.`, r`$\binom52\cdot2^2=10\cdot4=40$.`], spr: ['expand((x+2)**5).coeff(x,3)-40', 'binomial(6,3)-20'] },
  py: [r`Ile to $\binom52$?`, ['10', '20', '5'], r`$\frac{5\cdot4}{2\cdot1}=10$.`],
  f: [['Trzy kroki indukcji', r`Sprawdź pierwszy przypadek, załóż dla $n$, udowodnij dla $n+1$.`], [r`$\binom nk$`, r`$\frac{n!}{k!(n-k)!}$`], [r`Wyraz ogólny $(a+b)^n$`, r`$\binom nka^{n-k}b^k$`], [r`$1+2+\dots+n$`, r`$\frac{n(n+1)}2$`], [r`$\binom n0$ i $\binom nn$`, 'Oba równe 1']] },
'alg-zespolone': {
  cz: [
    [r`Po co jest $i$`, r`Umawiamy się, że $i^2=-1$. Dzięki temu każde równanie kwadratowe ma rozwiązanie. Liczba $z=a+bi$ to punkt $(a,b)$ na płaszczyźnie: $a$ w poziomie, $b$ w pionie.`],
    ['Strzałka: długość i kąt', r`Ten sam punkt opisujesz strzałką z zera. Długość to $|z|=\sqrt{a^2+b^2}$, a kąt $\varphi$ liczysz od osi poziomej. Zawsze zaznacz punkt na rysunku, żeby trafić w dobrą ćwiartkę.`],
    ['Potęgowanie to obracanie', r`Przy mnożeniu długości się mnożą, a kąty dodają. Dlatego $z^n$ ma długość $|z|^n$ i kąt $n\varphi$. Z kąta odejmij pełne obroty $2\pi$ i wróć do postaci $a+bi$.`],
    ['Pierwiastki leżą na okręgu', r`Pierwiastków stopnia $n$ jest zawsze $n$. Leżą na okręgu co $\frac{2\pi}n$. Policz pierwszy z kątem $\frac\varphi n$, a następne dostaniesz, dodając $\frac{2\pi}n$.`]],
  prz: { tr: r`Oblicz $(1+i)^8$.`, kroki: [r`$|1+i|=\sqrt2$, a kąt to $\frac\pi4$.`, r`Długość: $(\sqrt2)^8=16$. Kąt: $8\cdot\frac\pi4=2\pi$, czyli 0.`, r`Wynik: $16$.`], spr: ['expand((1+I)**8)-16'] },
  py: [r`Jaki kąt ma liczba $-1+i$?`, [r`$\frac{3\pi}4$`, r`$\frac\pi4$`, r`$-\frac\pi4$`], 'Punkt leży w lewo i w górę, czyli w drugiej ćwiartce.'],
  f: [[r`$|a+bi|$`, r`$\sqrt{a^2+b^2}$`], ['Postać trygonometryczna', r`$|z|(\cos\varphi+i\sin\varphi)$`], ['Wzór de Moivre’a', r`$z^n=|z|^n(\cos n\varphi+i\sin n\varphi)$`], [r`Ile jest pierwiastków stopnia $n$ i co ile kąta?`, r`$n$, co $\frac{2\pi}n$`], [r`Sprzężenie $\overline{a+bi}$`, r`$a-bi$`], [r`$z\cdot\overline z$`, r`$|z|^2$`], [r`Jak dzielisz przez $a+bi$?`, r`Mnożysz licznik i mianownik przez $a-bi$.`]] },
'alg-wielomiany': {
  cz: [
    ['Pierwiastek to czynnik', r`Gdy $W(a)=0$, to $W$ dzieli się przez $x-a$. Znalezienie jednego pierwiastka obniża stopień o 1. Całkowitych pierwiastków szukaj wśród dzielników wyrazu wolnego.`],
    ['Zespolone chodzą parami', r`Jeśli współczynniki są rzeczywiste i pierwiastkiem jest $2+3i$, to jest nim też $2-3i$. Razem dają czynnik $(x-2)^2+9=x^2-4x+13$. Dzielisz przez niego i zostaje prostszy wielomian.`],
    ['Ułamki proste', r`To cofnięte sprowadzanie do wspólnego mianownika. Każdy czynnik mianownika dostaje własny ułamek z nieznaną literą. Nierozkładalny $x^2+px+q$ dostaje w liczniku $Bx+C$.`],
    ['Jak szybko znaleźć litery', r`Pomnóż przez mianownik i podstaw takie $x$, przy których coś się zeruje. Resztę wylicz, porównując współczynniki.`]],
  prz: { tr: r`Rozłóż $\frac{3x+1}{(x-1)(x+3)}$ na ułamki proste.`, kroki: [r`$3x+1=A(x+3)+B(x-1)$`, r`$x=1$: $4=4A$, więc $A=1$.`, r`$x=-3$: $-8=-4B$, więc $B=2$.`, r`Wynik: $\frac{1}{x-1}+\frac{2}{x+3}$.`], spr: ['(3*x+1)/((x-1)*(x+3))-1/(x-1)-2/(x+3)', '(x-2)**2+9-(x**2-4*x+13)'] },
  py: [r`Wielomian rzeczywisty ma pierwiastek $1-2i$. Jaki ma na pewno drugi?`, [r`$1+2i$`, r`$-1+2i$`, r`$2-i$`], 'Pierwiastki zespolone są sprzężone parami.'],
  f: [[r`$W(a)=0$ oznacza, że`, r`$W$ dzieli się przez $x-a$.`], [r`Jaki czynnik daje para $a\pm bi$?`, r`$(x-a)^2+b^2$`], ['Gdzie szukać całkowitych pierwiastków?', 'Wśród dzielników wyrazu wolnego (gdy współczynniki są całkowite).'], [r`Licznik nad nierozkładalnym $x^2+px+q$`, r`$Bx+C$`], [r`Ułamki proste dla $(x-a)^2$`, r`$\frac{A}{x-a}+\frac{B}{(x-a)^2}$`]] },
'alg-macierze': {
  cz: [
    ['Macierz to tabelka liczb', r`Dodajesz element do elementu, ale mnożysz inaczej: wiersz pierwszej razy kolumna drugiej. Mnożysz pary i dodajesz. Kolejność ma znaczenie: zwykle $AB\ne BA$.`],
    ['Czy da się pomnożyć', r`Zapisz wymiary obok siebie: $(2\times3)\cdot(3\times4)$. Środkowe muszą być równe, a zewnętrzne dają wymiar wyniku: $2\times4$.`],
    ['Odwrotna zamiast dzielenia', r`Macierzy się nie dzieli. Mnożysz przez odwrotną, bo $A^{-1}A=I$. Dla $2\times2$: zamień miejscami przekątną, zmień znaki pozostałym i podziel przez wyznacznik. Gdy wyznacznik to 0, odwrotnej nie ma.`],
    ['Równanie macierzowe', r`Odwrotną dopisujesz z tej samej strony, po której stoi macierz. $AX=B$ daje $X=A^{-1}B$, a $XA=B$ daje $X=BA^{-1}$. Zamiana stron to najczęstszy błąd.`]],
  prz: { tr: r`Odwróć $A=\begin{bmatrix}2&1\\5&3\end{bmatrix}$.`, kroki: [r`$\det A=2\cdot3-1\cdot5=1$.`, r`Zamień 2 i 3 miejscami, a 1 i 5 dostają minus.`, r`$A^{-1}=\begin{bmatrix}3&-1\\-5&2\end{bmatrix}$`], spr: ['Matrix([[2,1],[5,3]]).inv() == Matrix([[3,-1],[-5,2]])'] },
  py: [r`$XA=B$. Ile to $X$?`, [r`$BA^{-1}$`, r`$A^{-1}B$`, r`$\frac BA$`], r`$A$ stoi po prawej, więc $A^{-1}$ też dopisujesz po prawej.`],
  f: [['Kiedy można pomnożyć macierze?', 'Gdy liczba kolumn pierwszej równa się liczbie wierszy drugiej.'], [r`Odwrotna do $\begin{bmatrix}a&b\\c&d\end{bmatrix}$`, r`$\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$`], [r`$AX=B$`, r`$X=A^{-1}B$`], [r`$XA=B$`, r`$X=BA^{-1}$`], ['Kiedy macierz ma odwrotną?', r`Gdy jest kwadratowa i $\det A\ne0$`], [r`$(AB)^{-1}$`, r`$B^{-1}A^{-1}$`]] },
'alg-wyznaczniki': {
  cz: [
    ['Jedna liczba o całej macierzy', r`Wyznacznik mówi, ile razy macierz powiększa pole lub objętość. Zero znaczy, że wszystko spłaszcza. Wtedy nie ma odwrotnej, a wiersze są zależne.`],
    [r`$2\times2$ i $3\times3$`, r`$2\times2$: $ad-bc$. $3\times3$: schemat Sarrusa. Dopisz dwie pierwsze kolumny, dodaj trzy iloczyny w prawo w dół i odejmij trzy w lewo w dół. Sarrus działa tylko dla $3\times3$.`],
    ['Większe: rób zera', r`Dodanie wielokrotności jednego wiersza do innego nie zmienia wyznacznika. Zrób zera w jednej kolumnie, a potem rozwiń wzdłuż niej. Zostanie jeden mniejszy wyznacznik.`],
    ['Znaki w rozwinięciu', r`Element z wiersza $i$ i kolumny $j$ ma znak $(-1)^{i+j}$. To szachownica z plusem w lewym górnym rogu.`]],
  prz: { tr: r`Oblicz $\begin{vmatrix}1&2&0\\3&1&4\\0&2&1\end{vmatrix}$.`, kroki: [r`Rozwijasz wzdłuż pierwszego wiersza, bo ma zero.`, r`$1\cdot(1\cdot1-4\cdot2)=-7$`, r`$-2\cdot(3\cdot1-4\cdot0)=-6$`, r`Razem: $-13$.`], spr: ['Matrix([[1,2,0],[3,1,4],[0,2,1]]).det()+13'] },
  py: [r`$A$ ma wymiar $3\times3$ i $\det A=2$. Ile to $\det(2A)$?`, ['16', '4', '8'], r`Każdy z trzech wierszy mnożysz przez 2, więc $2^3\cdot2=16$.`],
  f: [[r`$\det(AB)$`, r`$\det A\cdot\det B$`], [r`$\det A^{-1}$`, r`$\frac1{\det A}$`], [r`$\det(cA)$ dla macierzy $n\times n$`, r`$c^n\det A$`], [r`$\det A^T$`, r`$\det A$`], ['Zamiana dwóch wierszy', 'Wyznacznik zmienia znak.'], ['Dodanie wielokrotności wiersza do innego', 'Wyznacznik się nie zmienia.'], [r`Znak elementu $(i,j)$ w rozwinięciu Laplace’a`, r`$(-1)^{i+j}$`]] },
'alg-uklady': {
  cz: [
    ['Trzy możliwości', r`Dwie proste na kartce mogą się przeciąć, być równoległe albo być tą samą prostą. Układ ma więc jedno rozwiązanie, żadnego albo nieskończenie wiele. Dla większych układów jest tak samo.`],
    ['Wyznacznik decyduje', r`$\det A\ne0$: dokładnie jedno rozwiązanie. $\det A=0$: zero albo nieskończenie wiele i trzeba sprawdzić dalej, porównując rząd $A$ z rzędem $A|B$.`],
    ['Eliminacja Gaussa', r`Odejmuj wielokrotności wierszy, aż pod przekątną będą zera. Potem licz od dołu. Wiersz $0=5$ to sprzeczność. Wiersz $0=0$ znaczy, że jedno równanie nic nie wnosi.`],
    ['Parametr', r`Policz $\det A$ jako wyrażenie z parametrem i znajdź, kiedy jest zerem. Dla pozostałych wartości jest jedno rozwiązanie. Każdą z tych wyjątkowych wstaw i sprawdź osobno.`]],
  prz: { tr: r`Dla jakich $p$ układ $x+2y=3$, $2x+py=6$ ma dokładnie jedno rozwiązanie?`, kroki: [r`$\det A=1\cdot p-2\cdot2=p-4$.`, r`Jedno rozwiązanie jest dla $p\ne4$.`, r`Dla $p=4$ drugie równanie to dwa razy pierwsze, więc rozwiązań jest nieskończenie wiele.`], spr: ['solve(Matrix([[1,2],[2,x]]).det(),x) == [4]'] },
  py: ['W eliminacji wyszedł wiersz $0=7$. Co to znaczy?', ['Brak rozwiązań', 'Nieskończenie wiele rozwiązań', 'Jedno rozwiązanie'], 'Takiego równania nic nie spełni.'],
  f: [[r`$\det A\ne0$`, 'Dokładnie jedno rozwiązanie'], ['Kiedy układ ma rozwiązanie (Kronecker-Capelli)?', r`Gdy $r(A)=r(A|B)$`], ['Kiedy rozwiązań jest nieskończenie wiele?', r`Gdy $r(A)=r(A|B)$ i jest to mniej niż liczba niewiadomych.`], ['Kiedy układ jednorodny ma niezerowe rozwiązanie?', r`Gdy $\det A=0$ (układ kwadratowy)`], ['Wzory Cramera', r`$x_i=\frac{\det A_i}{\det A}$. W $A_i$ kolumnę $i$ zastępujesz wyrazami wolnymi.`]] },
'alg-rzad': {
  cz: [
    ['Rząd: ile wierszy wnosi coś nowego', r`Jeśli trzeci wiersz to suma dwóch pierwszych, nie niesie nowej informacji. Rząd liczy tylko te wiersze, których nie da się złożyć z pozostałych.`],
    ['Jak policzyć', r`Sprowadź macierz do schodków, tak jak w eliminacji Gaussa. Rząd to liczba wierszy, które nie są całe z zer.`],
    ['Skrót przez wyznacznik', r`Dla macierzy kwadratowej $n\times n$: $\det A\ne0$ znaczy rząd $n$. Dla $\det A=0$ rząd jest mniejszy. Znajdź wtedy największy niezerowy wyznacznik wycięty z macierzy.`]],
  prz: { tr: r`Wyznacz rząd $\begin{bmatrix}1&2&3\\2&4&6\\1&0&1\end{bmatrix}$.`, kroki: [r`Drugi wiersz to dwa razy pierwszy, więc się zeruje.`, r`Trzeci minus pierwszy: $[0,-2,-2]$.`, r`Zostały dwa niezerowe wiersze: rząd to 2.`], spr: ['Matrix([[1,2,3],[2,4,6],[1,0,1]]).rank()-2'] },
  py: [r`Macierz $3\times3$ ma $\det A=5$. Jaki ma rząd?`, ['3', '5', '2'], 'Niezerowy wyznacznik oznacza pełny rząd.'],
  f: [['Co to jest rząd macierzy?', 'Największa liczba liniowo niezależnych wierszy (tyle samo kolumn).'], ['Jak go policzyć?', 'Sprowadź do schodków i policz niezerowe wiersze.'], [r`Kiedy macierz $n\times n$ ma rząd $n$?`, r`Gdy $\det A\ne0$`], ['Czy operacje na wierszach zmieniają rząd?', 'Nie']] },
'alg-wlasne': {
  cz: [
    ['Kierunek, który się nie obraca', r`Macierz zwykle obraca i rozciąga wektory. Wektor własny tylko się rozciąga: $Av=\lambda v$. Liczba $\lambda$ mówi, ile razy, i nazywa się wartością własną.`],
    ['Skąd się bierze równanie', r`$Av=\lambda v$ to $(A-\lambda I)v=0$. Niezerowe $v$ istnieje tylko wtedy, gdy $\det(A-\lambda I)=0$. Odejmujesz więc $\lambda$ od przekątnej, liczysz wyznacznik i szukasz pierwiastków.`],
    ['Wektor dla każdej wartości', r`Wstaw $\lambda$ do $(A-\lambda I)v=0$. Równania będą zależne, więc jedną współrzędną wybierasz sam. Każda niezerowa wielokrotność też jest dobra.`],
    ['Szybka kontrola', r`Suma wartości własnych to ślad (suma przekątnej), a iloczyn to wyznacznik. Zajmuje to 5 sekund i wyłapuje większość błędów.`]],
  prz: { tr: r`Znajdź wartości własne $A=\begin{bmatrix}4&1\\2&3\end{bmatrix}$ i wektor dla większej.`, kroki: [r`$\operatorname{tr}A=7$, $\det A=10$: $\lambda^2-7\lambda+10=0$.`, r`$\lambda_1=2$, $\lambda_2=5$.`, r`Dla 5: $-x+y=0$, czyli $x=y$. Wektor $v=[1,1]$.`, r`Kontrola: $2+5=7$ i $2\cdot5=10$.`], spr: ['Matrix([[4,1],[2,3]]).eigenvals() == {2:1,5:1}', 'Matrix([[4,1],[2,3]])*Matrix([1,1]) == 5*Matrix([1,1])'] },
  py: [r`Wartości własne to 3 i 4. Ile to $\det A$?`, ['12', '7', '1'], 'Wyznacznik to iloczyn wartości własnych.'],
  f: [['Definicja wektora własnego', r`$Av=\lambda v$, $v\ne0$`], ['Równanie na wartości własne', r`$\det(A-\lambda I)=0$`], [r`To samo dla $2\times2$`, r`$\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$`], ['Suma wartości własnych', 'Ślad macierzy'], ['Iloczyn wartości własnych', 'Wyznacznik']] },
'alg-diag': {
  cz: [
    ['Po co diagonalizować', r`Podniesienie macierzy do setnej potęgi ręcznie to koszmar. Macierz przekątną potęguje się łatwo: każdą liczbę na przekątnej osobno.`],
    [r`$A=PDP^{-1}$`, r`W $D$ na przekątnej stoją wartości własne. W kolumnach $P$ stoją wektory własne, w tej samej kolejności. Kolejność możesz wybrać, ale musi być zgodna.`],
    ['Potęga', r`$A^n=PD^nP^{-1}$, bo środkowe $P^{-1}P$ się skracają. Wartości własne $A^n$ to $\lambda^n$.`],
    ['Ślad potęgi bez liczenia macierzy', r`Ślad to suma wartości własnych, więc $\operatorname{tr}A^n=\lambda_1^n+\lambda_2^n+\dots$ To typowe zadanie z egzaminu i wystarczą do niego same wartości własne.`]],
  prz: { tr: r`Oblicz $\operatorname{tr}A^5$ dla $A=\begin{bmatrix}1&2\\2&1\end{bmatrix}$.`, kroki: [r`$\lambda^2-2\lambda-3=0$, więc $\lambda=3$ i $\lambda=-1$.`, r`$3^5+(-1)^5=243-1=242$.`], spr: ['(Matrix([[1,2],[2,1]])**5).trace()-242'] },
  py: [r`Wartości własne $A$ to 1 i 2. Ile to $\operatorname{tr}A^3$?`, ['9', '27', '6'], r`$1^3+2^3=9$. Nie potęguj sumy.`],
  f: [[r`Co stoi w $D$ i $P$?`, r`$D$: wartości własne na przekątnej. $P$: wektory własne w kolumnach, w tej samej kolejności.`], [r`$A^n$ przez diagonalizację`, r`$PD^nP^{-1}$`], [r`$\operatorname{tr}A^n$`, r`$\lambda_1^n+\dots+\lambda_k^n$`], [r`Kiedy macierz $n\times n$ da się zdiagonalizować?`, r`Gdy ma $n$ niezależnych wektorów własnych.`]] },
'alg-wektory': {
  cz: [
    ['Dwa różne mnożenia', r`Iloczyn skalarny $u\cdot v$ daje liczbę i mówi o kącie. Iloczyn wektorowy $u\times v$ daje wektor prostopadły do obu i mówi o polu.`],
    ['Skalarny: kąt i prostopadłość', r`Mnożysz współrzędne parami i dodajesz. Wynik 0 oznacza kąt prosty. Kąt: $\cos\varphi=\frac{u\cdot v}{|u||v|}$.`],
    ['Wektorowy: pole', r`$|u\times v|$ to pole równoległoboku, a pole trójkąta to połowa. Policz go jak wyznacznik z $i,j,k$ w pierwszym wierszu. Środkowa współrzędna ma minus i tu łatwo się pomylić.`],
    ['Objętość czworościanu', r`Wybierz jeden wierzchołek, zrób z niego trzy wektory do pozostałych, wpisz je w wyznacznik, weź wartość bezwzględną i podziel przez 6.`]],
  prz: { tr: r`Oblicz pole trójkąta $A(1,0,0)$, $B(0,2,0)$, $C(0,0,2)$.`, kroki: [r`$\overrightarrow{AB}=[-1,2,0]$, $\overrightarrow{AC}=[-1,0,2]$.`, r`$\overrightarrow{AB}\times\overrightarrow{AC}=[4,2,2]$.`, r`Długość: $\sqrt{16+4+4}=2\sqrt6$. Pole: $\sqrt6$.`], spr: ['Matrix([-1,2,0]).cross(Matrix([-1,0,2])) == Matrix([4,2,2])', 'Matrix([4,2,2]).norm()/2-sqrt(6)'] },
  py: [r`Dla jakiego $k$ wektory $[1,k,2]$ i $[4,1,-1]$ są prostopadłe?`, [r`$k=-2$`, r`$k=2$`, r`$k=6$`], r`$4+k-2=0$, więc $k=-2$.`],
  f: [[r`$u\cdot v$ przez współrzędne`, r`$u_1v_1+u_2v_2+u_3v_3$`], [r`Kąt między wektorami`, r`$\cos\varphi=\frac{u\cdot v}{|u||v|}$`], ['Kiedy wektory są prostopadłe?', r`$u\cdot v=0$`], ['Pole trójkąta', r`$\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|$`], ['Objętość czworościanu', r`$\frac16|\det[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]|$`], [r`Kierunek $u\times v$`, 'Prostopadły do obu wektorów']] },
'alg-sferyczne': {
  cz: [
    ['Punkt jak na globusie', r`Zamiast $x,y,z$ podajesz odległość od środka $R$, długość geograficzną $\varphi$ i szerokość geograficzną $\theta$. Na równiku $\theta=0$, na biegunie północnym $\theta=\frac\pi2$.`],
    ['Uwaga na umowę', r`W tym kursie $\theta$ liczysz od płaszczyzny $xy$, więc $z=R\sin\theta$. W wielu książkach i w internecie kąt liczy się od osi $z$ i wzory są inne. Na egzaminie trzymaj się wersji z kursu.`],
    ['Z kartezjańskich na sferyczne', r`Najpierw $r=\sqrt{x^2+y^2}$ i $R=\sqrt{r^2+z^2}$. Potem $\sin\theta=\frac zR$. Na końcu $\varphi$: zaznacz $(x,y)$ na płaszczyźnie i wybierz ćwiartkę.`],
    ['Cylindryczne', r`To biegunowe na podłodze i zwykła wysokość: $(r,\varphi,z)$. Współrzędna $z$ się nie zmienia.`]],
  prz: { tr: r`Zapisz $(1,1,\sqrt2)$ we współrzędnych sferycznych.`, kroki: [r`$r=\sqrt2$, $R=\sqrt{2+2}=2$.`, r`$\sin\theta=\frac{\sqrt2}2$, więc $\theta=\frac\pi4$.`, r`$x=y>0$, więc $\varphi=\frac\pi4$.`, r`Wynik: $(2,\frac\pi4,\frac\pi4)$.`], spr: ['2*cos(pi/4)*cos(pi/4)-1', '2*cos(pi/4)*sin(pi/4)-1', '2*sin(pi/4)-sqrt(2)'] },
  py: [r`Punkt ma $x<0$ i $y>0$. W jakim przedziale leży $\varphi$?`, [r`$(\frac\pi2,\pi)$`, r`$(0,\frac\pi2)$`, r`$(\pi,\frac{3\pi}2)$`], 'To druga ćwiartka.'],
  f: [[r`$x$ w sferycznych`, r`$R\cos\theta\cos\varphi$`], [r`$y$ w sferycznych`, r`$R\cos\theta\sin\varphi$`], [r`$z$ w sferycznych`, r`$R\sin\theta$`], [r`$R$ z $x,y,z$`, r`$\sqrt{x^2+y^2+z^2}$`], [r`Zakres $\theta$ i $\varphi$`, r`$\theta\in[-\frac\pi2,\frac\pi2]$, $\varphi\in[0,2\pi)$`], ['Cylindryczne', r`$(r\cos\varphi,\ r\sin\varphi,\ z)$`]] },
'alg-r3': {
  cz: [
    ['Płaszczyzna: punkt i strzałka w górę', r`Płaszczyznę wyznacza punkt i wektor do niej prostopadły (normalny). W $2x-y+3z+4=0$ normalny to $[2,-1,3]$, czyli liczby przy $x,y,z$. Jeśli masz trzy punkty, normalny to iloczyn wektorowy dwóch wektorów między nimi.`],
    ['Prosta: punkt i kierunek', r`Z $\frac{x-1}2=\frac{y+3}4=\frac z5$ czytasz punkt $(1,-3,0)$ i kierunek $[2,4,5]$. Uważaj na znaki: $y+3$ to $y-(-3)$.`],
    ['Kąty', r`Kąt między płaszczyznami to kąt między ich normalnymi. Przez wartość bezwzględną w liczniku dostajesz od razu kąt ostry.`],
    ['Odległości i rzut', r`Punkt od prostej: pole równoległoboku przez podstawę. Proste skośne: objętość przez pole podstawy. Rzut na płaszczyznę: spuść z punktu prostą wzdłuż normalnego i zobacz, gdzie trafi.`]],
  prz: { tr: r`Znajdź rzut $P(3,1,4)$ na płaszczyznę $x+y+z-2=0$.`, kroki: [r`Prosta przez $P$ wzdłuż $[1,1,1]$: $(3+t,\ 1+t,\ 4+t)$.`, r`Wstaw do płaszczyzny: $8+3t-2=0$, więc $t=-2$.`, r`Rzut: $(1,-1,2)$.`, r`Kontrola: $1-1+2-2=0$.`], spr: ['solve(3+x+1+x+4+x-2,x) == [-2]', '1-1+2-2'] },
  py: [r`Jaki kierunek ma prosta $\frac{x-1}3=\frac{y}{-2}=\frac{z+5}1$?`, [r`$[3,-2,1]$`, r`$[1,0,-5]$`, r`$[-1,0,5]$`], 'Kierunek stoi w mianownikach, a punkt w licznikach.'],
  f: [[r`Wektor normalny $Ax+By+Cz+D=0$`, r`$[A,B,C]$`], ['Kąt między płaszczyznami', r`$\cos\varphi=\frac{|n_1\cdot n_2|}{|n_1||n_2|}$`], ['Odległość punktu od prostej', r`$\frac{|\overrightarrow{P_0P}\times v|}{|v|}$`], ['Odległość prostych skośnych', r`$\frac{|\overrightarrow{P_1P_2}\cdot(v_1\times v_2)|}{|v_1\times v_2|}$`], ['Odległość punktu od płaszczyzny', r`$\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}$`], ['Rzut punktu na płaszczyznę', 'Prosta przez punkt wzdłuż normalnego i jej przecięcie z płaszczyzną.'], ['Kiedy proste są prostopadłe?', r`$v_1\cdot v_2=0$`]] }
}); })();
