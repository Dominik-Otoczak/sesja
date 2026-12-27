#!/usr/bin/env python3
"""Tworzy data/warianty.js: kolejne zadania typów z egzaminu z algebry i analizy, z rozwiązaniem krok po kroku.
Liczby są dobrane tak, żeby wynik był ładny. Wyniki sprawdza osobno tools/weryfikuj.py, licząc je od nowa z treści.
Nowe warianty dopisuj na końcu list. Kolejność nadaje id, a id trzyma postęp użytkowników."""
import json, pathlib
from sympy import *
x, y, z = symbols('x y z', real=True); p = Symbol('p'); I_ = I
K = pathlib.Path(__file__).resolve().parent.parent
D, LICZ = {}, {}
def L(e): return latex(e, ln_notation=True).replace(r'\operatorname{atan}', r'\arctan')
def S(e):
    s = str(e).replace('**', '^').replace('log(', 'ln(').replace('exp(', 'e^(').replace('atan(', 'arctg(')
    return s.replace('I', 'i').replace('E', 'e')
def zad(dzial, skrot, typ, poziom, polecenie, wzor, odp, odpTex, spr, wsk, kroki, **r):
    LICZ[skrot] = LICZ.get(skrot, 0) + 1
    if isinstance(odp, (list, tuple)): odp = '; '.join(S(e) for e in odp)
    elif not isinstance(odp, str): odp = S(odp)
    D.setdefault(dzial, []).append({'id': f'w-{skrot}-{LICZ[skrot]:02d}', 'typ': typ, 'poziom': poziom, 'polecenie': polecenie, **({'wzor': wzor} if wzor else {}), **r,
        'odp': odp, 'odpTex': odpTex, 'spr': spr if isinstance(spr, dict) else {'py': spr}, 'wskazowka': wsk, 'kroki': kroki})
def T(t, py): return {'t': t, 'py': py}
def zn(k): return f'+{k}' if k > 0 else f'{k}' if k < 0 else ''
def lin(ks, vs, w=''):
    s = ''
    for k, v in zip(ks, vs):
        if k: s += ('+' if k > 0 and s else '') + ('' if k == 1 and v else '-' if k == -1 and v else str(k)) + v
    return s or '0'
def wiel(ks): n = len(ks) - 1; return lin(ks, [('' if n == i else 'x' if n - i == 1 else f'x^{n - i}') for i in range(n + 1)])
def mac(M): return r'\begin{bmatrix}' + r'\\'.join('&'.join(L(e) for e in M.row(i)) for i in range(M.rows)) + r'\end{bmatrix}'
def wek(v): return '[' + ','.join(L(e) for e in v) + ']'
def pkt(v): return '(' + ','.join(L(e).replace(' ', '') for e in v) + ')'
def m_(v): return 'Matrix([' + ','.join(str(e) for e in v) + '])'
def zesp(c): return L(c)
def naw(k): return f'({L(k)})' if k < 0 else L(k)

# ---------- algebra ----------
for c, n in [(1 - I, 12), (1 + I, 11), (sqrt(3) - I, 8), (-1 - I, 10), (1 + sqrt(3) * I, 7), (-sqrt(3) + I, 6), (1 - sqrt(3) * I, 9)]:
    m, f = simplify(Abs(c)), arg(c); f = f + 2 * pi if f < 0 else f; w = expand(c**n); g = (f * n) % (2 * pi)
    re_, im_ = c.as_real_imag(); t = L(re_) + ('+' if im_ > 0 else '-') + ('' if abs(im_) == 1 else L(abs(im_))) + 'i'
    zad('alg-zespolone', 'pot', 'potega-C', 2, 'Oblicz. Wynik podaj w postaci algebraicznej.', f'({t})^{{{n}}}', w, L(w), 'expand(F)',
        'Zapisz liczbę w postaci trygonometrycznej i użyj wzoru de Moivre’a.',
        [f'Moduł: $|z|={L(m)}$, kąt: $\\varphi={L(f)}$.', f'Moduł potęgi: $\\left({L(m)}\\right)^{{{n}}}={L(simplify(m**n))}$.', f'Kąt potęgi: ${n}\\cdot{L(f)}={L(f * n)}$, po odjęciu pełnych obrotów ${L(g)}$.',
         f'${L(simplify(m**n))}\\left(\\cos {L(g)}+i\\sin {L(g)}\\right)={L(w)}$.'])
for w, n in [(-8, 3), (-4, 4), (-27 * I, 3), (81, 4), (-8 * I, 3), (-64, 6)]:
    w = sympify(w); m, f = Abs(w), arg(w); f = f + 2 * pi if f < 0 else f; q = root(m, n); ks = [(f + 2 * pi * k) / n for k in range(n)]
    o = [expand(q * (cos(a) + I * sin(a))) for a in ks]
    zad('alg-zespolone', 'pie', 'pierwiastki-C', 2, 'Oblicz w zbiorze liczb zespolonych. Podaj wszystkie wartości w postaci algebraicznej.', f'\\sqrt[{n}]{{{L(w)}}}', o, r',\quad '.join(L(e) for e in o), f'solveC(x**{n}-({w}))',
        f'Wartości jest {n}. Leżą na okręgu co ${L(2 * pi / n)}$.', [f'Moduł liczby: ${L(m)}$, więc moduł każdego pierwiastka to $\\sqrt[{n}]{{{L(m)}}}={L(q)}$.', f'Kąt liczby: ${L(f)}$. Kąty pierwiastków: ${", ".join(L(a) for a in ks)}$.', f'Podstaw do ${L(q)}(\\cos\\alpha+i\\sin\\alpha)$: ${", ".join(L(e) for e in o)}$.'], typOdp='zbior')
for a, b in [(2, 1), (2, -1), (3, 2), (1, 4), (4, -1)]:
    w = expand((a + b * I)**2); o = [a + b * I, -a - b * I]; u, v = w.as_real_imag()
    zad('alg-zespolone', 'kwa', 'pierwiastki-C', 1, 'Oblicz w zbiorze liczb zespolonych. Podaj wszystkie wartości w postaci algebraicznej.', f'\\sqrt{{{L(w)}}}', o, r',\quad '.join(L(e) for e in o), f'solveC(x**2-({w}))',
        r'Szukaj $a+bi$ takiego, że $(a+bi)^2$ daje liczbę pod pierwiastkiem.', [f'Porównaj części: $a^2-b^2={u}$ oraz $2ab={v}$.', f'Moduł: $a^2+b^2=\\sqrt{{{u**2}+{v**2}}}={a*a+b*b}$. Dodaj do pierwszego równania: $2a^2={2*a*a}$.', T(f'$a=\\pm{a}$, a $b$ wynika z $2ab={v}$. Wynik: $\\pm({L(a + b * I)})$.', f'expand(({a}+{b}*I)**2)=={w}')], typOdp='zbior')
