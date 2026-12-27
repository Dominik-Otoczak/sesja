// Parser wyrażeń wpisywanych przez użytkownika. Bez eval.
// Rozumie: + - * / ^, nawiasy, mnożenie domyślne (2x, x sin x), przecinek dziesiętny,
// sin cos tg ctg arcsin arccos arctg ln exp sqrt, sin^2(x), stałe e i pi, nieskończoność.
(() => {
const FUN = { sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan, ctg: x => 1 / Math.tan(x), cot: x => 1 / Math.tan(x),
  arcsin: Math.asin, arccos: Math.acos, arctg: Math.atan, arctan: Math.atan, atan: Math.atan, ln: Math.log, exp: Math.exp, sqrt: Math.sqrt, abs: Math.abs };
const TEX = { sin: '\\sin', cos: '\\cos', tg: '\\operatorname{tg}', tan: '\\operatorname{tg}', ctg: '\\operatorname{ctg}', cot: '\\operatorname{ctg}',
  arcsin: '\\arcsin', arccos: '\\arccos', arctg: '\\operatorname{arctg}', arctan: '\\operatorname{arctg}', atan: '\\operatorname{arctg}', ln: '\\ln', exp: '\\exp' };
const NAZWY = [...Object.keys(FUN), 'inf', 'pi', 'oo', 'e', 'i', 'x', 'y', 'z', 't', 'n', 'a', 'p'].sort((a, b) => b.length - a.length);
const blad = m => { throw new Error(m); };

function tokeny(s) {
  s = s.toLowerCase().replace(/[−–—]/g, '-').replace(/[·×∙]/g, '*').replace(/:/g, '/').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/π/g, 'pi').replace(/∞/g, 'inf').replace(/√/g, 'sqrt').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')').replace(/\*\*/g, '^');
  const t = [];
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const l = /^\d+(?:[.,]\d+)?/.exec(s.slice(i));
    if (l) { t.push({ k: 'n', v: parseFloat(l[0].replace(',', '.')), s: l[0].replace(',', '{,}') }); i += l[0].length; continue; }
    if ('+-*/^()|'.includes(c)) { t.push({ k: c }); i++; continue; }
    const n = NAZWY.find(n => s.startsWith(n, i));
    if (!n) blad(s.startsWith('log', i) ? 'Zapisz logarytm jako ln' : `Nie rozumiem znaku „${c}”`);
    t.push({ k: FUN[n] ? 'f' : 'z', v: n }); i += n.length;
  }
  return t;
}

function parsuj(s) {
  const t = tokeny(s); let i = 0, glebia = 0;
  const jest = k => t[i] && t[i].k === k;
  const zacznij = () => t[i] && ('nzf('.includes(t[i].k) || (t[i].k === '|' && !glebia));
  function suma() {
    let a = iloczyn();
    while (jest('+') || jest('-')) { const o = t[i++].k; a = { o, a, b: iloczyn() }; }
    return a;
  }
  function iloczyn() {
    let a = znak();
    for (;;) {
      if (jest('*') || jest('/')) { const o = t[i++].k; a = { o, a, b: znak() }; }
      else if (zacznij()) a = { o: '*', a, b: potega() };
      else return a;
    }
  }
  function znak() {
    if (jest('-')) { i++; return { o: 'm', a: znak() }; }
    if (jest('+')) { i++; return znak(); }
    return potega();
  }
  function potega() {
    const a = atom();
    if (jest('^')) { i++; return { o: '^', a, b: znak() }; }
    return a;
  }
  function atom() {
    const c = t[i] || blad('Wyrażenie jest niedokończone');
    if (c.k === 'n') { i++; return { o: 'n', v: c.v, s: c.s }; }
    if (c.k === 'z') { i++; return { o: 'z', v: c.v }; }
    if (c.k === '(') { i++; const a = suma(); if (!jest(')')) blad('Brakuje nawiasu zamykającego'); i++; return a; }
    if (c.k === '|') { i++; glebia++; const a = suma(); glebia--; if (!jest('|')) blad('Brakuje drugiej kreski |'); i++; return { o: 'f', v: 'abs', a }; }
    if (c.k === 'f') {
      i++; let p = null;
      if (jest('^')) { i++; p = znakAtom(); }
      let a;
      if (jest('(') || jest('|')) a = atom();
      else { // sin 2x: argument to ciąg liczb i zmiennych aż do operatora lub kolejnej funkcji
        if (!t[i] || !'nzf'.includes(t[i].k)) blad(`Brakuje argumentu po „${c.v}”`);
        a = potega();
        while (t[i] && 'nz'.includes(t[i].k)) a = { o: '*', a, b: potega() };
      }
      const f = { o: 'f', v: c.v, a };
      return p ? { o: '^', a: f, b: p } : f;
    }
    blad(`Nieoczekiwany znak „${c.k}”`);
  }
  const znakAtom = () => jest('-') ? (i++, { o: 'm', a: atom() }) : atom();
  if (!t.length) blad('Pole jest puste');
  const w = suma();
  if (i < t.length) blad(t[i].k === ')' ? 'Za dużo nawiasów zamykających' : 'Nie rozumiem końcówki wyrażenia');
  return w;
}

