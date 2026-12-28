#!/usr/bin/env python3
"""Sprawdza zadania w sympy. Dane czyta z treści widocznej dla użytkownika (LaTeX), wynik liczy niezależnie.
 1 treść = zapis maszynowy (pochodne, granice) albo spr.py liczone na danych z treści
 2 wynik = odp (oraz odpTex, gdy to jedno wyrażenie)   3 kroki ze spr/py   4 aplikacja przyjmuje odp i odrzuca zmienioną
Kod wyjścia 1 przy jakimkolwiek błędzie."""
import json, re, subprocess, sys, datetime, pathlib, collections
from concurrent.futures import ProcessPoolExecutor
import mpmath as mp
import sympy as sp
from sympy import *
import re
from sympy.parsing.latex import parse_latex
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, convert_xor
K = pathlib.Path(__file__).resolve().parent.parent
x, y, z, t = sp.symbols('x y z t', real=True); a, b, c, p = sp.symbols('a b c p'); n = sp.Symbol('n', integer=True, positive=True)
NODE = r"""
global.window=global; const fs=require('fs'),v=require('vm'),k=process.argv[1];
for(const f of ['przedmioty.js',...fs.readdirSync(k+'/data').filter(f=>f!='przedmioty.js').sort()]) v.runInThisContext(fs.readFileSync(k+'/data/'+f,'utf8'),{filename:f});
const W=require(k+'/js/wyrazenia.js'), out=[];
const psuj=z=>{ if(['zbior','wektor'].includes(z.typOdp)){const t=z.odp.split(';');return [['('+t[0]+')+1',...t.slice(1)].join(';'),[...t.slice(0,-1),'2*('+t[t.length-1]+')+1'].join(';')]}
  if(z.typOdp==='przedzialy') return [z.odp.replace(/-?\d+(?!.*\d)/,m=>String(+m+1)), '(97;98)'];
  if(z.typOdp==='calka') return ['('+z.odp+')+x','2*('+z.odp+')+x^2']; return ['('+z.odp+')+1','2*('+z.odp+')+1','('+z.odp+')*1,05+0,1']; };
for(const d of Object.values(BAZA.dzialy)) for(const z of d.zadania) { const q={dzial:d.id,...z};
  if(!z.opcje&&(!z.kod||z.spr)&&!z.rozwKod&&z.typOdp!=='latex') q.app=[z.odp,...psuj(z)].map(o=>W.porownaj(o,z).stan); out.push(q); }
console.log(JSON.stringify(out));"""
L0 = {'x': x, 'y': y, 'z': z, 't': t, 'n': n, 'p': p, 'e': E, 'i': I, 'ctg': cot, 'tg': tan, 'arctg': atan, 'arcsin': asin, 'arccos': acos, 'ln': log, 'inf': oo}
PT = standard_transformations + (convert_xor, implicit_multiplication_application)
def wyr(s):
    s = re.sub(r'\|([^|]+)\|', r'(Abs(\1))', s.replace(',', '.') if re.search(r'\d,\d', s) else s)
    s = re.sub(r'(?<![a-zA-Z])i(?![a-zA-Z])', 'I', s); s = re.sub(r'(?<=\))i\b|(?<=\d)i\b', '*I', s)
    return parse_expr(s, local_dict={**L0, 'I': I}, transformations=PT)
def grupa(s, i):
    g = 0
    for j in range(i, len(s)):
        g += (s[j] == '{') - (s[j] == '}')
        if g == 0: return s[i + 1:j], j + 1