for r1, r2 in [(2 + I, 1 - I), (3 * I, 2 - I), (1 + 2 * I, 1 - 3 * I), (-1 + I, 3 + I), (2 + 3 * I, -I), (4 - I, 1 + 2 * I)]:
    s, q = expand(r1 + r2), expand(r1 * r2); d = expand((r1 - r2)**2); sg = expand(-s); B = L(sg); qq = L(q)
    if sg.as_real_imag()[0] != 0 and sg.as_real_imag()[1] != 0: wz = f'x^2+({B})x'
    else: wz = 'x^2' + ('' if B.startswith('-') else '+') + B + ' x'
    zad('alg-zespolone', 'row', 'rownanie-C', 2, 'Rozwiąż równanie w zbiorze liczb zespolonych.', wz + ('' if qq.startswith('-') else '+') + qq + '=0', [r1, r2], f'x_1={L(r1)},\\quad x_2={L(r2)}', 'solveC(F)',
        r'Policz $\Delta=b^2-4ac$, a potem jej pierwiastek w postaci $a+bi$.', [T(f'$\\Delta=\\left({B}\\right)^2-4\\left({qq}\\right)={L(d)}$.', f'expand(({sg})**2-4*({q}))=={d}'), T(f'$\\sqrt\\Delta=\\pm\\left({L(expand(r1 - r2))}\\right)$.', f'expand(({expand(r1 - r2)})**2)=={d}'), f'$x=\\frac{{-b\\pm\\sqrt\\Delta}}2$: ${L(r1)}$ oraz ${L(r2)}$.'], typOdp='zbior')
for (a, b), r, s in [((2, 1), 1, -3), ((1, 3), -1, 2), ((-1, 1), 3, 1), ((-2, 1), 1, 4), ((3, 1), -2, 1)]:
    kw = Poly(x**2 - 2 * a * x + a * a + b * b, x); dr = Poly((x - r) * (x - s), x); w = (kw * dr).all_coeffs(); c = a + b * I; o = [conjugate(c), Integer(r), Integer(s)]
    zad('alg-wielomiany', 'wie', 'wielomian', 2, f'Wyznacz pozostałe pierwiastki równania, wiedząc, że jednym z nich jest ${L(c)}$.', wiel(w) + '=0', o, r',\quad '.join(L(e) for e in o), f'[s for s in solveC(F) if not rowne(s,{c})]',
        'Współczynniki są rzeczywiste, więc liczba sprzężona też jest pierwiastkiem.', [f'Drugi pierwiastek: ${L(conjugate(c))}$. Razem dają czynnik ${wiel(kw.all_coeffs())}$.', T(f'Dzielenie wielomianu przez ten czynnik daje ${wiel(dr.all_coeffs())}$.', f'expand(({kw.as_expr()})*({dr.as_expr()})-F)==0'), f'Pierwiastki ilorazu: ${r}$ i ${s}$.'], typOdp='zbior')
def ulam(f): n_, d_ = fraction(together(f)); return f'\\frac{{{wiel(Poly(expand(n_), x).all_coeffs())}}}{{{wiel(Poly(expand(d_), x).all_coeffs())}}}'
def cz(r): return f'x{zn(-r)}'
for r, q, A, B, C in [(2, 1, 1, 2, -3), (-1, 4, 2, -1, 3), (1, 3, 3, 1, 2), (-2, 2, -1, 3, 1)]:
    f = A / (x - r) + (B * x + C) / (x**2 + q); n_ = expand(A * (x**2 + q) + (B * x + C) * (x - r)); k = Poly(n_, x).all_coeffs(); k = [0] * (3 - len(k)) + k
    zad('alg-wielomiany', 'ula', 'ulamki', 2, f'Rozłóż funkcję na ułamki proste $\\frac{{A}}{{{cz(r)}}}+\\frac{{Bx+C}}{{x^2+{q}}}$. Podaj kolejno $A;\\ B;\\ C$.', ulam(f), [Integer(A), Integer(B), Integer(C)], f'A={A},\\ B={B},\\ C={C}', f'wsp(F, a/(x-({r}))+(b*x+c)/(x**2+{q}))',
        f'Pomnóż przez mianownik i podstaw $x={r}$. Od razu masz $A$.', [f'${wiel(k)}=A(x^2+{q})+(Bx+C)({cz(r)})$.', f'$x={r}$: ${n_.subs(x, r)}={r*r+q}A$, więc $A={A}$.', f'Przy $x^2$: ${k[0]}=A+B$, więc $B={B}$.', f'Wyraz wolny: ${k[2]}={'' if q == 1 else q}A{zn(-r)}C$, więc $C={C}$.'], typOdp='wektor')
for (r, s, t), (A, B, C) in [((0, 1, -1), (2, 1, -3)), ((1, 2, -1), (1, 3, -2)), ((0, 2, -3), (-1, 2, 1))]:
    f = A / (x - r) + B / (x - s) + C / (x - t); n_ = numer(together(f)); n_ = expand(A * (x - s) * (x - t) + B * (x - r) * (x - t) + C * (x - r) * (x - s))
    M = '\\frac{A}{%s}+\\frac{B}{%s}+\\frac{C}{%s}' % tuple(cz(q) for q in (r, s, t))
    zad('alg-wielomiany', 'ulb', 'ulamki', 1, f'Rozłóż funkcję na ułamki proste ${M}$. Podaj kolejno $A;\\ B;\\ C$.', ulam(n_ / ((x - r) * (x - s) * (x - t))), [Integer(A), Integer(B), Integer(C)], f'A={A},\\ B={B},\\ C={C}', f'wsp(F, a/(x-({r}))+b/(x-({s}))+c/(x-({t})))',
        'Po pomnożeniu przez mianownik podstawiaj po kolei jego miejsca zerowe.', [f'Licznik oznacz przez $L(x)={wiel(Poly(n_, x).all_coeffs())}$.'] + [f'$x={q}$: $L({q})={n_.subs(x, q)}$, a iloczyn pozostałych czynników to ${expand((q-u)*(q-v))}$, więc ${N_}={W}$.' for q, u, v, N_, W in ((r, s, t, 'A', A), (s, r, t, 'B', B), (t, r, s, 'C', C))], typOdp='wektor')
for A, X in [(Matrix([[1, 1, 2], [2, 1, 1], [1, 2, 4]]), [2, -1, 1]), (Matrix([[2, 1, 1], [1, 1, 0], [3, 1, 1]]), [1, 3, -2]), (Matrix([[1, 0, 2], [2, 1, 3], [1, 1, 2]]), [-1, 2, 3]), (Matrix([[1, 2, 0], [0, 1, 1], [2, 5, 2]]), [3, -1, 2])]:
    X = Matrix(X); B = A * X; d = A.det()
    zad('alg-macierze', 'mac', 'macierzowe', 2, 'Rozwiąż równanie. Podaj elementy kolumny $X$ od góry.', mac(A) + 'X=' + mac(B), list(X), 'X=' + mac(X), 'list(M[0].inv()*M[1])', r'$X=A^{-1}B$. Zamiast odwracać, możesz rozwiązać układ trzech równań.',
        [T(f'$\\det A={d}$, więc macierz odwrotna istnieje.', f'M[0].det()=={d}'), T(f'$A^{{-1}}={mac(A.inv())}$.', f'M[0].inv()==Matrix({A.inv().tolist()})'), f'$X=A^{{-1}}B={mac(X)}$. Sprawdź, mnożąc $AX$.'], typOdp='wektor')
