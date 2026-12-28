#!/usr/bin/env python3
"""Kompiluje każdy pełny program z danych (-Wall -Wextra -Werror, ASan+UBSan) i uruchamia testy."""
import json, subprocess, sys, tempfile, pathlib, datetime
K = pathlib.Path(__file__).resolve().parent.parent
NODE = r"""global.window=global;const fs=require('fs'),v=require('vm'),k=process.argv[1];
for(const f of ['przedmioty.js',...fs.readdirSync(k+'/data').filter(f=>f!='przedmioty.js').sort()]) v.runInThisContext(fs.readFileSync(k+'/data/'+f,'utf8'),{filename:f});
console.log(JSON.stringify(Object.values(BAZA.dzialy).flatMap(d=>d.zadania).filter(z=>(z.kod&&!z.spr)||z.rozwKod).concat(Object.entries(BAZA.lekcje).filter(([,l])=>l.prz.kod).map(([d,l])=>({id:'lekcja '+d,kod:l.prz.kod,odp:l.prz.wy,jezyk:l.prz.jezyk})))));"""
zad = json.loads(subprocess.run(['node', '-e', NODE, str(K)], capture_output=True, text=True, check=True).stdout)
out = [f'# Raport: kod C/C++\n\nData: {datetime.date.today()}. Flagi: `-Wall -Wextra -Werror -fsanitize=address,undefined`.\n', '| Zadanie | Kompilacja | Testy | Stan |', '|---|---|---|---|']; zle = 0
from concurrent.futures import ThreadPoolExecutor
F = ['-g', '-Wall', '-Wextra', '-Werror', '-fsanitize=address,undefined', '-fno-sanitize-recover=all']
def jeden(z):
    """Kompiluje jako C11 i C++17 (kolokwium dopuszcza oba), każdy test w pustym katalogu."""
    kod = (z.get('rozwKod') or z['kod']) + '\n\n' + z.get('main', '')
    testy = z.get('testy') or [{'we': '', 'wy': z['odp']}]; b, ok = '', 0
    if z.get('jezyk') in ('py', 'sh'):  # Python i Bash: sam test wyjścia
        with tempfile.TemporaryDirectory() as d:
            f = pathlib.Path(d) / 'a'; f.write_text(kod)
            for t in testy:
                w = subprocess.run((['python3', '-I'] if z['jezyk'] == 'py' else ['bash']) + [str(f)], input=t['we'], capture_output=True, text=True, timeout=20, cwd=d)
                if w.returncode == 0 and not w.stderr and w.stdout.strip() == t['wy'].strip(): ok += 1
                else: b += f" wejście {t['we']!r}: {w.stdout.strip()!r} {w.stderr[:150]}"
        return z['id'], z['jezyk'], ok, len(testy), b
    warianty = [('cpp', ['g++', '-std=c++17'])] if z.get('jezyk') == 'cpp' else [('c', ['gcc', '-std=c11']), ('cpp', ['g++', '-std=c++17'])]
    with tempfile.TemporaryDirectory() as d:
        for roz, komp in warianty:
            src = pathlib.Path(d) / f'a.{roz}'; src.write_text(kod); exe = f'{d}/{roz}.out'
            k = subprocess.run(komp + F + [str(src), '-o', exe], capture_output=True, text=True)
            if k.returncode: b += f' [{roz}] ' + k.stderr.strip()[:300].replace('\n', ' '); continue
            for t in testy:
                with tempfile.TemporaryDirectory() as cwd:
                    w = subprocess.run([exe], input=t['we'], capture_output=True, text=True, timeout=20, cwd=cwd)
                if w.returncode == 0 and not w.stderr and w.stdout.strip() == t['wy'].strip(): ok += 1
                else: b += f" [{roz}] wejście {t['we']!r}: {w.stdout.strip()!r}, kod {w.returncode} {w.stderr[:150]}"
    return z['id'], len(warianty), ok, len(testy) * len(warianty), b
with ThreadPoolExecutor(8) as ex:
    for i, ile, ok, wsz, b in ex.map(jeden, zad):
        zle += bool(b); out.append(f"| {i} | { {'py': 'Python', 'sh': 'Bash', 1: 'C++', 2: 'C i C++'}[ile] } | {ok}/{wsz} | {'OK' if not b else 'BŁĄD:' + b} |")
out.append(f'\nRazem: {len(zad)} programów, błędnych: {zle}.'); (K / 'raporty/kod.md').write_text('\n'.join(out) + '\n'); print('\n'.join(l for l in out if 'BŁĄD' in l or 'Razem' in l)); sys.exit(bool(zle))