FN = r'\\(?:sin|cos|tan|cot|ln|arctan|arcsin|arccos)'
def tex(s):
    """LaTeX -> sympy. Najpierw rozwija skróty, których parser nie rozumie."""
    s = s.replace(r'\operatorname{tg}', r'\tan ').replace(r'\operatorname{ctg}', r'\cot ').replace(r'\operatorname{arctg}', r'\arctan ')
    for q in (r'\left', r'\right', r'\limits', r'\,', r'\ ', r'\big', r'\Big'): s = s.replace(q, '')
    s = re.sub(r'\\frac\\pi\s*(\d)', r'\\frac{\\pi}{\1}', s)
    s = re.sub(r'\\frac\s*(\w)\s*(\w)', r'\\frac{\1}{\2}', s); s = re.sub(r'\\frac(\w)\{', r'\\frac{\1}{', s); s = re.sub(r'\\sqrt(\d)', r'\\sqrt{\1}', s)
    s = re.sub(r'\\ln(\d+)', r'(\\ln(\1))', s)
    m = re.search('(' + FN + r')\^(\d)\s*\(([^()]*)\)', s)
    while m: s = s.replace(m.group(0), rf'({m.group(1)}({m.group(3)}))^{m.group(2)}'); m = re.search('(' + FN + r')\^(\d)\s*\(([^()]*)\)', s)
    e = parse_latex(s)
    zam = {sp.Symbol(k): v for k, v in dict(x=x, y=y, z=z, t=t, n=n, p=p, e=E, i=I, pi=pi).items()}
    return e.subs(zam)
def liczby(s): return [tex(q) for q in s.split(',')]
def dane(q):
    """Obiekty odczytane z treści zadania."""
    W = q.get('wzor', ''); T = q['polecenie'] + ' ' + W + ' ' + ' '.join(q.get('opcje', []))
    d = {'M': [Matrix([[tex(e) for e in w.split('&')] for w in m.split(r'\\')]) for m in re.findall(r'\\begin\{bmatrix\}(.*?)\\end\{bmatrix\}', T, re.S)]}
    N = r'(?:-?(?:\d+|\d*\\sqrt\{\d+\}))'
    d['P'] = [Matrix(liczby(m)) for m in re.findall(rf'[(\[]({N},{N}(?:,{N})?)[)\]]', T)]
    d['L'] = []
    for m in re.findall(r'\\frac\{(x[^}]*)\}\{([^}]*)\}=\\frac\{(y[^}]*)\}\{([^}]*)\}=\\frac\{(z[^}]*)\}\{([^}]*)\}', W):
        d['L'].append((Matrix([solve(tex(m[k]), v)[0] for k, v in ((0, x), (2, y), (4, z))]), Matrix([tex(m[k]) for k in (1, 3, 5)])))
    d['PL'] = [Matrix([tex(m).coeff(v) for v in (x, y, z)]) for m in re.findall(r'([-+\dxyz]+)=0', W)] if r'\text{i}' in W else []
    d['E'] = [(lambda l, r: tex(l) - tex(r))(*w.split('=')) for m in ([] if q.get('opisowe') else re.findall(r'\\begin\{cases\}(.*?)\\end\{cases\}', W, re.S)) for w in m.split(r'\\')]
    F = None
    if W and not d['M'] and not d['E'] and not q.get('opisowe') and 'gathered' not in W and not d['L'] and not d['PL'] and not re.match(r'[\[A]', W):
        s = W
        m = re.match(r'\\(?:int|iint)', s)
        if m:
            s = s[4:]; gr = re.match(r'_(\{[^}]*\}|\w)\^(\{[^}]*\}|\\pi|\w)', s)
            if gr: d['A'], d['B'] = (tex(g.strip('{}')) for g in gr.groups()); s = s[gr.end():]
            s = re.sub(r'\\,d([xt])$', '', s)
        elif s.startswith(r'\lim'):
            g, j = grupa(s, s.index('{')); d['x0'] = tex(re.sub(r'\^[+-]$', '', g.split(r'\to')[1]).strip()) if 'infty' not in g else oo; s = s[j:]
        elif re.match(r'[fy](\([xy,]*\))?=', s): s = s.split('=', 1)[1]
        elif s.endswith('=0'): s = s[:-2]
        try: F = tex(s)
        except Exception as ex: F = None; d['F_blad'] = str(ex)[:80]
    d['F'] = F
    return d