for A, X in [(Matrix([[2, 1], [5, 3]]), Matrix([[1, -2], [0, 3]])), (Matrix([[1, 2], [3, 5]]), Matrix([[2, 1], [-1, 4]]))]:
    B = X * A
    zad('alg-macierze', 'mab', 'macierzowe', 2, 'Wyznacz macierz $X$. Podaj jej elementy wierszami, od lewej.', 'X' + mac(A) + '=' + mac(B), list(X), 'X=' + mac(X), 'list(M[1]*M[0].inv())', r'Macierz $A$ stoi po prawej, więc mnożysz przez $A^{-1}$ też z prawej: $X=BA^{-1}$.',
        [T(f'$\\det A={A.det()}$, $A^{{-1}}={mac(A.inv())}$.', f'M[0].inv()==Matrix({A.inv().tolist()})'), f'$X=BA^{{-1}}={mac(X)}$.', 'Kolejność ma znaczenie: $A^{-1}B$ to zwykle inna macierz.'], typOdp='wektor')
for A, w in [(Matrix([[1, 2, 0, 3], [2, 1, 4, 1], [0, 3, 0, 0], [1, 1, 2, 5]]), 2), (Matrix([[2, 1, 3, 1], [0, 0, 2, 0], [1, 4, 1, 3], [2, 1, 5, 2]]), 1), (Matrix([[1, 0, 2, 1], [3, 1, 0, 2], [0, 0, 0, -2], [2, 5, 1, 4]]), 2), (Matrix([[4, 0, 0, 0], [2, 1, 3, 1], [1, 2, 1, 1], [5, 1, 0, 2]]), 0)]:
    k = [i for i in range(4) if A[w, i]][0]; mi = A.minor_submatrix(w, k); s = (-1)**(w + k)
    zad('alg-wyznaczniki', 'wyz', 'wyznacznik', 2, 'Oblicz wyznacznik macierzy.', mac(A), A.det(), L(A.det()), 'M[0].det()', f'W wierszu {w + 1} jest tylko jeden element różny od zera. Rozwiń względem niego.',
        [f'Znak: $(-1)^{{{w + 1}+{k + 1}}}={s}$. Element: ${A[w, k]}$.', T(f'Po skreśleniu wiersza {w + 1} i kolumny {k + 1}: $\\det{mac(mi)}={mi.det()}$.', f'Matrix({mi.tolist()}).det()=={mi.det()}'), f'$\\det A={s}\\cdot{naw(A[w, k])}\\cdot{naw(mi.det())}={A.det()}$.'])
for A in [Matrix([[1, 2, 3], [2, -1, 1], [3, 1, -2]]), Matrix([[3, 0, 2], [1, 4, -1], [2, 1, 5]])]:
    a = list(A); pl = [a[0]*a[4]*a[8], a[1]*a[5]*a[6], a[2]*a[3]*a[7]]; mn = [a[2]*a[4]*a[6], a[0]*a[5]*a[7], a[1]*a[3]*a[8]]
    zad('alg-wyznaczniki', 'sar', 'wyznacznik', 1, 'Oblicz wyznacznik macierzy.', mac(A), A.det(), L(A.det()), 'M[0].det()', 'Reguła Sarrusa: trzy iloczyny z plusem i trzy z minusem.', [f'Z plusem: ${"+".join(naw(e) for e in pl)}={sum(pl)}$.', f'Z minusem: ${"+".join(naw(e) for e in mn)}={sum(mn)}$.', f'${sum(pl)}-{naw(sum(mn))}={A.det()}$.'])
for A, X in [(Matrix([[1, 1, 1], [2, -1, 1], [1, 2, -1]]), [1, 2, 3]), (Matrix([[2, 1, -1], [1, -1, 2], [3, 2, 1]]), [2, -1, 1]), (Matrix([[1, -2, 1], [2, 1, 3], [3, -1, 1]]), [-1, 1, 2]), (Matrix([[1, 3, -1], [2, -1, 1], [1, 1, 2]]), [3, 0, -2]), (Matrix([[3, 1, 2], [1, 2, -1], [2, -1, 1]]), [1, -2, 2])]:
    X = Matrix(X); B = A * X; d = A.det(); W = []
    for j in range(3): Q = A.copy(); Q[:, j] = B; W.append(Q.det())
    zad('alg-uklady', 'ukl', 'uklad', 1, r'Rozwiąż układ równań. Podaj $x;\ y;\ z$.', r'\begin{cases}' + r'\\'.join(lin(list(A.row(i)), 'xyz') + f'={B[i]}' for i in range(3)) + r'\end{cases}', list(X), f'x={X[0]},\\ y={X[1]},\\ z={X[2]}', 'uklad(E)', 'Możesz użyć wzorów Cramera albo eliminacji Gaussa.',
        [T(f'Wyznacznik główny: $W={d}\\ne0$, więc rozwiązanie jest jedno.', f'linear_eq_to_matrix(E,[x,y,z])[0].det()=={d}'), f'Kolumnę danej niewiadomej zastąp wyrazami wolnymi: $W_x={W[0]}$, $W_y={W[1]}$, $W_z={W[2]}$.', f'$x=\\frac{{{W[0]}}}{{{d}}}={X[0]}$, $y=\\frac{{{W[1]}}}{{{d}}}={X[1]}$, $z=\\frac{{{W[2]}}}{{{d}}}={X[2]}$.'], typOdp='wektor')
def pk(k, v):
    if k == p: return 'p' + v
    return lin([k], [v]) if k else ''
for A in [Matrix([[1, 1, 1], [1, p, 2], [1, 2, p]]), Matrix([[p, 1, 2], [1, p, 2], [1, 1, 1]]), Matrix([[p, 2, 0], [1, p, 1], [0, 1, 1]]), Matrix([[1, p, 0], [p, 4, 1], [0, 0, 1]]), Matrix([[p, 1, 1], [0, p, -2], [1, 0, 1]])]:
    d = expand(A.det()); o = sorted(set(solve(d, p))); assert all(e.is_integer for e in o) and len(o) > 1, (A, o)
    rows = [''.join(('+' if j and s and not s.startswith('-') and any(A[i, q] for q in range(j)) else '') + s for j, s in enumerate(pk(A[i, j], 'xyz'[j]) for j in range(3))) + '=0' for i in range(3)]
    zad('alg-uklady', 'par', 'parametr', 2, 'Wyznacz wszystkie wartości $p$, dla których układ ma rozwiązanie niezerowe.', r'\begin{cases}' + r'\\'.join(rows) + r'\end{cases}', o, r'\ \text{lub}\ '.join(f'p={L(e)}' for e in o), 'solve(linear_eq_to_matrix(E,[x,y,z])[0].det(),p)', r'Układ jednorodny ma niezerowe rozwiązanie, gdy $\det A=0$.',
        [T(f'$\\det A={L(d)}$.', f'expand(linear_eq_to_matrix(E,[x,y,z])[0].det()-({d}))==0'), f'Rozkład na czynniki: ${L(factor(d))}$.', f'Wyznacznik jest zerem dla ${", ".join(f"p={L(e)}" for e in o)}$.'], typOdp='zbior')