const STALE = { e: Math.E, pi: Math.PI, inf: Infinity, oo: Infinity };
function licz(w, zm = {}) {
  switch (w.o) {
    case 'n': return w.v;
    case 'z': return w.v in STALE ? STALE[w.v] : (w.v in zm ? zm[w.v] : NaN);
    case 'm': return -licz(w.a, zm);
    case 'f': return FUN[w.v](licz(w.a, zm));
    case '+': return licz(w.a, zm) + licz(w.b, zm);
    case '-': return licz(w.a, zm) - licz(w.b, zm);
    case '*': return licz(w.a, zm) * licz(w.b, zm);
    case '/': return licz(w.a, zm) / licz(w.b, zm);
    case '^': return Math.pow(licz(w.a, zm), licz(w.b, zm));
  }
}
const waga = w => ({ '+': 1, '-': 1, m: 1, '*': 2, '/': 9, '^': 4 }[w.o] || 9);
function tex(w) {
  const n = (x, min) => waga(x) < min ? `\\left(${tex(x)}\\right)` : tex(x);
  switch (w.o) {
    case 'n': return w.s;
    case 'z': return { pi: '\\pi', inf: '\\infty', oo: '\\infty' }[w.v] || w.v;
    case 'm': return '-' + n(w.a, 2);
    case 'f': return w.v === 'abs' ? `\\left|${tex(w.a)}\\right|` : w.v === 'sqrt' ? `\\sqrt{${tex(w.a)}}` : `${TEX[w.v]}\\left(${tex(w.a)}\\right)`;
    case '+': return `${tex(w.a)}+${n(w.b, w.b.o === 'm' ? 2 : 1)}`;
    case '-': return `${tex(w.a)}-${n(w.b, 2)}`;
    case '*': if (w.a.o === 'n' && (w.b.o === 'z' || w.b.o === 'f' || (w.b.o === '^' && w.b.a.o !== 'n'))) return `${tex(w.a)}${tex(w.b)}`;
      return `${n(w.a, 2)}\\cdot ${n(w.b, 2)}`;
    case '/': return `\\frac{${tex(w.a)}}{${tex(w.b)}}`;
    case '^': return `${w.a.o === 'f' || w.a.o === '/' || w.a.o === '^' ? `\\left(${tex(w.a)}\\right)` : n(w.a, 9)}^{${tex(w.b)}}`;
  }
}
const zmienne = (w, z = new Set()) => { if (w && typeof w === 'object') { if (w.o === 'z' && !(w.v in STALE)) z.add(w.v); zmienne(w.a, z); zmienne(w.b, z); } return z; };
const rowne = (a, b, tol = 1e-9) => a === b || Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));

// Liczby zespolone jako [re, im]. Używane tylko, gdy w wyniku lub wpisie jest i.
const Z = { '+': (a, b) => [a[0] + b[0], a[1] + b[1]], '-': (a, b) => [a[0] - b[0], a[1] - b[1]], '*': (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  '/': (a, b) => { const m = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m]; },
  '^': (a, b) => { if (!b[1] && Number.isInteger(b[0]) && Math.abs(b[0]) < 200) { let w = [1, 0]; for (let k = 0; k < Math.abs(b[0]); k++) w = Z['*'](w, a); return b[0] < 0 ? Z['/']([1, 0], w) : w; }
    const r = Math.hypot(...a); if (!r) return [0, 0]; const l = [Math.log(r), Math.atan2(a[1], a[0])], e = Z['*'](b, l); return [Math.exp(e[0]) * Math.cos(e[1]), Math.exp(e[0]) * Math.sin(e[1])]; } };
function liczZ(w) {
  if (w.o === 'z' && w.v === 'i') return [0, 1];
  if (w.o === 'm') { const a = liczZ(w.a); return [-a[0], -a[1]]; }
  if (w.o === 'f') { const a = liczZ(w.a); if (w.v === 'sqrt') return Z['^'](a, [0.5, 0]); return a[1] ? [NaN, NaN] : [FUN[w.v](a[0]), 0]; }
  return Z[w.o] ? Z[w.o](liczZ(w.a), liczZ(w.b)) : [licz(w), 0];
}
const rowneZ = (a, b) => rowne(a[0], b[0]) && rowne(a[1], b[1]);