def wsp(F, an): return [solve(Poly(numer(together(F - an)), x).coeffs(), [a, b, c], dict=True)[0][k] for k in (a, b, c)]
def solveC(e): u = Dummy(); return roots(Poly(expand(sympify(e).subs(x, u)), u), multiple=True) or solve(sympify(e).subs(x, u), u)
def ukosna(f): k = limit(f / x, x, oo); assert k == limit(f / x, x, -oo); return k * x + limit(f - k * x, x, oo)
def znaki(f, z1, z2):
    """Przedziały, w których sign(f')=z1 i sign(f'')=z2: zera obu pochodnych dzielą oś, znak bada punkt ze środka."""
    d1, d2 = diff(f, x), diff(f, x, 2)
    zera = sorted({simplify(q) for g in (d1, d2) for q in solve(g, x)}, key=N); gr = [-oo] + zera + [oo]; w = []
    for l, r in zip(gr, gr[1:]):
        s = r - 1 if l == -oo else l + 1 if r == oo else (l + r) / 2
        if sign(N(d1.subs(x, s))) == z1 and sign(N(d2.subs(x, s))) == z2: w.append(Interval.open(l, r))
    return Union(*w)
def ekstrema2(f):
    X, Y = symbols('X Y'); g = f.subs({x: X, y: Y}); w = []
    for s in solve([diff(g, X), diff(g, Y)], [X, Y], dict=True):
        if not all(q.is_real for q in s.values()): continue
        if (diff(g, X, 2) * diff(g, Y, 2) - diff(g, X, Y)**2).subs(s) > 0: w.append([s[X], s[Y], g.subs(s)])
    assert len(w) == 1, w
    return w[0]
def dlugosc(f, l, r): mp.mp.dps = 25; return Float(str(mp.quad(lambdify(x, sqrt(1 + diff(f, x)**2), 'mpmath'), [mp.mpf(str(N(l, 40))), mp.mpf(str(N(r, 40)))])), 20)
def pole(f, g): z_ = sorted(solve(f - g, x)); return abs(integrate(f - g, (x, z_[0], z_[-1])))
def uklad(E): s = solve(E, [x, y, z], dict=True)[0]; return [s[x], s[y], s[z]]
def sfer(P): r = sqrt(P[0]**2 + P[1]**2); f = atan2(P[1], P[0]); return [sqrt(r**2 + P[2]**2), asin(P[2] / sqrt(r**2 + P[2]**2)), f if f >= 0 else f + 2 * pi]
def skosne(L): v = L[0][1].cross(L[1][1]); return abs((L[1][0] - L[0][0]).dot(v)) / v.norm()
def zero(e, pkt=None, zm=(x,)):
    e = sympify(e)
    if e in (oo, -oo, zoo, nan): return False
    if simplify(e) == 0: return True
    pp = pkt or [0.31, 0.77, 1.3]
    try: return all(abs(N(e.subs(dict(zip(zm, [Rational(str(q)) for q in (p_ if isinstance(p_, list) else [p_])]))), 30)) < 1e-18 for p_ in pp)
    except TypeError: return False
def rowne(u, v, pkt=None, zm=(x,)): return u == v or zero(u - v, pkt, zm)
def zbior_rowny(u, v):
    v = list(v)
    for e in u:
        k = next((i for i, q in enumerate(v) if rowne(e, q)), None)
        if k is None: return False
        v.pop(k)
    return not v