for A in [Matrix([[4, 1], [2, 3]]), Matrix([[1, 3], [4, 2]]), Matrix([[5, -2], [4, -1]]), Matrix([[2, 0, 0], [1, 3, 1], [0, 2, 2]]), Matrix([[1, 2, 0], [2, 1, 0], [3, 1, 4]])]:
    ev = A.eigenvects(); o = [e[0] for e in ev]; l = Symbol('lambda'); ch = factor((A - l * eye(A.rows)).det())
    kr = [f'Równanie charakterystyczne: ${L(ch)}=0$.']
    for e, _, vs in ev:
        v = vs[0] * ilcm(*[denom(q) for q in vs[0]]); kr.append(T(f'$\\lambda={e}$: wektory własne $t{wek(v)}$, $t\\ne0$.', f'M[0]*{m_(v)}=={e}*{m_(v)}'))
    zad('alg-wlasne', 'wla', 'wlasne', 1 if A.rows == 2 else 2, 'Znajdź wartości własne macierzy. Na kartce wyznacz też wektory własne.', mac(A), o, r',\ '.join(f'\\lambda_{i + 1}={e}' for i, e in enumerate(o)), 'list(M[0].eigenvals())',
        f'Ślad to ${A.trace()}$, wyznacznik to ${A.det()}$.' if A.rows == 2 else 'Rozwiń wyznacznik względem wiersza lub kolumny z dwoma zerami.', kr, typOdp='zbior')
for A, n in [(Matrix([[4, 1], [2, 3]]), 4), (Matrix([[1, 3], [4, 2]]), 3), (Matrix([[0, 1], [2, 1]]), 9), (Matrix([[3, 2], [2, 3]]), 4), (Matrix([[5, -2], [4, -1]]), 5)]:
    e = sorted(A.eigenvals()); s = (A**n).trace(); l = Symbol('lambda')
    zad('alg-diag', 'sla', 'slad', 2, 'Wyznacz ślad macierzy.', mac(A) + f'^{{{n}}}', s, f'{naw(e[1])}^{{{n}}}+{naw(e[0])}^{{{n}}}={s}', f'(M[0]**{n}).trace()', 'Ślad potęgi to suma potęg wartości własnych. Nie musisz podnosić macierzy do potęgi.',
        [f'$\\lambda^2{zn(-A.trace())}\\lambda{zn(A.det())}=0$, więc $\\lambda={e[1]}$ i $\\lambda={e[0]}$.', T(f'${naw(e[1])}^{{{n}}}+{naw(e[0])}^{{{n}}}={e[1]**n}{zn(e[0]**n)}={s}$.', f'({e[1]})**{n}+({e[0]})**{n}=={s}')])
for R, th, f in [(2, pi / 4, 3 * pi / 4), (4, pi / 6, pi / 3), (2 * sqrt(2), -pi / 4, pi / 6), (4, pi / 3, 5 * pi / 4), (4, -pi / 6, 5 * pi / 3), (2 * sqrt(2), pi / 6, 7 * pi / 4)]:
    P = [simplify(R * cos(th) * cos(f)), simplify(R * cos(th) * sin(f)), simplify(R * sin(th))]; r_ = simplify(R * cos(th)); cw = ['I', 'II', 'III', 'IV'][int(f / (pi / 2))]
    zad('alg-sferyczne', 'sfe', 'sferyczne', 2, r'Znajdź współrzędne sferyczne punktu. Podaj $R;\ \theta;\ \varphi$.', 'A=' + pkt(P), [R, th, f], f'R={L(sympify(R))},\\ \\theta={L(th)},\\ \\varphi={L(f)}', 'sfer(P[0])', f'Punkt $(x,y)$ leży w {cw} ćwiartce.',
        [f'$r=\\sqrt{{x^2+y^2}}={L(r_)}$, $R=\\sqrt{{r^2+z^2}}={L(sympify(R))}$.', f'$\\sin\\theta=\\frac zR={L(sin(th))}$, więc $\\theta={L(th)}$. Kąt liczysz od płaszczyzny OXY.', f'$\\cos\\varphi=\\frac xr={L(cos(f))}$, $\\sin\\varphi=\\frac yr={L(sin(f))}$, więc $\\varphi={L(f)}$.'], typOdp='wektor')
def V(*a): return Matrix(a)
for u, v in [((3, 1, -2), (1, 4, 2)), ((2, -1, 0), (1, 3, 5)), ((-1, 2, 2), (4, 0, 1)), ((1, 1, -3), (2, -2, 1))]:
    u, v = V(*u), V(*v); w = u.cross(v)
    zad('alg-wektory', 'wek', 'wektorowy', 1, 'Wyznacz iloczyn wektorowy wektorów (pierwszy razy drugi).', wek(u) + r',\ ' + wek(v), list(w), wek(w), 'list(P[0].cross(P[1]))', 'Środkowa współrzędna ma zmieniony znak.',
        [f'$i$: ${naw(u[1])}\\cdot{naw(v[2])}-{naw(u[2])}\\cdot{naw(v[1])}={w[0]}$.', f'$j$: $-\\big({naw(u[0])}\\cdot{naw(v[2])}-{naw(u[2])}\\cdot{naw(v[0])}\\big)={w[1]}$.', f'$k$: ${naw(u[0])}\\cdot{naw(v[1])}-{naw(u[1])}\\cdot{naw(v[0])}={w[2]}$.', T('Kontrola: iloczyn skalarny wyniku z pierwszym wektorem to 0.', f'P[0].dot({m_(w)})==0')], typOdp='wektor')
for A, B, C, G in [((1, 1, 0), (2, 3, 1), (0, 1, 2), (3, 1, 1)), ((0, 1, 1), (2, 1, 3), (1, 4, 1), (1, 0, 5)), ((2, 0, 1), (3, 2, 2), (1, 1, 4), (4, 0, 0)), ((-1, 0, 2), (1, 1, 2), (0, 3, 1), (2, 1, 5))]:
    A, B, C, G = map(lambda q: V(*q), (A, B, C, G)); M = Matrix.hstack(B - A, C - A, G - A).T; d = M.det()
    zad('alg-wektory', 'czw', 'czworoscian', 2, 'Oblicz objętość czworościanu o wierzchołkach A, B, C, D.', r'\begin{gathered}A=' + pkt(A) + r',\ B=' + pkt(B) + r'\\C=' + pkt(C) + r',\ D=' + pkt(G) + r'\end{gathered}', abs(d) / 6, L(abs(d) / 6), 'abs(Matrix.hstack(P[1]-P[0],P[2]-P[0],P[3]-P[0]).det())/6', 'Trzy wektory z punktu A, wyznacznik, dzielenie przez 6.',
        [f'$\\overrightarrow{{AB}}={wek(B - A)}$, $\\overrightarrow{{AC}}={wek(C - A)}$, $\\overrightarrow{{AD}}={wek(G - A)}$.', T(f'Wyznacznik z tych wektorów: ${d}$.', f'Matrix({M.tolist()}).det()=={d}'), f'$V=\\frac{{|{d}|}}6={L(abs(d) / 6)}$.'])