// Dzieli listę wyników. Średnik rozdziela zawsze; przecinek tylko, gdy średnika nie ma i liczba części się zgadza.
function lista(s, ile) {
  s = s.trim(); let c = s.split(';');
  if (c.length === 1 && ile > 1) c = s.replace(/^[\[(](.*)[\])]$/, '$1').split(',');
  else if (c.length > 1) c = s.replace(/^[\[(]([^()\[\]]*)[\])]$/, '$1').split(';');
  return c.map(x => x.trim().replace(/^[xyzt]_?\d?\s*=\s*/i, '')).filter(Boolean);
}
const przedzialy = s => { const w = []; s.replace(/[∪]|\bu\b|\bU\b|lub|i(?=\s*[(\[<])/g, ' u ').split(' u ').forEach(c => {
  const m = /^\s*[(\[<]\s*(.+?)\s*[;,]\s*(.+?)\s*[)\]>]\s*$/.exec(c); if (!m) blad('Zapisz przedziały tak: (-inf; 2) u (3; 5)'); w.push([licz(parsuj(m[1])), licz(parsuj(m[2]))]); });
  return w.sort((a, b) => a[0] - b[0]); };
const mnoga = z => ['zbior', 'wektor'].includes(z.typOdp);

// Zwraca { stan: 'ok' | 'zle' | 'blisko' | 'blad', info }
function porownaj(wpis, zad) {
  try {
    if (!wpis.trim()) blad('Pole jest puste');
    if (zad.typOdp === 'przedzialy') {
      const a = przedzialy(wpis), b = przedzialy(zad.odp);
      if (a.flat().some(Number.isNaN)) blad('Nie umiem policzyć końców przedziału');
      return { stan: a.length === b.length && a.every((p, k) => rowne(p[0], b[k][0]) && rowne(p[1], b[k][1])) ? 'ok' : 'zle' };
    }
    if (mnoga(zad)) {
      const wz = lista(zad.odp, 9).map(parsuj), u = lista(wpis, wz.length).map(parsuj);
      if (u.some(w => [...zmienne(w)].some(v => v !== 'i'))) blad('Wpisz same liczby rozdzielone średnikami');
      if (u.length !== wz.length) return zad.typOdp === 'wektor' ? { stan: 'blad', info: `Potrzebne są ${wz.length} wartości rozdzielone średnikami` } : { stan: 'zle' };
      const a = u.map(liczZ), b = wz.map(liczZ);
      if (a.flat().some(Number.isNaN)) blad('Tego wyrażenia nie da się policzyć');
      if (zad.typOdp === 'wektor') return { stan: a.every((x, k) => rowneZ(x, b[k]) || (zad.tol && !x[1] && Math.abs(x[0] - b[k][0]) <= zad.tol * Math.abs(b[k][0]))) ? 'ok' : 'zle' };
      const wolne = [...b];
      return { stan: a.every(x => { const k = wolne.findIndex(y => rowneZ(x, y)); return k >= 0 && wolne.splice(k, 1); }) ? 'ok' : 'zle' };
    }
    const calka = zad.typOdp === 'calka', u = parsuj(calka ? wpis.replace(/\+\s*c\s*$/i, '') : wpis), wz = parsuj(zad.odp), zm = zad.zm || ['x'];
    if (!zad.punkty) {
      const v = zmienne(u); if ([...v].some(q => q !== 'i')) blad('Wynik ma być liczbą, bez ' + [...v].join(', '));
      const a = liczZ(u), b = liczZ(wz);
      if (a.some(Number.isNaN)) blad('Tego wyrażenia nie da się policzyć');
      const tol = zad.tol;
      if (rowneZ(a, b) || (zad.tol && Math.abs(a[0] - b[0]) <= tol * Math.abs(b[0]) && !a[1])) return { stan: 'ok' };
      return !zad.tol && Number.isFinite(a[0]) && Number.isFinite(b[0]) && Math.hypot(a[0] - b[0], a[1] - b[1]) <= 0.01 * Math.max(0.1, Math.hypot(...b))
        ? { stan: 'blisko', info: 'Blisko, ale podaj wartość dokładną, np. ułamek' } : { stan: 'zle' };
    }
    const obce = [...zmienne(u)].filter(v => !zm.includes(v)); if (obce.length) blad('Nieznany symbol: ' + obce.join(', '));
    const roz = [];
    for (const p of zad.punkty) {
      const war = Object.fromEntries(zm.map((v, k) => [v, Array.isArray(p) ? p[k] : p])), a = licz(u, war), b = licz(wz, war);
      if (!Number.isFinite(b)) continue;
      if (!Number.isFinite(a) || (!calka && !rowne(a, b))) return { stan: 'zle' };
      roz.push(a - b);
    }
    if (roz.length < 3) blad('Nie udało się porównać wyniku');
    return { stan: !calka || roz.every(d => rowne(d, roz[0])) ? 'ok' : 'zle' };
  } catch (e) { return { stan: 'blad', info: e.message }; }
}
// Podgląd tego, jak aplikacja odczytała wpis
function podglad(wpis, zad) {
  if (zad.typOdp === 'przedzialy') { przedzialy(wpis); return null; }
  if (mnoga(zad)) return lista(wpis, lista(zad.odp, 9).length).map(c => tex(parsuj(c))).join(',\\quad ');
  return tex(parsuj(zad.typOdp === 'calka' ? wpis.replace(/\+\s*c\s*$/i, '') : wpis));
}
const api = { parsuj, licz, tex, porownaj, podglad };
if (typeof module !== 'undefined') module.exports = api; else window.WYR = api;
})();