def przedz(s): return sorted([tuple(wyr(q) for q in m) for m in (c.strip()[1:-1].split(';') for c in s.split(' u '))], key=lambda q: N(q[0]) if q[0] != -oo else -10**9)
def jeden(q):
    bl, info = [], ''
    try:
        d = dane(q); s = q.get('spr') or {}; pkt = q.get('punkty'); zm = tuple(L0[v] for v in q.get('zm', ['x'])); env = {**globals(), **d}
        if q.get('opcje'):
            if len(set(q['opcje'])) != len(q['opcje']) or not q['dobre'] or max(q['dobre']) >= len(q['opcje']): bl.append('zła lista odpowiedzi')
            if 'py' in s:
                w = eval(s['py'], env); info = 'ABCD, policzone'
                if sorted(w) != sorted(q['dobre']): bl.append(f'klucz powinien być {w}')
            else: info = 'źródło'
            return q['id'], bl, info, 0, 0
        if q.get('typOdp') == 'latex': return q['id'], bl, 'KaTeX', 0, 0
        if s.get('rodzaj') in ('pochodna', 'granica'):
            f = wyr(s['f'])
            if s['rodzaj'] == 'pochodna':
                w = diff(f, x); cel = lambda e: e
                if not rowne(d['F'], f, pkt): bl.append('treść != spr.f')
            else:
                x0 = wyr(s['x0']); st = s.get('strona')
                if d.get('x0') != x0 or (('^+' in q['wzor'].split('}')[0]) != (st == '+')): bl.append('punkt granicy inny niż w treści')
                if not all(abs(N((d['F'] - f).subs(x, x0 + Rational(1, k)), 30)) < 1e-20 for k in (9, 7, 5)): bl.append('treść != spr.f')
                def cel(e):
                    if st: return limit(e, x, x0, st)
                    l, r = limit(e, x, x0, '-'), limit(e, x, x0, '+')
                    if simplify(l - r) != 0: raise ValueError('granice jednostronne różne')
                    return l
                w = cel(f); mp.mp.dps = 60
                if abs(lambdify(x, f, 'mpmath')(mp.mpf(str(N(x0, 50))) + mp.mpf(10)**-12) - mp.mpf(str(N(w, 50)))) > 1e-8: bl.append('kontrola numeryczna')
        else:
            if 'py' not in s: return q['id'], ['brak spr'], '', 0, 0
            if 'F' in re.findall(r'\bF\b', s['py']) and d['F'] is None: return q['id'], ['nie odczytano wzoru: ' + d.get('F_blad', '')], '', 0, 0
            w = eval(s['py'], env); cel = lambda e: e
        to = q.get('typOdp')
        if to in ('zbior', 'wektor'):
            o = [wyr(e) for e in q['odp'].split(';')]; w = [sympify(e) for e in w]
            ok = zbior_rowny(w, o) if to == 'zbior' else len(w) == len(o) and all(abs(N(u - v)) <= 0.5 * q['tol'] * abs(N(u)) if q.get('tol') else rowne(u, v) for u, v in zip(w, o))
        elif to == 'przedzialy': o = przedz(q['odp']); w = przedz(w) if isinstance(w, str) else sorted([(i.start, i.end) for i in (w.args if isinstance(w, Union) else [w])], key=lambda q_: N(q_[0]) if q_[0] != -oo else -10**9); ok = len(o) == len(w) and all(rowne(u[0], v[0]) and rowne(u[1], v[1]) for u, v in zip(o, w))
        elif to == 'calka': o = wyr(q['odp']); w = d['F']; ok = rowne(diff(o, x).subs(sign(x-2),1).subs(sign(x+1),1).subs(sign(x-1),1), w, pkt)
        elif q.get('tol'): o = wyr(q['odp']); ok = abs(N(o - w)) <= 0.5 * q['tol'] * abs(N(w))
        elif isinstance(w, Float): o = wyr(q['odp']); ok = abs(N(o, 20) - w) < 1e-10
        else: o = wyr(q['odp']); ok = rowne(w, o, pkt, zm)
        if not ok: bl.append(f'odp błędne, powinno być {w}')
        if to is None and not q.get('tol') and not re.search(r'text|\\lambda|bmatrix', q['odpTex']):
            for cz in q['odpTex'].split('=')[(1 if re.match(r'[a-zA-Z]+=', q['odpTex']) else 0):]:
                if not rowne(o, tex(cz), pkt, zm): bl.append('odpTex błędne')
        if to == 'calka' and not rowne(diff(tex(re.sub(r'\|([^|]*)\|', r'\1', q['odpTex'].replace('+C', ''))), x), d['F'], pkt): bl.append('odpTex błędne')
        ile = 0
        for i, k in enumerate(q['kroki'], 1):
            if 'spr' in k:
                ile += 1
                if not rowne(cel(wyr(k['spr'])), w, pkt): bl.append(f'krok {i} niezgodny')
            if 'py' in k:
                ile += 1
                if eval(k['py'], env) is not True and eval(k['py'], env) != True: bl.append(f'krok {i} fałszywy')
        if q['app'][0] != 'ok': bl.append('aplikacja nie przyjmuje odp: ' + q['app'][0])
        if 'ok' in q['app'][1:]: bl.append('aplikacja przyjmuje złą odpowiedź')
        return q['id'], bl, 'sympy', ile, len(q['kroki'])
    except Exception as e: return q['id'], bl + [f'wyjątek {type(e).__name__}: {str(e)[:160]}'], info, 0, 0