for n1, d1, n2, d2 in [((1, 1, 0), -2, (0, 1, 1), 3), ((1, 0, 1), 4, (1, 0, 0), -1), ((1, -1, 2), 5, (2, 1, 1), -4), ((2, 1, -2), 1, (1, 2, 2), 6), ((1, 1, 0), 1, (1, 2, 1), -3)]:
    a, b = V(*n1), V(*n2); s = a.dot(b); c = abs(s) / (a.norm() * b.norm()); k = acos(simplify(c))
    zad('alg-r3', 'kat', 'kat', 1, 'Oblicz kąt między płaszczyznami (w radianach).', lin(n1, 'xyz') + zn(d1) + r'=0\quad\text{i}\quad ' + lin(n2, 'xyz') + zn(d2) + '=0', k, L(k), 'acos(abs(PL[0].dot(PL[1]))/PL[0].norm()/PL[1].norm())', f'Kąt między płaszczyznami to kąt między ich wektorami normalnymi: ${wek(a)}$ i ${wek(b)}$.',
        [f'$n_1\\cdot n_2={s}$, $|n_1|={L(a.norm())}$, $|n_2|={L(b.norm())}$.', f'$\\cos\\varphi=\\frac{{|n_1\\cdot n_2|}}{{|n_1||n_2|}}={L(simplify(c))}$, więc $\\varphi={L(k)}$.'])
def prosta(P, v): return '='.join(f'\\frac{{{q}{zn(-a)}}}{{{b}}}' for q, a, b in zip('xyz', P, v))
for Q, P, v in [((3, 1, 2), (1, 0, 0), (1, 2, 2)), ((0, 2, 1), (1, 1, -1), (2, 1, -2)), ((4, -1, 0), (2, 0, 1), (1, 1, 1)), ((1, 5, 2), (0, 1, 1), (3, 4, 5))]:
    Q, P, v = V(*Q), V(*P), V(*v); w = (Q - P).cross(v); d = simplify(w.norm() / v.norm())
    zad('alg-r3', 'pro', 'punkt-prosta', 2, f'Wyznacz odległość punktu ${pkt(Q)}$ od prostej.', prosta(P, v), d, L(d), '(P[0]-L[0][0]).cross(L[0][1]).norm()/L[0][1].norm()', f'$P_0={pkt(P)}$, $v={wek(v)}$. Wzór: $d=\\frac{{|\\overrightarrow{{P_0P}}\\times v|}}{{|v|}}$.',
        [f'$\\overrightarrow{{P_0P}}={wek(Q - P)}$.', T(f'${wek(Q - P)}\\times{wek(v)}={wek(w)}$, długość ${L(w.norm())}$.', f'{m_(Q - P)}.cross({m_(v)})=={m_(w)}'), f'$|v|={L(v.norm())}$, więc $d={L(d)}$.'])
for P, v, Q, u in [((1, 0, 2), (1, 1, 1), (0, 1, 1), (2, 1, 3)), ((0, 1, 1), (1, 2, 1), (3, 0, 2), (1, -1, 2)), ((2, 1, 0), (2, 1, 1), (1, -1, 3), (1, 1, 2)), ((-1, 0, 1), (1, 2, 2), (2, 1, 1), (2, 1, 3))]:
    P, v, Q, u = V(*P), V(*v), V(*Q), V(*u); n = v.cross(u); s = (Q - P).dot(n); d = simplify(abs(s) / n.norm()); assert s
    zad('alg-r3', 'sko', 'skosne', 3, 'Wyznacz odległość prostych skośnych.', r'\begin{gathered}' + prosta(P, v) + r'\\' + prosta(Q, u) + r'\end{gathered}', d, L(d), 'skosne(L)', f'$P_1={pkt(P)}$, $P_2={pkt(Q)}$. Wzór: $d=\\frac{{|\\overrightarrow{{P_1P_2}}\\cdot(v_1\\times v_2)|}}{{|v_1\\times v_2|}}$.',
        [T(f'$v_1\\times v_2={wek(n)}$, długość ${L(n.norm())}$.', f'L[0][1].cross(L[1][1])=={m_(n)}'), T(f'$\\overrightarrow{{P_1P_2}}={wek(Q - P)}$, iloczyn skalarny: ${s}$.', f'(L[1][0]-L[0][0]).dot({m_(n)})=={s}'), f'$d={L(d)}$.'])
RZUT = '(lambda P,F: (lambda v: list(P[0]-v*F.subs({x:P[0][0],y:P[0][1],z:P[0][2]})/v.dot(v)))(Matrix([F.coeff(x),F.coeff(y),F.coeff(z)])))(P,F)'
for O, n, k in [((1, 2, 0), (1, 1, 2), -2), ((2, -1, 1), (2, 1, 2), 1), ((0, -1, 3), (1, -2, 1), 2)]:
    O, n = V(*O), V(*n); Q = O - k * n; d = -O.dot(n)
    zad('alg-r3', 'rzu', 'rzut', 2, f'Podaj współrzędne rzutu prostokątnego punktu ${pkt(Q)}$ na płaszczyznę.', lin(list(n), 'xyz') + zn(d) + '=0', list(O), pkt(O), RZUT, f'Poprowadź przez punkt prostą w kierunku ${wek(n)}$.',
        [f'Prosta: $({", ".join(f"{q}{zn(w)}t" .replace("+1t", "+t").replace("-1t", "-t") for q, w in zip(Q, n))})$.', T(f'Podstaw do płaszczyzny: ${n.dot(n)}t{zn(Q.dot(n) + d)}=0$, więc $t={k}$.', f'{n.dot(n)}*({k})+({Q.dot(n) + d})==0'), f'Rzut: ${pkt(O)}$.'], typOdp='wektor')

# ---------- analiza ----------
PP = [0.3, 0.7, 1.1, 1.9, 2.6]
for wz, f, wsk, kr in [
    (r'f(x)=x^2\sin(3x)', x**2 * sin(3 * x), 'Wzór na pochodną iloczynu.', [r'$(x^2)^{\prime}=2x$, $(\sin3x)^{\prime}=3\cos3x$.', r'$f^{\prime}=2x\sin3x+3x^2\cos3x$.']),
    (r'f(x)=\frac{\ln x}{x^2}', log(x) / x**2, 'Wzór na pochodną ilorazu.', [r'$f^{\prime}=\frac{\frac1x\cdot x^2-\ln x\cdot2x}{x^4}$.', r'Skróć przez $x$: $\frac{1-2\ln x}{x^3}$.']),
    (r'f(x)=e^{-x^2}\cos x', exp(-x**2) * cos(x), r'Iloczyn, a w $e^{-x^2}$ jeszcze funkcja wewnętrzna.', [r'$\left(e^{-x^2}\right)^{\prime}=-2xe^{-x^2}$.', r'$f^{\prime}=-2xe^{-x^2}\cos x-e^{-x^2}\sin x$.']),
    (r'f(x)=\arctan(x^2)', atan(x**2), r'$(\arctan u)^{\prime}=\frac{u^{\prime}}{1+u^2}$.', [r'$u=x^2$, $u^{\prime}=2x$.', r'$f^{\prime}=\frac{2x}{1+x^4}$.']),
    (r'f(x)=\ln(x^2+4x+5)', log(x**2 + 4 * x + 5), r'$(\ln u)^{\prime}=\frac{u^{\prime}}u$.', [r'$u^{\prime}=2x+4$.', r'$f^{\prime}=\frac{2x+4}{x^2+4x+5}$.']),
    (r'f(x)=\sqrt{1+e^{2x}}', sqrt(1 + exp(2 * x)), r'$(\sqrt u)^{\prime}=\frac{u^{\prime}}{2\sqrt u}$.', [r'$u^{\prime}=2e^{2x}$.', r'$f^{\prime}=\frac{2e^{2x}}{2\sqrt{1+e^{2x}}}=\frac{e^{2x}}{\sqrt{1+e^{2x}}}$.']),
    (r'f(x)=\frac{x}{\sqrt{x^2+1}}', x / sqrt(x**2 + 1), 'Iloraz. Na końcu sprowadź licznik do wspólnego mianownika.', [r'$\left(\sqrt{x^2+1}\right)^{\prime}=\frac x{\sqrt{x^2+1}}$.', r'Licznik: $\sqrt{x^2+1}-\frac{x^2}{\sqrt{x^2+1}}=\frac1{\sqrt{x^2+1}}$.', r'Podziel przez $x^2+1$: $\frac1{(x^2+1)\sqrt{x^2+1}}$.'])]:
    d = simplify(diff(f, x)); d = expand(d) if LICZ.get('poc', 0) == 0 else d
    zad('an-pochodne', 'poc', 'pochodna', 2, 'Oblicz pochodną funkcji.', wz, d, L(d), {'rodzaj': 'pochodna', 'f': str(f)}, wsk, [k.replace(r'^{\prime}', "'") for k in kr], punkty=PP)
