// Postęp w localStorage. Klucz i format mają wersję, żeby aktualizacja nie kasowała danych.
(() => {
const KLUCZ = 'sesja-postep', WERSJA = 1, DNI = { nie: 1, prawie: 3, umiem: 7 };
const ODSTEP = [1, 2, 4, 8, 16, 30]; // fiszka: każde „umiem” z rzędu odsuwa ją dalej, „nie umiem” cofa na początek
const pusty = () => ({ wersja: WERSJA, zadania: {}, terminy: {}, proby: [], motyw: 'auto', xp: 0, dni: {}, fiszki: {}, lekcje: {} });
const dzien = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plus = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return dzien(d); };
const DATA = /^\d{4}-\d{2}-\d{2}$/, TERMIN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

// Przepuszcza tylko znane pola o poprawnych typach. Nieznane id zadań zostają (mogą być z nowszej wersji).
function sprawdz(o) {
  if (!o || typeof o !== 'object' || o.wersja !== WERSJA || !o.zadania || typeof o.zadania !== 'object') throw new Error('To nie jest plik postępu z tej aplikacji');
  const p = pusty();
  for (const [id, z] of Object.entries(o.zadania))
    if (/^[a-z0-9-]{1,40}$/.test(id) && z && z.ocena in DNI && DATA.test(z.data) && DATA.test(z.nast))
      p.zadania[id] = { ocena: z.ocena, data: z.data, nast: z.nast, ile: Number.isInteger(z.ile) ? z.ile : 1, od: DATA.test(z.od) ? z.od : z.data };
  for (const [id, t] of Object.entries(o.terminy || {})) if (/^[a-z]{1,10}$/.test(id) && TERMIN.test(t)) p.terminy[id] = t;
  if (Array.isArray(o.proby)) p.proby = o.proby.filter(x => x && DATA.test(x.data) && Number.isFinite(x.pkt) && Number.isFinite(x.max) && typeof x.przedmiot === 'string')
    .slice(-50).map(({ data, pkt, max, przedmiot }) => ({ data, pkt, max, przedmiot }));
  if (['auto', 'jasny', 'ciemny'].includes(o.motyw)) p.motyw = o.motyw;
  if (Number.isInteger(o.xp) && o.xp >= 0) p.xp = o.xp;
  for (const [d, n] of Object.entries(o.dni || {})) if (DATA.test(d) && Number.isInteger(n)) p.dni[d] = n;
  for (const [id, f] of Object.entries(o.fiszki || {})) if (/^[a-z0-9-]{1,30}\.\d{1,3}$/.test(id) && f && Number.isInteger(f.p) && f.p >= 0 && f.p < ODSTEP.length && DATA.test(f.nast)) p.fiszki[id] = { p: f.p, nast: f.nast };
  for (const [id, d] of Object.entries(o.lekcje || {})) if (/^[a-z0-9-]{1,30}$/.test(id) && DATA.test(d)) p.lekcje[id] = d;
  if (!o.dni) for (const x of Object.values(p.zadania)) { p.dni[x.data] = 1; p.xp += 10; } // postęp z wersji 1.x
  return p;
}
// W aplikacji na Androida zapis idzie też od razu na dysk telefonu. localStorage robi to z opóźnieniem.
const TEL = window.AndroidSesja;
let stan = pusty(), awaria = false;
try { const s = (TEL && TEL.wczytaj()) || localStorage.getItem(KLUCZ); if (s) stan = sprawdz(JSON.parse(s)); }
catch (e) { // uszkodzonych danych nie nadpisujemy po cichu
  try { localStorage.setItem(KLUCZ + '-kopia', localStorage.getItem(KLUCZ)); } catch (_) { awaria = true; }
}
const zapisz = () => { const s = JSON.stringify(stan); awaria = TEL ? !TEL.zachowaj(s) : false; try { localStorage.setItem(KLUCZ, s); } catch (e) { if (!TEL) awaria = true; } };

window.POSTEP = {
  get stan() { return stan; }, get awaria() { return awaria; }, dzien, zapisz,
  ocen(id, ocena) { const z = stan.zadania[id]; stan.zadania[id] = { ocena, data: dzien(), nast: plus(DNI[ocena]), ile: (z ? z.ile : 0) + 1, od: z ? z.od : dzien() }; zapisz(); },
  fiszka(id, ok) { const f = stan.fiszki[id], p = ok ? Math.min(f ? f.p + 1 : 1, ODSTEP.length - 1) : 0; stan.fiszki[id] = { p, nast: plus(ODSTEP[p]) }; zapisz(); },
  lekcja(d) { const nowa = !stan.lekcje[d]; if (nowa) { stan.lekcje[d] = dzien(); zapisz(); } return nowa; },
  dodajXp(n) { stan.xp += n; stan.dni[dzien()] = (stan.dni[dzien()] || 0) + n; zapisz(); },
  doPowtorki: id => { const z = stan.zadania[id]; return !!z && z.nast <= dzien(); },
  eksport: () => JSON.stringify(stan, null, 1),
  import(tekst) { let o; try { o = JSON.parse(tekst); } catch (e) { throw new Error('Plik nie jest poprawnym JSON-em'); } stan = sprawdz(o); zapisz(); }
};
})();