NODE_L = r"""global.window=global;const fs=require('fs'),v=require('vm'),k=process.argv[1];
for(const f of ['przedmioty.js',...fs.readdirSync(k+'/data').filter(f=>f!='przedmioty.js').sort()]) v.runInThisContext(fs.readFileSync(k+'/data/'+f,'utf8'),{filename:f});
const d=Object.keys(BAZA.dzialy);console.log(JSON.stringify([...new Set([...d,...Object.keys(BAZA.lekcje)])].map(i=>({id:i,jest:d.includes(i),...BAZA.lekcje[i]}))));"""
def lekcja(q):
    """Budowa lekcji i rachunki z przykładu. Każde wyrażenie w spr ma być zerem albo True."""
    bl, n = [], 0
    if not q['jest'] or not q.get('cz'): return q['id'], ['brak działu albo lekcji'], 0
    if len(q['cz']) < 3 or len(q['f']) < 4 or len(q['prz']['kroki']) < 2: bl.append('za krótka lekcja')
    if len(set(q['py'][1])) != len(q['py'][1]) or len(q['py']) != 3: bl.append('złe pytanie kontrolne')
    if len({f[0] for f in q['f']}) != len(q['f']) or any(len(f) != 2 or not all(f) for f in q['f']): bl.append('złe fiszki')
    for s in q['prz'].get('spr', []):
        n += 1
        try:
            w = eval(s, dict(globals()))
            if not (bool(w) if isinstance(w, (bool, sp.logic.boolalg.BooleanAtom)) else zero(w, None, (x, y))): bl.append(f'przykład: {s} daje {w}')
        except Exception as e: bl.append(f'przykład: {s}: {type(e).__name__} {str(e)[:80]}')
    return q['id'], bl, n
if __name__ == '__main__':
    zad = json.loads(subprocess.run(['node', '-e', NODE, str(K)], capture_output=True, text=True, check=True).stdout)
    ids = [q['id'] for q in zad]; dz = {q['id']: q['dzial'] for q in zad}
    lic = [q for q in zad if (not q.get('kod') or q.get('spr')) and not q.get('rozwKod')]
    if len(sys.argv) > 1: lic = [q for q in lic if q['dzial'].startswith(sys.argv[1])]
    with ProcessPoolExecutor() as ex: wyn = list(ex.map(jeden, lic, chunksize=4))
    zle = sum(bool(w[1]) for w in wyn)
    out = [f'# Raport: wyniki zadań\n\nData: {datetime.date.today()}. `tools/weryfikuj.py`, sympy {sp.__version__}.\n', '| Zadanie | Sposób | Kroki sprawdzone | Stan |', '|---|---|---|---|']
    out += [f"| {i} | {jak} | {f'{k}/{m}' if m else '-'} | {'OK' if not bl else 'BŁĄD: ' + '; '.join(bl)} |" for i, bl, jak, k, m in wyn]
    pow_ = [i for i, k in collections.Counter(ids).items() if k > 1]
    if pow_: zle += 1; out.append(f'\nPOWTÓRZONE ID: {pow_}')
    jak = collections.Counter(w[2] for w in wyn)
    out.append(f"\nRazem: {len(wyn)}, błędnych: {zle}. Policzone w sympy: {jak['sympy'] + jak['ABCD, policzone']}. Pytania ABCD bez obliczeń: {jak['źródło']}, ich klucz opiera się na źródle z opisu działu. Zapisy LaTeX: {jak['KaTeX']}.\n\nSkrypt nie ocenia opisów, wskazówek ani kroków bez pola `spr`/`py`.")
    lek = [lekcja(q) for q in json.loads(subprocess.run(['node', '-e', NODE_L, str(K)], capture_output=True, text=True, check=True).stdout)]
    zleL = sum(bool(b) for _, b, _ in lek); zle += zleL; out += [f'- BŁĄD lekcja {i}: ' + '; '.join(b) for i, b, _ in lek if b]
    out.append(f"\nRazem lekcji: {len(lek)}, błędnych: {zleL}. Rachunków z przykładów sprawdzonych w sympy: {sum(n for *_, n in lek)}.")
    if len(sys.argv) == 1: (K / 'raporty/wyniki.md').write_text('\n'.join(out) + '\n')
    print('\n'.join(l for l in out if 'BŁĄD' in l or 'Razem' in l or 'POWT' in l)); sys.exit(bool(zle))