for wz, f, x0, wsk, kr in [
    (r'\lim_{x\to0}\frac{1-\cos4x}{x^2}', (1 - cos(4 * x)) / x**2, 0, r'Typ $\left[\frac00\right]$. Regułę zastosujesz dwa razy.', [r'Pierwszy raz: $\frac{4\sin4x}{2x}$, nadal $\left[\frac00\right]$.', r'Drugi raz: $\frac{16\cos4x}2\to8$.']),
    (r'\lim_{x\to0}\frac{\ln(1+3x)}{\sin2x}', log(1 + 3 * x) / sin(2 * x), 0, r'Typ $\left[\frac00\right]$.', [r'Pochodne: $\frac{\frac3{1+3x}}{2\cos2x}$.', r'W zerze: $\frac32$.']),
    (r'\lim_{x\to1}\frac{x^5-1}{x^3-1}', (x**5 - 1) / (x**3 - 1), 1, r'Podstaw 1: typ $\left[\frac00\right]$.', [r'Pochodne: $\frac{5x^4}{3x^2}$.', r'Dla $x=1$: $\frac53$.']),
    (r'\lim_{x\to0}\frac{e^{2x}-1-2x}{x^2}', (exp(2 * x) - 1 - 2 * x) / x**2, 0, r'Po pierwszym użyciu reguły nadal jest $\left[\frac00\right]$.', [r'Pierwszy raz: $\frac{2e^{2x}-2}{2x}$.', r'Drugi raz: $\frac{4e^{2x}}2\to2$.']),
    (r'\lim_{x\to0}\frac{x-\sin x}{x^3}', (x - sin(x)) / x**3, 0, 'Regułę zastosujesz trzy razy albo raz skorzystasz ze znanej granicy.', [r'Pierwszy raz: $\frac{1-\cos x}{3x^2}$.', r'Drugi raz: $\frac{\sin x}{6x}$.', r'$\frac{\sin x}x\to1$, więc granica to $\frac16$.']),
    (r'\lim_{x\to2}\frac{\ln(x-1)}{x^2-4}', log(x - 1) / (x**2 - 4), 2, r'$\ln1=0$ i $4-4=0$.', [r'Pochodne: $\frac{\frac1{x-1}}{2x}$.', r'Dla $x=2$: $\frac14$.'])]:
    w = limit(f, x, x0); zad('an-pochodne', 'hos', 'hospital', 2, 'Oblicz granicę.', wz, w, L(w), {'rodzaj': 'granica', 'f': str(f), 'x0': str(x0)}, wsk, kr)
for a, b, k, m in [(5, 2, 1, 1), (1, 4, 2, 1), (3, 1, 1, 2), (1, 5, 1, 2), (4, 1, 3, 1), (2, 1, 6, 3)]:
    g = Rational((a - b) * k, m); mn = '' if m == 1 else m; kk = '' if k == 1 else k
    zad('an-ciagi', 'cie', 'ciag-e', 1 if m == 1 else 2, 'Oblicz granicę ciągu.', f'\\lim_{{n\\to\\infty}}\\left(\\frac{{{mn}n+{a}}}{{{mn}n+{b}}}\\right)^{{{kk}n}}', exp(g), f'e^{{{g}}}', 'limit(F,n,oo)', f'Zapisz ułamek jako $1+\\frac{{{a - b}}}{{{mn}n+{b}}}$.',
        [r'Typ $[1^\infty]$.', T(f'Wykładnik liczby $e$: $\\lim\\frac{{{a - b}}}{{{mn}n+{b}}}\\cdot{kk}n={L(g)}$.', f'limit(Rational({a - b})/({m}*n+{b})*{k}*n,n,oo)==Rational({g.p},{g.q})'), f'Granica to $e^{{{g}}}$.'])
PC = [0.3, 0.7, 1.3, 2.1]
for wz, F, wsk, kr in [
    (r'\int x\cos(2x)\,dx', x * sin(2 * x) / 2 + cos(2 * x) / 4, r"$u=x$, $v'=\cos2x$.", [r"$u'=1$, $v=\frac12\sin2x$.", r'$\frac x2\sin2x-\frac12\int\sin2x\,dx=\frac x2\sin2x+\frac14\cos2x+C$.']),
    (r'\int x^3\ln x\,dx', x**4 * log(x) / 4 - x**4 / 16, r"$u=\ln x$, $v'=x^3$.", [r"$u'=\frac1x$, $v=\frac{x^4}4$.", r'$\frac{x^4}4\ln x-\int\frac{x^3}4dx=\frac{x^4}4\ln x-\frac{x^4}{16}+C$.']),
    (r'\int(2x+1)e^{-x}\,dx', -(2 * x + 3) * exp(-x), r"$u=2x+1$, $v'=e^{-x}$.", [r"$u'=2$, $v=-e^{-x}$.", r'$-(2x+1)e^{-x}+2\int e^{-x}dx=-(2x+1)e^{-x}-2e^{-x}+C$.', r'Razem $-(2x+3)e^{-x}+C$.']),
    (r'\int x^2e^{x}\,dx', (x**2 - 2 * x + 2) * exp(x), 'Całkujesz przez części dwa razy.', [r'$x^2e^x-2\int xe^xdx$.', r'$\int xe^xdx=xe^x-e^x$.', r'$(x^2-2x+2)e^x+C$.']),
    (r'\int x\sin(3x)\,dx', -x * cos(3 * x) / 3 + sin(3 * x) / 9, r"$u=x$, $v'=\sin3x$.", [r"$u'=1$, $v=-\frac13\cos3x$.", r'$-\frac x3\cos3x+\frac13\int\cos3x\,dx=-\frac x3\cos3x+\frac19\sin3x+C$.']),
    (r'\int\frac{\ln x}{x^2}\,dx', -log(x) / x - 1 / x, r"$u=\ln x$, $v'=\frac1{x^2}$.", [r"$u'=\frac1x$, $v=-\frac1x$.", r'$-\frac{\ln x}x+\int\frac1{x^2}dx=-\frac{\ln x}x-\frac1x+C$.'])]:
    zad('an-nieoznaczone', 'cal', 'calka-czesci', 2, 'Oblicz całkę nieoznaczoną. +C możesz pominąć.', wz, F, L(F) + '+C', '0', wsk, kr, typOdp='calka', punkty=PC)
