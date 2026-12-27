// Zadania własne. Pola dla weryfikatora (tools/weryfikuj.py):
//   spr.f       - to samo co treść, zapis maszynowy;  spr.x0/strona - punkt granicy
//   odp         - wynik w zapisie, który przyjmuje pole odpowiedzi;  odpTex - wynik dla oka
//   kroki[].spr - wyrażenie z danego kroku; skrypt sprawdza, że krok nie psuje wyniku
// Id zadań są stałe. Nie zmieniać i nie używać ponownie, bo trzymają postęp.
(() => {
const r = String.raw;
BAZA.dodajDzial({
  id: 'an-pochodne', przedmiot: 'an',
  zrodlo: 'Zakres: lista AM1 6, typy z egzaminu 2026 (zad. 1 i 3) i poprawki',
  teoria: [
    r`Pochodna złożenia: różniczkujesz funkcję zewnętrzną, środek przepisujesz, a potem mnożysz przez pochodną środka: $$\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$$`,
    r`Iloczyn i iloraz: $$(uv)'=u'v+uv'\qquad \left(\frac{u}{v}\right)'=\frac{u'v-uv'}{v^2}$$`,
    r`Wzory, które wracają na egzaminie: $$(a^x)'=a^x\ln a\qquad (\ln x)'=\frac1x$$ $$(\operatorname{tg}x)'=\frac{1}{\cos^2x}\qquad (\operatorname{ctg}x)'=-\frac{1}{\sin^2x}$$ $$(\operatorname{arctg}x)'=\frac{1}{1+x^2}\qquad (\sqrt{x})'=\frac{1}{2\sqrt{x}}$$`,
    r`Reguła de l’Hospitala: jeśli $\frac{f}{g}$ daje $\left[\frac00\right]$ albo $\left[\frac{\infty}{\infty}\right]$ i istnieje granica $\frac{f'}{g'}$, to $$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)}$$`
  ],
  metody: [
    { nazwa: 'Pochodna złożenia', kroki: [
      'Rozbij sumę na składniki. Każdy licz osobno.',
      'W składniku nazwij warstwy od zewnątrz, np. potęga → logarytm → sinus → 2x.',
      'Zdejmuj po jednej warstwie. Środek przepisuj bez zmian, na końcu mnóż przez pochodną kolejnej warstwy.',
      'Jeśli widzisz iloczyn lub iloraz, najpierw wzór na iloczyn lub iloraz, dopiero w nim złożenia.' ] },
    { nazwa: 'Granica z de l’Hospitala', kroki: [
      r`Podstaw $x_0$ i zapisz typ. Reguła działa tylko dla $\left[\frac00\right]$ i $\left[\frac{\infty}{\infty}\right]$.`,
      'Policz osobno pochodną licznika i osobno pochodną mianownika.',
      'Podstaw jeszcze raz. Dalej typ nieoznaczony: powtórz. Liczba: koniec.',
      r`Typ $[0\cdot\infty]$: przerzuć jeden czynnik do mianownika. Typ $[1^\infty]$: policz granicę logarytmu, wynik to $e$ do tej granicy.` ] }
  ],
  pulapki: [
    r`Zgubiona pochodna środka: $(\cos 2x)'=-2\sin 2x$, a nie $-\sin 2x$.`,
    r`$(5^x)'=5^x\ln 5$, a nie $x\cdot5^{x-1}$.`,
    r`De l’Hospital to nie pochodna ilorazu. Licznik i mianownik różniczkujesz osobno.`,
    r`Reguła użyta bez sprawdzenia typu daje zły wynik, choć rachunki są poprawne.`
  ],
  zadania: [
  { id: 'an-poch-01', typ: 'pochodna', poziom: 1, polecenie: 'Oblicz pochodną funkcji.', wzor: r`f(x)=\cos^3(2x)`,
    spr: { rodzaj: 'pochodna', f: 'cos(2*x)^3' }, punkty: [0.3,0.7,1.1,2.0,2.9],
    odp: '-6cos(2x)^2*sin(2x)', odpTex: r`-6\cos^2(2x)\sin(2x)`,
    wskazowka: r`Trzy warstwy: potęga trzecia, cosinus, $2x$.`,
    kroki: [
      { t: r`Potęga na zewnątrz: $3\cos^2(2x)\cdot\big(\cos(2x)\big)'$.` },
      { t: r`Cosinus i środek: $\big(\cos(2x)\big)'=-\sin(2x)\cdot 2$.`, spr: '3*cos(2*x)^2*(-sin(2*x)*2)' },
      { t: r`Razem: $f'(x)=-6\cos^2(2x)\sin(2x)$.`, spr: '-6*cos(2*x)^2*sin(2*x)' } ] },
  { id: 'an-poch-02', typ: 'pochodna', poziom: 2, polecenie: 'Oblicz pochodną funkcji.', wzor: r`f(x)=\ln^2(\sin 2x)+\sqrt{x^2+1}`,
    spr: { rodzaj: 'pochodna', f: 'ln(sin(2*x))^2+sqrt(x^2+1)' }, punkty: [0.2,0.5,0.9,1.2,1.4],
    odp: '4ln(sin(2x))ctg(2x)+x/sqrt(x^2+1)', odpTex: r`4\ln(\sin 2x)\operatorname{ctg}2x+\frac{x}{\sqrt{x^2+1}}`,
    wskazowka: r`Dwa składniki osobno. W pierwszym cztery warstwy: kwadrat, logarytm, sinus, $2x$.`,
    kroki: [
      { t: r`Pierwszy składnik: $2\ln(\sin2x)\cdot\frac{1}{\sin2x}\cdot\cos2x\cdot2=4\ln(\sin2x)\operatorname{ctg}2x$.` },
      { t: r`Drugi składnik: $\frac{1}{2\sqrt{x^2+1}}\cdot2x=\frac{x}{\sqrt{x^2+1}}$.`, spr: '2*ln(sin(2*x))/sin(2*x)*cos(2*x)*2+2*x/(2*sqrt(x^2+1))' },
      { t: r`Suma: $f'(x)=4\ln(\sin2x)\operatorname{ctg}2x+\frac{x}{\sqrt{x^2+1}}$.`, spr: '4*ln(sin(2*x))*cot(2*x)+x/sqrt(x^2+1)' } ] },
  { id: 'an-poch-03', typ: 'pochodna', poziom: 2, polecenie: 'Oblicz pochodną funkcji.', wzor: r`f(x)=x^2e^{\cos 4x}`,
    spr: { rodzaj: 'pochodna', f: 'x^2*exp(cos(4*x))' }, punkty: [0.3,0.8,1.3,2.1,-1.7],
    odp: '2x*e^(cos(4x))-4x^2*sin(4x)*e^(cos(4x))', odpTex: r`2xe^{\cos4x}\,(1-2x\sin4x)`,
    wskazowka: r`Na wierzchu jest iloczyn $x^2\cdot e^{\cos4x}$. Złożenie siedzi dopiero w drugim czynniku.`,
    kroki: [
      { t: r`Iloczyn: $(x^2)'e^{\cos4x}+x^2\left(e^{\cos4x}\right)'$.` },
      { t: r`$\left(e^{\cos4x}\right)'=e^{\cos4x}\cdot(-\sin4x)\cdot4$.`, spr: '2*x*exp(cos(4*x))+x^2*exp(cos(4*x))*(-sin(4*x))*4' },
      { t: r`Wyłącz wspólny czynnik: $f'(x)=2xe^{\cos4x}(1-2x\sin4x)$.`, spr: '2*x*exp(cos(4*x))*(1-2*x*sin(4*x))' } ] },
  { id: 'an-poch-04', typ: 'pochodna', poziom: 1, polecenie: 'Oblicz pochodną funkcji.', wzor: r`f(x)=5^x\operatorname{arctg}x`,
    spr: { rodzaj: 'pochodna', f: '5^x*atan(x)' }, punkty: [0.3,1.1,-0.8,1.9,-1.4],
    odp: '5^x*ln(5)*arctg(x)+5^x/(1+x^2)', odpTex: r`5^x\left(\ln5\cdot\operatorname{arctg}x+\frac{1}{1+x^2}\right)`,
    wskazowka: r`Iloczyn. Pamiętaj, skąd bierze się $\ln 5$.`,
    kroki: [
      { t: r`$(5^x)'=5^x\ln5$ oraz $(\operatorname{arctg}x)'=\frac{1}{1+x^2}$.` },
      { t: r`Ze wzoru na iloczyn: $5^x\ln5\cdot\operatorname{arctg}x+5^x\cdot\frac{1}{1+x^2}$.`, spr: '5^x*ln(5)*atan(x)+5^x/(1+x^2)' },
      { t: r`Po wyłączeniu $5^x$: $f'(x)=5^x\left(\ln5\cdot\operatorname{arctg}x+\frac{1}{1+x^2}\right)$.`, spr: '5^x*(ln(5)*atan(x)+1/(1+x^2))' } ] },
  { id: 'an-poch-05', typ: 'pochodna', poziom: 2, polecenie: 'Oblicz pochodną funkcji i uprość wynik.', wzor: r`f(x)=\frac{\ln(3x)}{x^2}`,
    spr: { rodzaj: 'pochodna', f: 'ln(3*x)/x^2' }, punkty: [0.4,0.9,1.6,2.5,3.7],
    odp: '(1-2ln(3x))/x^3', odpTex: r`\frac{1-2\ln(3x)}{x^3}`,
    wskazowka: r`Wzór na iloraz. $(\ln 3x)'$ to $\frac1x$, bo trójka się skraca.`,
    kroki: [
      { t: r`$(\ln3x)'=\frac{1}{3x}\cdot3=\frac1x$.` },
      { t: r`Iloraz: $\frac{\frac1x\cdot x^2-\ln(3x)\cdot2x}{x^4}=\frac{x-2x\ln(3x)}{x^4}$.`, spr: '(x-2*x*ln(3*x))/x^4' },
      { t: r`Skróć przez $x$: $f'(x)=\frac{1-2\ln(3x)}{x^3}$.`, spr: '(1-2*ln(3*x))/x^3' } ] },

  { id: 'an-hosp-01', typ: 'hospital', poziom: 1, polecenie: 'Oblicz granicę.', wzor: r`\lim_{x\to0}\frac{e^{5x}-\cos x}{\sin 3x}`,
    spr: { rodzaj: 'granica', f: '(exp(5*x)-cos(x))/sin(3*x)', x0: '0' },
    odp: '5/3', odpTex: r`\frac53`,
    wskazowka: r`Podstaw $x=0$: licznik $1-1$, mianownik $0$. Jaki to typ?`,
    kroki: [
      { t: r`Typ $\left[\frac00\right]$, reguła działa.` },
      { t: r`Pochodne osobno: $\lim\limits_{x\to0}\frac{5e^{5x}+\sin x}{3\cos3x}$.`, spr: '(5*exp(5*x)+sin(x))/(3*cos(3*x))' },
      { t: r`Podstawienie: $\frac{5\cdot1+0}{3\cdot1}=\frac53$.` } ] },
  { id: 'an-hosp-02', typ: 'hospital', poziom: 2, polecenie: 'Oblicz granicę.', wzor: r`\lim_{x\to2}\frac{\ln(x^2-3)}{\sin(x^2+x-6)}`,
    spr: { rodzaj: 'granica', f: 'ln(x^2-3)/sin(x^2+x-6)', x0: '2' },
    odp: '4/5', odpTex: r`\frac45`,
    wskazowka: r`$\ln1=0$ i $\sin0=0$. Przy różniczkowaniu nie zgub pochodnych środka.`,
    kroki: [
      { t: r`Dla $x=2$: $\frac{\ln1}{\sin0}$, typ $\left[\frac00\right]$.` },
      { t: r`Pochodne osobno: $\lim\limits_{x\to2}\frac{\frac{2x}{x^2-3}}{\cos(x^2+x-6)\cdot(2x+1)}$.`, spr: '(2*x/(x^2-3))/(cos(x^2+x-6)*(2*x+1))' },
      { t: r`Podstawienie: $\frac{\frac{4}{1}}{1\cdot5}=\frac45$.` } ] },
  { id: 'an-hosp-03', typ: 'hospital', poziom: 2, polecenie: 'Oblicz granicę.', wzor: r`\lim_{x\to0}\frac{1-\cos3x}{x\sin2x}`,
    spr: { rodzaj: 'granica', f: '(1-cos(3*x))/(x*sin(2*x))', x0: '0' },
    odp: '9/4', odpTex: r`\frac94`,
    wskazowka: r`Jedno zastosowanie reguły nie wystarczy. Mianownik to iloczyn.`,
    kroki: [
      { t: r`Typ $\left[\frac00\right]$. Pierwszy raz: $\lim\limits_{x\to0}\frac{3\sin3x}{\sin2x+2x\cos2x}$.`, spr: '3*sin(3*x)/(sin(2*x)+2*x*cos(2*x))' },
      { t: r`Znowu $\left[\frac00\right]$. Drugi raz: $\lim\limits_{x\to0}\frac{9\cos3x}{4\cos2x-4x\sin2x}$.`, spr: '9*cos(3*x)/(4*cos(2*x)-4*x*sin(2*x))' },
      { t: r`Podstawienie: $\frac{9}{4-0}=\frac94$.` } ] },
  { id: 'an-hosp-04', typ: 'hospital', poziom: 2, polecenie: 'Oblicz granicę.', wzor: r`\lim_{x\to0^+}x^2\ln(3x)`,
    spr: { rodzaj: 'granica', f: 'x^2*ln(3*x)', x0: '0', strona: '+' },
    odp: '0', odpTex: r`0`,
    wskazowka: r`Typ $[0\cdot(-\infty)]$. Zapisz $x^2$ jako $\frac{1}{x^{-2}}$ i zrób z tego ułamek.`,
    kroki: [
      { t: r`$x^2\ln(3x)=\frac{\ln(3x)}{x^{-2}}$, typ $\left[\frac{-\infty}{\infty}\right]$.`, spr: 'ln(3*x)/x^(-2)' },
      { t: r`Pochodne osobno: $\lim\limits_{x\to0^+}\frac{\frac1x}{-2x^{-3}}$.`, spr: '(1/x)/(-2*x^(-3))' },
      { t: r`Uprość: $\lim\limits_{x\to0^+}\left(-\frac{x^2}{2}\right)=0$.`, spr: '-x^2/2' } ] },
  { id: 'an-hosp-05', typ: 'hospital', poziom: 3, polecenie: 'Oblicz granicę.', wzor: r`\lim_{x\to0}\left(\cos2x+3x\right)^{\frac1x}`,
    spr: { rodzaj: 'granica', f: '(cos(2*x)+3*x)^(1/x)', x0: '0' },
    odp: 'e^3', odpTex: r`e^3`,
    wskazowka: r`Typ $[1^\infty]$. Policz granicę wykładnika po zapisaniu $a^b=e^{b\ln a}$.`,
    kroki: [
      { t: r`$\left(\cos2x+3x\right)^{\frac1x}=e^{\frac{\ln(\cos2x+3x)}{x}}$.`, spr: 'exp(ln(cos(2*x)+3*x)/x)' },
      { t: r`Wykładnik ma typ $\left[\frac00\right]$. Po regule: $\lim\limits_{x\to0}\frac{-2\sin2x+3}{\cos2x+3x}=\frac{0+3}{1+0}=3$.`, spr: 'exp((-2*sin(2*x)+3)/(cos(2*x)+3*x))' },
      { t: r`Granica wyjściowa to $e^3$, a nie $3$.` } ] },
  { id: 'an-hosp-06', typ: 'hospital', poziom: 1, polecenie: 'Oblicz granicę.', wzor: r`\lim_{x\to0}\frac{x+\cos x}{e^x+\sin x}`,
    spr: { rodzaj: 'granica', f: '(x+cos(x))/(exp(x)+sin(x))', x0: '0' },
    odp: '1', odpTex: r`1`,
    wskazowka: r`Zanim zaczniesz różniczkować, podstaw $x=0$.`,
    kroki: [
      { t: r`Podstawienie: $\frac{0+1}{1+0}=1$. To zwykła liczba, nie symbol nieoznaczony.` },
      { t: r`Reguły de l’Hospitala nie wolno tu użyć. Dałaby $\frac{1-\sin0}{e^0+\cos0}=\frac12$, czyli zły wynik.` } ] }
  ]
});
})();
