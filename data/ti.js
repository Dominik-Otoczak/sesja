// TI: pytania własne na podstawie slajdów 2025/26 i tematów zeszłorocznego testu. Ciąg dalszy w ti2.js.
(() => {
const r = String.raw;
const Q = (id, polecenie, opcje, wyjasnienie, n = 1, spr) => ({ id, typ: 'test', poziom: 1, polecenie, opcje, dobre: [...Array(n).keys()], wyjasnienie, ...(spr ? { spr: { py: spr } } : {}) });
const L = (id, polecenie, wzor, odp, wskazowka, t) => ({ id, typ: 'latex', poziom: 1, polecenie, wzor, typOdp: 'latex', odp, wskazowka, kroki: [t], nazwa: 'Zapisz w LaTeX-u' + (id.endsWith('01') ? ': ułamek' : '') });
const D = (id, zrodlo, teoria, pulapki, zadania) => BAZA.dodajDzial({ id, przedmiot: 'ti', zrodlo, teoria, metody: [], pulapki, zadania: zadania.map(z => z.opcje ? { ...z, wiele: true } : z) }); // jak na teście: zawsze pola wielokrotnego wyboru

D('ti-podstawy', 'Podstawy IT', [ r`Przedrostki SI: k to $10^3$, M to $10^6$, G to $10^9$. Dwójkowe: Ki to $2^{10}$, Mi to $2^{20}$.`, 'Bajt to 8 bitów. Szybkość łącza podaje się w bitach na sekundę, rozmiar pliku w bajtach.', 'NTP to protokół warstwy aplikacji, który synchronizuje czas. Używa UDP, port 123.' ],
 [ 'Mb/s to nie MB/s. Różnica to 8 razy.' ],
 [
  Q('ti-pod-01', 'Ile herców to 1 GHz?', [r`$10^9$`, r`$2^{30}$`, r`$10^6$`, r`$10^{12}$`], 'Herce mają przedrostki dziesiętne. 1024 pojawia się tylko przy pamięci.'),
  Q('ti-pod-03', 'Co jest prawdą o protokole NTP?', ['Synchronizuje czas', 'Działa w warstwie aplikacji', 'Działa w warstwie fizycznej', 'Służy do przesyłania poczty'], 'NTP działa ponad UDP, a pocztę obsługują SMTP, POP i IMAP.', 2),
  Q('ti-pod-04', 'Ile to jest 101101 w systemie dwójkowym?', ['45', '53', '37', '90'], r`$32+8+4+1=45$.`, 1, "[k for k,v in enumerate([45,53,37,90]) if v==int('101101',2)]"),
  Q('ti-pod-05', 'Co daje redundancja w systemach informatycznych?', ['Może zwiększyć niezawodność kosztem dodatkowych zasobów', 'Zawsze przyspiesza obliczenia', 'Usuwa potrzebę kopii zapasowych', 'Jest zawsze błędem projektowym'], 'Zapasowy dysk lub serwer pomaga, a powielone dane w źle zaprojektowanej bazie szkodzą. To zależy od zastosowania.'),
  Q('ti-pod-06', 'Do jakich zadań nadają się sieci neuronowe?', ['Klasyfikacja', 'Regresja', 'Generowanie tekstu', 'Żadne z wymienionych'], 'Wszystkie trzy to typowe zastosowania.', 3) ]);

D('ti-latex', 'LaTeX i Beamer. Na zeszłorocznym teście 3 z 15 pytań dotyczyły LaTeX-a', [
  r`LaTeX to system składu tekstu, a nie edytor. Dokument: \documentclass{article}, potem \begin{document} i \end{document}.`,
  r`Wzór w linii stoi między znakami dolara. Indeks górny to ^, dolny to _. Obejmują tylko jeden znak, chyba że użyjesz klamer: a^{10}.`,
  r`Najczęstsze polecenia: \frac{a}{b}, \sqrt{x}, \sum, \int, \lim, \alpha, \infty, \cdot, \le, \ne.`,
  r`Beamer: \documentclass{beamer}, każdy slajd to środowisko frame. Odkrywanie po kolei: \pause.` ],
 [ r`a^10 daje jedynkę w wykładniku i zero obok. Potrzebne są klamry.`, r`Znaki %, $, &, #, _ mają znaczenie specjalne. W tekście pisz je z ukośnikiem, np. \%.`, 'Spis treści i odnośniki wymagają dwóch kompilacji.' ],
 [
  L('ti-lat-01', 'Napisz kod, który da taki wzór (bez znaków dolara).', r`\frac{x+1}{y}`, r`\frac{x+1}{y}`, r`Polecenie \frac ma dwa argumenty w klamrach.`, r`Kod: \frac{x+1}{y}`),
  L('ti-lat-02', 'Napisz kod, który da taki wzór (bez znaków dolara).', r`a^{10}+b_{12}`, r`a^{10}+b_{12}`, 'Wykładnik i indeks mają po dwa znaki, więc potrzebne są klamry.', r`Kod: a^{10}+b_{12}`),
  L('ti-lat-03', 'Napisz kod, który da taki wzór (bez znaków dolara).', r`\sqrt{x^2+y^2}`, r`\sqrt{x^2+y^2}`, r`Pierwiastek to \sqrt.`, r`Kod: \sqrt{x^2+y^2}`),
  L('ti-lat-04', 'Napisz kod, który da taki wzór (bez znaków dolara).', r`\sum_{k=1}^{n}k^2`, r`\sum_{k=1}^{n}k^2`, r`Granice sumy zapisujesz jak indeksy: _ i ^.`, r`Kod: \sum_{k=1}^{n}k^2`),
  L('ti-lat-05', 'Napisz kod, który da taki wzór (bez znaków dolara).', r`\int_0^{\pi}\sin x\,dx`, r`\int_0^{\pi}\sin x\,dx`, r`Sinus to \sin, a mały odstęp przed dx to \,`, r`Kod: \int_0^{\pi}\sin x\,dx`),
  Q('ti-lat-06', 'Co pokaże zapis x_1^2 w trybie matematycznym?', [r`$x_1^2$`, r`$x_{1^2}$`, r`$x\_1^2$`, r`$x^{1^2}$`], 'Indeks dolny i górny odnoszą się do tego samego x i stoją nad sobą.'),
  Q('ti-lat-07', 'Co pokaże zapis x^23 w trybie matematycznym?', [r`$x^23$`, r`$x^{23}$`, r`$x_{23}$`, r`$x\cdot23$`], 'Bez klamer do wykładnika trafia tylko pierwszy znak.'),
  Q('ti-lat-08', 'Czym jest LaTeX?', ['Systemem składu tekstu', 'Edytorem tekstu typu Word', 'Programem do rysowania', 'Językiem baz danych'], 'Kod możesz pisać w dowolnym edytorze. LaTeX zamienia go na gotowy dokument.'),
  Q('ti-lat-09', 'Które środowisko tworzy slajd w Beamerze?', ['frame', 'slide', 'page', 'beamer'], r`\begin{frame} ... \end{frame}. Słowo beamer to nazwa klasy dokumentu.`),
  Q('ti-lat-10', 'Jak w LaTeX-u wpisać znak procentu w tekście?', [r`\%`, '%', '%%', r`\percent`], 'Samo % zaczyna komentarz i reszta linii znika.') ]);

D('ti-arkusze', 'Arkusze kalkulacyjne, Solver, VBA', [ 'Adres względny A1 zmienia się przy kopiowaniu. Znak $ blokuje to, przed czym stoi: $A1 kolumnę, A$1 wiersz, $A$1 jedno i drugie.', 'Kopiowanie o 2 wiersze w dół zwiększa niezablokowane numery wierszy o 2. Kolumny zmieniają się przy kopiowaniu w bok.', 'Solver: komórka celu (min, max lub wartość), komórki zmieniane, ograniczenia.' ],
 [ r`Minimum funkcji rosnącej z ograniczeniem A1 ≥ 2 wypada na granicy, czyli w 2.`, 'Średnia pomija puste komórki, ale liczy zera.' ],
 [
  Q('ti-ark-01', 'Formuła =SUMA(A$1:B4) stoi w C1. Jaka będzie po skopiowaniu do C3?', ['=SUMA(A$1:B6)', '=SUMA(A$3:B6)', '=SUMA(A$1:B4)', '=SUMA(C$1:D6)'], 'Dwa wiersze w dół: 4 zmienia się w 6, a zablokowana jedynka zostaje. Kolumny bez zmian.'),
  Q('ti-ark-02', 'Formuła =$A1*B$1 stoi w B2. Jaka będzie po skopiowaniu do D3?', ['=$A2*D$1', '=$A2*B$2', '=$C2*D$1', '=$A1*D$1'], 'Przesunięcie: 2 kolumny w prawo i 1 wiersz w dół. A i drugi numer wiersza są zablokowane.'),
  Q('ti-ark-03', 'W A2 jest =A1^2-4*A1. Solver minimalizuje A2, zmieniając A1 bez ograniczeń. Co znajdzie w A1?', ['2', '0', '4', '-4'], r`Parabola $x^2-4x$ ma wierzchołek w $x=2$.`, 1, '[0] if solve(diff(x**2-4*x,x),x)==[2] else [9]'),
  Q('ti-ark-04', 'W A2 jest =LN(A1). Solver minimalizuje A2 z warunkami: A1 całkowite i A1 ≥ 3. Jaką wartość ustawi w A1?', ['3', '1', '0', 'Zgłosi błąd'], 'Logarytm rośnie, więc najmniejsza wartość jest dla najmniejszego dozwolonego A1.'),
  Q('ti-ark-05', 'Który adres jest w pełni bezwzględny?', ['$B$7', 'B7', '$B7', 'B$7'], 'Dolar musi stać przed kolumną i przed wierszem.'),
  Q('ti-ark-06', 'Co zwróci =JEŻELI(5>3;"tak";"nie")?', ['tak', 'nie', 'PRAWDA', 'błąd'], 'Warunek jest prawdziwy, więc zwracany jest drugi argument.') ]);

D('ti-sql', 'Bazy danych i SQL', [ 'DDL opisuje strukturę: CREATE, ALTER, DROP. DML działa na danych: INSERT, UPDATE, DELETE, a na wykładzie także SELECT. DCL to uprawnienia: GRANT, REVOKE.', 'Kolejność w zapytaniu: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.', 'Klucz główny jednoznacznie wskazuje wiersz. Klucz obcy wskazuje klucz w innej tabeli.' ],
 [ 'DROP TABLE usuwa całą tabelę, a DELETE FROM tylko wiersze.', 'UPDATE i DELETE bez WHERE działają na wszystkich wierszach.', 'WHERE filtruje wiersze przed grupowaniem, HAVING grupy po nim.' ],
 [
  Q('ti-sql-01', 'Które polecenia należą do DDL?', ['CREATE', 'ALTER', 'INSERT', 'UPDATE'], 'INSERT i UPDATE zmieniają dane, więc to DML.', 2),
  Q('ti-sql-02', 'Czym różni się DROP TABLE t od DELETE FROM t?', ['DROP usuwa tabelę ze strukturą, DELETE tylko wiersze', 'DELETE usuwa tabelę, DROP tylko wiersze', 'Niczym', 'DROP działa tylko z WHERE'], 'Po DELETE tabela istnieje i jest pusta.'),
  Q('ti-sql-03', 'Tabela t ma w kolumnie x wartości 1, 2, 2, NULL. Co zwróci SELECT COUNT(x) FROM t?', ['3', '4', '2', '5'], 'COUNT(kolumna) pomija NULL. COUNT(*) dałoby 4, a COUNT(DISTINCT x) 2.', 1, "(lambda d: [[3,4,2,5].index((d.execute('create table t(x)'),d.executemany('insert into t values(?)',[(1,),(2,),(2,),(None,)]),d.execute('select count(x) from t').fetchone()[0])[2])])(__import__('sqlite3').connect(':memory:'))"),
  Q('ti-sql-04', 'Którym poleceniem wybierzesz grupy, w których jest więcej niż 5 wierszy?', ['HAVING COUNT(*) > 5', 'WHERE COUNT(*) > 5', 'ORDER BY COUNT(*) > 5', 'LIMIT 5'], 'Funkcji agregującej nie wolno użyć w WHERE, bo działa przed grupowaniem.'),
  Q('ti-sql-05', 'Do czego służy klucz obcy?', ['Wskazuje wiersz w innej tabeli', 'Szyfruje dane w tabeli', 'Sortuje wyniki', 'Przyspiesza każde zapytanie'], 'Dzięki niemu baza pilnuje, żeby odwołanie nie prowadziło donikąd.'),
  Q('ti-sql-06', 'Co zrobi UPDATE pracownicy SET pensja = 5000?', ['Ustawi 5000 wszystkim pracownikom', 'Zgłosi błąd, bo brakuje WHERE', 'Zmieni tylko pierwszy wiersz', 'Doda nowego pracownika'], 'Brak WHERE oznacza wszystkie wiersze.', 1, "(lambda d: [0] if (d.execute('create table p(z)'),d.executemany('insert into p values(?)',[(1,),(2,)]),d.execute('update p set z=5000'),d.execute('select count(*) from p where z=5000').fetchone()[0])[3]==2 else [9])(__import__('sqlite3').connect(':memory:'))") ]);

D('ti-obliczenia', 'Obliczenia matematyczne', [ 'Obliczenia symboliczne działają na wzorach i dają wynik dokładny. Numeryczne dają przybliżenie.', 'WolframAlpha to witryna, która jest interfejsem do programu Mathematica (obliczenia symboliczne) i przyjmuje pytania w języku naturalnym.', 'MATLAB to system wektorowych obliczeń numerycznych z własnym językiem. Simulink służy do modelowania obiektów dynamicznych.', 'Liczby zmiennoprzecinkowe mają skończoną dokładność.' ],
 [ '0,1 + 0,2 w komputerze nie równa się dokładnie 0,3. Porównuj z tolerancją.' ],
 [
  Q('ti-obl-01', 'Co jest wynikiem obliczenia symbolicznego całki z x?', [r`$\frac{x^2}{2}+C$`, '0,5', 'Wykres funkcji x', 'Błąd zaokrąglenia'], 'Obliczenia symboliczne zwracają wzór.'),
  Q('ti-obl-02', 'Dlaczego w większości języków 0.1 + 0.2 == 0.3 daje fałsz?', ['Ułamków 0,1 i 0,2 nie da się zapisać dokładnie w systemie dwójkowym', 'Komputer dodaje tylko liczby całkowite', 'Znak == porównuje napisy', 'To błąd procesora'], 'Powstaje mały błąd zaokrąglenia.', 1, '[0] if 0.1+0.2!=0.3 else [9]'),
  Q('ti-obl-03', 'Czym jest WolframAlpha?', ['Serwisem internetowym do obliczeń i pytań o fakty', 'Arkuszem kalkulacyjnym', 'Systemem operacyjnym', 'Językiem znaczników'], 'Działa w przeglądarce. Korzysta z silnika Mathematiki.') ]);

D('ti-systemy', 'Systemy operacyjne i języki skryptowe', [ 'Program działa na poziomie użytkownika albo jądra. Do sprzętu dostaje się przez wywołania systemowe.', 'Proces ma własną pamięć. Wątki jednego procesu dzielą pamięć.', 'Prawa w Linuksie: r = 4, w = 2, x = 1, po kolei dla właściciela, grupy i innych. 755 to rwxr-xr-x.', 'Języki skryptowe są zwykle interpretowane, np. Bash i Python. Potok | przekazuje wynik jednego programu do drugiego.' ],
 [ 'Znak > nadpisuje plik, a >> dopisuje na końcu.', 'rm nie przenosi do kosza.' ],
 [
  Q('ti-sys-01', 'Na jakich poziomach działają programy w systemie operacyjnym?', ['Użytkownika i jądra', 'Sprzętu i BIOS-u', 'Edytora i kompilatora', 'Klienta i serwera'], 'Zwykłe programy działają na poziomie użytkownika, a sterowniki i rdzeń systemu na poziomie jądra.'),
  Q('ti-sys-02', 'Co oznacza chmod 640 plik?', ['Właściciel: odczyt i zapis, grupa: odczyt, inni: nic', 'Wszyscy: odczyt i zapis', 'Właściciel: wszystko, grupa: odczyt, inni: odczyt', 'Grupa: odczyt i zapis, inni: odczyt'], '6 = 4 + 2, 4 = odczyt, 0 = brak praw.', 1, "[0] if __import__('stat').filemode(0o100640)=='-rw-r-----' else [9]"),
  Q('ti-sys-03', 'Czym różnią się wątki od procesów?', ['Wątki jednego procesu mają wspólną pamięć', 'Procesy zawsze mają wspólną pamięć', 'Wątek może istnieć bez procesu', 'Proces może mieć tylko jeden wątek'], 'Procesy są od siebie odizolowane.'),
  Q('ti-sys-04', 'Co zrobi polecenie ls | wc -l?', ['Policzy pozycje wypisane przez ls', 'Policzy znaki w pliku wc', 'Usunie puste linie', 'Zapisze listę do pliku wc'], 'Potok przekazuje listę do wc, a opcja -l liczy linie.'),
  Q('ti-sys-05', 'Które języki są zwykle używane jako skryptowe?', ['Bash', 'Python', 'C', 'C++'], 'C i C++ kompiluje się do kodu maszynowego przed uruchomieniem.', 2),
  Q('ti-sys-06', 'Czym różni się > od >> w Bashu?', ['> nadpisuje plik, >> dopisuje na końcu', '> dopisuje, >> nadpisuje', '> czyta plik, >> zapisuje', 'Niczym'], 'Oba przekierowują wyjście programu do pliku.') ]);

D('ti-bezp', 'Bezpieczeństwo i wyszukiwanie informacji', [ 'Symetryczne (DES, AES): jeden wspólny klucz, szybkie. DES ma klucz 56 bitów i jest złamany, AES ma 128, 192 lub 256. Asymetryczne (RSA): klucz publiczny i prywatny, wolne.', 'W praktyce łączy się oba: asymetrycznie uzgadnia się klucz, a dane szyfruje symetrycznie.', 'Podpis: skrót dokumentu + klucz prywatny nadawcy. Sprawdza się go kluczem publicznym. Skrótu nie da się odwrócić.' ],
 [ 'Szyfrujesz kluczem publicznym odbiorcy, a podpisujesz swoim prywatnym. Łatwo to pomylić.', 'Skrót (hash) to nie szyfrowanie.' ],
 [
  Q('ti-bez-01', 'Co jest prawdą o szyfrowaniu symetrycznym?', ['Obie strony używają tego samego klucza', 'Jest szybsze od asymetrycznego', 'Wymaga pary kluczy: publicznego i prywatnego', 'Jego przykładem jest RSA'], 'Para kluczy i RSA dotyczą szyfrowania asymetrycznego.', 2),
  Q('ti-bez-02', 'Którym kluczem podpisujesz dokument?', ['Swoim prywatnym', 'Swoim publicznym', 'Publicznym odbiorcy', 'Prywatnym odbiorcy'], 'Tylko Ty masz swój klucz prywatny, a sprawdzić podpis może każdy Twoim publicznym.'),
  Q('ti-bez-03', 'Chcesz wysłać poufną wiadomość do Ani. Którym kluczem ją szyfrujesz?', ['Publicznym Ani', 'Prywatnym Ani', 'Swoim publicznym', 'Swoim prywatnym'], 'Odczyta ją tylko klucz prywatny Ani.'),
  Q('ti-bez-04', 'Jakie cechy ma kryptograficzna funkcja skrótu?', ['Zawsze daje wynik tej samej długości', 'Z wyniku nie da się praktycznie odtworzyć danych', 'Wymaga klucza prywatnego', 'Zmniejsza plik tak, że można go rozpakować'], 'Skrót to nie kompresja ani szyfrowanie.', 2) ]);
})();