for wz, f, a, b, wsk, kr in [
    (r'f(x)=\frac{x^3}{12}+\frac{1}{x}', x**3 / 12 + 1 / x, 1, 2, r"$1+(f')^2$ zwija się do pełnego kwadratu.", [r"$f'(x)=\frac{x^2}4-\frac1{x^2}$.", r"$1+(f')^2=\left(\frac{x^2}4+\frac1{x^2}\right)^2$.", r'$L=\left[\frac{x^3}{12}-\frac1x\right]_1^2=\frac7{12}+\frac12=\frac{13}{12}$.']),
    (r'f(x)=\frac{2}{3}(x-1)\sqrt{x-1}', Rational(2, 3) * (x - 1)**Rational(3, 2), 1, 4, r'$(x-1)\sqrt{x-1}=(x-1)^{3/2}$.', [r"$f'(x)=\sqrt{x-1}$, więc $1+(f')^2=x$.", r'$L=\int_1^4\sqrt x\,dx=\left[\frac23x^{3/2}\right]_1^4=\frac23(8-1)=\frac{14}3$.']),
    (r'f(x)=\frac{e^{x}+e^{-x}}{2}', (exp(x) + exp(-x)) / 2, 0, 1, r"$1+(f')^2$ to kwadrat samej funkcji $f$.", [r"$f'(x)=\frac{e^x-e^{-x}}2$.", r"$1+(f')^2=\left(\frac{e^x+e^{-x}}2\right)^2$.", r'$L=\left[\frac{e^x-e^{-x}}2\right]_0^1=\frac{e-e^{-1}}2$.']),
    (r'f(x)=2x\sqrt{x}', 2 * x**Rational(3, 2), 0, Rational(1, 3), r'$x\sqrt x=x^{3/2}$.', [r"$f'(x)=3\sqrt x$, więc $1+(f')^2=1+9x$.", r'$L=\int_0^{1/3}\sqrt{1+9x}\,dx=\left[\frac2{27}(1+9x)^{3/2}\right]_0^{1/3}=\frac2{27}(8-1)=\frac{14}{27}$.'])]:
    w = {1: Rational(13, 12), 2: Rational(14, 3), 3: (E - exp(-1)) / 2, 4: Rational(14, 27)}[LICZ.get('dlu', 0) + 1]
    zad('an-oznaczona', 'dlu', 'dlugosc-krzywej', 2, f'Oblicz długość krzywej dla $x\\in[{a},{L(sympify(b))}]$.', wz, w, L(w), f'dlugosc(F,{a},Rational({sympify(b).p},{sympify(b).q}))', wsk, kr)
for f, g in [(x**2, x + 2), (x**2 - 1, 2 * x + 2), (x**2 + 1, 5 + 0 * x), (3 - x**2, -2 * x), (x**2 - 4 * x, -x**2), (x**2 - 3 * x, 3 * x - x**2)]:
    s = sorted(solve(f - g, x)); m = (s[0] + s[1]) / 2; gora, dol = (f, g) if f.subs(x, m) > g.subs(x, m) else (g, f); r_ = expand(gora - dol); A = integrate(r_, x); w = integrate(r_, (x, s[0], s[1]))
    zad('an-oznaczona', 'pol', 'pole', 1, f'Oblicz pole obszaru ograniczonego krzywymi $y={L(f)}$ oraz $y={L(g)}$.', '', w, L(w), f'pole({f},{g}+0*x)', 'Najpierw punkty przecięcia, potem górna krzywa minus dolna.',
        [f'Przecięcia: $x={L(s[0])}$ i $x={L(s[1])}$.', f'Na górze jest $y={L(gora)}$. Różnica: ${L(r_)}$.', T(f'Funkcja pierwotna: ${L(A)}$.', f'simplify(diff({A},x)-({r_}))==0'), f'$P={L(A.subs(x, s[1]))}-\\left({L(A.subs(x, s[0]))}\\right)={L(w)}$.'])
XY = [[0.3, 0.7], [1.1, 0.5], [0.4, 1.2], [0.9, 0.9]]
for f in [x**3 * y**2 + x * y, sin(x * y), y * log(x + 2 * y), exp(x * y), x**2 * cos(y) + y * exp(x), x / (x + y)]:
    fy = factor(diff(f, y)); w = factor(diff(f, x, y))
    zad('an-wielu', 'mie', 'mieszana', 2, r'Oblicz pochodną cząstkową drugiego rzędu $\frac{\partial^2f}{\partial x\partial y}$.', 'f(x,y)=' + L(f), w, L(w), 'diff(F,x,y)', 'Kolejność nie ma znaczenia. Zacznij od zmiennej, po której liczy się łatwiej.',
        [T(f'Po $y$ (traktuj $x$ jak liczbę): $f_y={L(fy)}$.', f'simplify(diff(F,y)-({fy}))==0'), f'Teraz po $x$: $f_{{yx}}={L(w)}$.'], zm=['x', 'y'], punkty=XY)
for a, b, c, X, Y, k in [(1, 1, 1, 1, -2, 0), (2, -2, 1, 1, 3, 1), (-1, 1, -1, 2, 0, 3), (1, 0, 2, -3, 1, 4), (-2, 1, -1, 1, 1, 0)]:
    d, e = -(2 * a * X + b * Y), -(b * X + 2 * c * Y); f = a * x**2 + b * x * y + c * y**2 + d * x + e * y + k; w = f.subs({x: X, y: Y}); W = 4 * a * c - b * b; mm = 'min' if a > 0 else 'max'
    zad('an-wielu', 'eks', 'ekstrema-2zm', 1, 'Funkcja ma jedno ekstremum lokalne. Podaj x; y; wartość funkcji. Rodzaj ustal na kartce.', 'f(x,y)=' + lin([a, b, c, d, e, k], ['x^2', 'xy', 'y^2', 'x', 'y', '']), [Integer(X), Integer(Y), w], f'f_{{{mm}}}({X},{Y})={w}', 'ekstrema2(F)', 'Obie pochodne cząstkowe przyrównaj do zera. Wychodzi układ liniowy.',
        [T(f'$f_x={L(diff(f, x))}=0$, $f_y={L(diff(f, y))}=0$.', f'expand(diff(F,x)-({diff(f, x)}))==0 and expand(diff(F,y)-({diff(f, y)}))==0'), f'Rozwiązanie: $x={X}$, $y={Y}$.', f"$W=f''_{{xx}}f''_{{yy}}-(f''_{{xy}})^2={naw(2 * a)}\\cdot{naw(2 * c)}-{naw(b)}^2={W}>0$, a $f''_{{xx}}={2 * a}$, więc to {'minimum' if a > 0 else 'maksimum'}.", f'$f({X},{Y})={w}$.'], typOdp='wektor')
for a in (3, 2, -1):
    f = x**3 + y**3 - 3 * a * x * y; w = -a**3
    zad('an-wielu', 'ekt', 'ekstrema-2zm', 3, 'Funkcja ma jedno ekstremum lokalne. Podaj x; y; wartość funkcji. Rodzaj ustal na kartce.', 'f(x,y)=' + lin([1, 1, -3 * a], ['x^3', 'y^3', 'xy']), [Integer(a), Integer(a), Integer(w)], f'f_{{{"min" if a > 0 else "max"}}}({a},{a})={w}', 'ekstrema2(F)', r'Z $f_x=0$ wylicz $y$ i podstaw do $f_y=0$.',
        [f'$f_x=3x^2{zn(-3 * a)}y=0$, $f_y=3y^2{zn(-3 * a)}x=0$.', f'Punkty: $(0,0)$ i $({a},{a})$.', T(f'$W=36xy-9\\cdot{a * a}$. W $(0,0)$ jest ujemne, więc nie ma ekstremum. W $({a},{a})$: $W={27 * a * a}>0$.', f'(36*x*y-9*{a * a}).subs({{x:{a},y:{a}}})=={27 * a * a}'), f"$f''_{{xx}}=6x={6 * a}$, więc to {'minimum' if a > 0 else 'maksimum'}. Wartość: ${w}$."], typOdp='wektor')
for (q1, q2), k, z1, z2 in [((-1, 3), 1, 1, 1), ((0, 4), 1, -1, 1), ((-2, 2), -1, 1, -1), ((1, 5), 1, -1, -1), ((-3, 1), -1, -1, -1), ((-4, 2), 1, 1, -1)]:
    d1 = expand(3 * k * (x - q1) * (x - q2)); f = integrate(d1, x) + 2; pz = Rational(q1 + q2, 2)
    ok = [(u, v) for u, v in [(-oo, q1), (q1, pz), (pz, q2), (q2, oo)] if (lambda s: sign(d1.subs(x, s)) == z1 and sign(diff(d1, x).subs(x, s)) == z2)((v - 1) if u == -oo else (u + 1) if v == oo else (u + v) / sympify(2))]
    assert len(ok) == 1; l, r = ok[0]; ts = lambda e: '-inf' if e == -oo else 'inf' if e == oo else S(e)
    n1, n2 = ('rosnąca', '>') if z1 > 0 else ('malejąca', '<'), ('wypukła', '>') if z2 > 0 else ('wklęsła', '<')
    zad('an-przebieg', 'mon', 'monotonicznosc-wypuklosc', 2, f'Wyznacz przedziały, w których funkcja jest jednocześnie {n1[0]} i {n2[0]}.', 'f(x)=' + wiel(Poly(f, x).all_coeffs()), f'({ts(l)}; {ts(r)})', f'x\\in\\left({L(sympify(l))};{L(sympify(r))}\\right)', f'znaki(F,{z1},{z2})', f"Potrzebujesz naraz $f'{n1[1]}0$ i $f''{n2[1]}0$.",
        [T(f"$f'(x)={L(d1)}$. Zera: ${q1}$ i ${q2}$.", f'expand(diff(F,x)-({d1}))==0'), T(f"$f''(x)={L(diff(d1, x))}$. Zero: ${L(pz)}$.", f'expand(diff(F,x,2)-({diff(d1, x)}))==0'), f"$f'{n1[1]}0$ dla $x\\in{'(-\\infty;%s)\\cup(%s;\\infty)' % (q1, q2) if z1 * k > 0 else '(%s;%s)' % (q1, q2)}$, a $f''{n2[1]}0$ dla $x{'>' if z2 * k > 0 else '<'}{L(pz)}$.", 'Część wspólna to odpowiedź.'], typOdp='przedzialy')
for a, b, c, r in [(2, -1, 3, 2), (1, 4, -5, -1), (-1, 3, 2, 1), (4, 1, -2, -2), (3, -2, 6, -3)]:
    n_ = Poly((a * x + b) * (x - r) + c, x).all_coeffs()
    zad('an-granice', 'asy', 'asymptoty', 1, r'Wyznacz asymptotę ukośną. Podaj prawą stronę równania $y=\dots$', f'f(x)=\\frac{{{wiel(n_)}}}{{{cz(r)}}}', a * x + b, f'y={wiel([a, b])}', 'ukosna(F)', 'Podziel licznik przez mianownik.',
        [T(f'${wiel(n_)}=({cz(r)})({wiel([a, b])}){zn(c)}$.', f'expand((x-({r}))*({a}*x+({b}))+({c})-({Poly(n_, x).as_expr()}))==0'), f'$f(x)={wiel([a, b])}+\\frac{{{c}}}{{{cz(r)}}}$, a ułamek dąży do 0.'], punkty=[-5.5, 0.5, 3.5, 7])
for wz, f, a, b, F, wsk, kr in [
    (r'\int_{1}^{2}\frac{1}{x^2+x}\,dx', 1 / (x**2 + x), 1, 2, log(x) - log(x + 1), r'Ułamki proste: $\frac1{x(x+1)}=\frac1x-\frac1{x+1}$.', r'$(\ln2-\ln3)-(0-\ln2)=\ln\frac43$.'),
    (r'\int_{0}^{1}xe^{-x}\,dx', x * exp(-x), 0, 1, -(x + 1) * exp(-x), r"Przez części: $u=x$, $v'=e^{-x}$.", r'$-\frac2e-(-1)=1-\frac2e$.'),
    (r'\int_{0}^{2}\frac{x}{x^2+4}\,dx', x / (x**2 + 4), 0, 2, log(x**2 + 4) / 2, r'Podstaw $t=x^2+4$, $dt=2x\,dx$.', r'$\frac12(\ln8-\ln4)=\frac12\ln2$.'),
    (r'\int_{1}^{e}\frac{\ln x}{x}\,dx', log(x) / x, 1, E, log(x)**2 / 2, r'Podstaw $t=\ln x$, $dt=\frac{dx}x$.', r'$\frac12(1-0)=\frac12$.'),
    (r'\int_{0}^{1}\frac{1}{1+x^2}\,dx', 1 / (1 + x**2), 0, 1, atan(x), 'To całka z tablicy.', r'$\arctan1-\arctan0=\frac\pi4$.'),
    (r'\int_{0}^{1}x\sqrt{1-x^2}\,dx', x * sqrt(1 - x**2), 0, 1, -(1 - x**2)**Rational(3, 2) / 3, r'Podstaw $t=1-x^2$, $dt=-2x\,dx$.', r'$0-\left(-\frac13\right)=\frac13$.')]:
    w = simplify(F.subs(x, b) - F.subs(x, a))
    zad('an-oznaczona', 'ozn', 'calka-oznaczona', 2, 'Oblicz całkę oznaczoną.', wz, w, L(w), 'integrate(F,(x,A,B))', wsk, [T(f'Funkcja pierwotna: ${L(F)}$.', f'zero(diff({F},x)-F)'.replace('(3/2)', 'Rational(3,2)')), 'Granice: ' + kr])

js = ['// Plik tworzy tools/generuj.py. Nie zmieniaj go ręcznie.', '(() => {', 'const dodaj = (id, z) => BAZA.dzialy[id].zadania.push(...BAZA.normuj(z));']
js += [f'dodaj({json.dumps(d)}, [\n' + ',\n'.join('  ' + json.dumps(q, ensure_ascii=False) for q in zs) + '\n]);' for d, zs in D.items()] + ['})();']
(K / 'data/warianty.js').write_text('\n'.join(js) + '\n', encoding='utf-8', newline='\n'); print(sum(map(len, D.values())), 'zadań', LICZ)
