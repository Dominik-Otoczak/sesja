// Dalszy ciąg TI według slajdów 2025/26 (w0-w12).
(() => {
const r = String.raw;
const Q = (id, polecenie, opcje, wyjasnienie, n = 1, spr) => ({ id, typ: 'test', poziom: 1, polecenie, opcje, dobre: [...Array(n).keys()], wiele: true, wyjasnienie, ...(spr ? { spr: { py: spr } } : {}) });
const D = (id, zrodlo, teoria, pulapki, zadania, metody = []) => BAZA.dodajDzial({ id, przedmiot: 'ti', zrodlo, teoria, metody, pulapki, zadania });
const dodaj = (id, teoria, zadania) => { const d = BAZA.dzialy[id]; d.teoria.push(...teoria); d.zadania.push(...BAZA.normuj(zadania)); };

dodaj('ti-latex', [ r`Beamer: \titlepage wstawia stronę tytułową, \alert{...} wyróżnia tekst. Slajd z kodem (verbatim, lstlisting) wymaga \begin{frame}[fragile].`, r`Równania: equation numeruje, \[ \] nie numeruje. Odnośnik: \label{...} i \ref{...}, cytowanie: \cite{...}.` ], [
  Q('ti-lat-11', 'Które polecenie w Beamerze odsłania punkty po kolei?', [r`\pause`, r`\next`, r`\newpage`, r`\break`], r`Bardziej szczegółowo robi to \uncover<2->{...} albo \item<2->.`),
  Q('ti-lat-12', 'Co trzeba dodać do ramki, w której jest kod programu (verbatim)?', ['[fragile]', '[code]', '[plain]', '[h!]'], r`Zapis: \begin{frame}[fragile]. Bez tego kompilacja się wysypie.`),
  Q('ti-lat-13', 'Które środowisko numeruje równanie?', ['equation', r`\[ \]`, 'itemize', 'center'], r`Zapis \[ \] daje równanie wyśrodkowane bez numeru.`),
  Q('ti-lat-14', 'Jak odwołać się w tekście do numeru rysunku?', [r`\label przy rysunku i \ref w tekście`, r`\caption w tekście`, r`\cite przy rysunku`, 'Wpisać numer ręcznie'], r`\caption tworzy podpis, a \cite służy do bibliografii.`),
  Q('ti-lat-15', 'Czym różnią się enumerate i itemize?', ['enumerate numeruje punkty, itemize daje wypunktowanie', 'itemize numeruje punkty, enumerate daje wypunktowanie', 'enumerate działa tylko w Beamerze', 'Niczym'], r`W obu każdy punkt zaczyna się od \item.`) ]);

dodaj('ti-arkusze', [ 'VBA: edytor otwiera ALT+F11. Sub to procedura bez wyniku, Function zwraca wartość przez przypisanie do swojej nazwy. VBA nie działa poza aplikacją Office.', 'Błędy w VBA: On Error Resume Next pomija błąd, On Error GoTo 0 wraca do zatrzymywania programu.', 'Programowanie liniowe: liniowa funkcja celu i liniowe ograniczenia. Optimum leży w wierzchołku obszaru.' ], [
  Q('ti-ark-07', 'Co robi On Error Resume Next?', ['Pomija błąd i wykonuje dalej', 'Zatrzymuje program i pokazuje błąd', 'Uruchamia program od początku', 'Wypisuje numer błędu'], 'Zatrzymanie z komunikatem przywraca On Error GoTo 0. Numer błędu to Err.Number.'),
  Q('ti-ark-08', 'Czym Function różni się od Sub w VBA?', ['Function zwraca wartość', 'Sub zwraca wartość', 'Function nie może mieć parametrów', 'Sub działa tylko w Wordzie'], 'Wynik zwraca się przez przypisanie do nazwy funkcji, np. oblicz = x*x.'),
  Q('ti-ark-09', 'Kiedy kończy się pętla Do Until x > 5?', ['Gdy x stanie się większe od 5', 'Gdy x przestanie być większe od 5', 'Zawsze po 5 obrotach', 'Nigdy'], 'Until znaczy „aż do”. Odwrotnie działa Do While.'),
  Q('ti-ark-10', 'Do czego służy tablica przestawna?', ['Do podsumowywania i grupowania danych w raport', 'Do rysowania wzorów', 'Do blokowania komórek', 'Do pisania makr'], 'Wykres przestawny pokazuje to samo podsumowanie graficznie.'),
  { id: 'ti-ark-11', typ: 'test', poziom: 2, polecenie: r`Zmaksymalizuj zysk $6x+4y$ przy ograniczeniach $0\le x\le3$, $0\le y\le5$, $x+y\le6$. Podaj $x;\ y;$ zysk.`, typOdp: 'wektor', odp: '3;3;30', odpTex: r`x=3,\ y=3,\ \text{zysk}=30`, spr: { py: '(lambda m: [m[1],m[2],m[0]])(max((6*i+4*j,i,j) for i in range(4) for j in range(6) if i+j<=6))' }, wskazowka: r`Bardziej opłaca się $x$. Weź go tyle, ile można.`, kroki: [ r`$x$ daje więcej za sztukę, więc $x=3$.`, r`Zostaje $y\le6-3=3$.`, r`Zysk: $18+12=30$. Tak samo zadziała Solver metodą simplex.` ] } ]);

dodaj('ti-sql', [ 'Transakcja ma cechy ACID: niepodzielność, integralność (spójność), izolacja, trwałość. COMMIT zatwierdza, ROLLBACK wycofuje.', 'Indeks przyspiesza wyszukiwanie. B-drzewo to typ podstawowy, a bitmapowy pasuje do kolumn o niewielu różnych wartościach.', 'Uwierzytelnienie sprawdza, kim jesteś. Autoryzacja sprawdza, co Ci wolno.' ], [
  Q('ti-sql-07', 'Co oznacza niepodzielność transakcji?', ['Wykona się cała albo wcale', 'Może ją uruchomić tylko jeden użytkownik', 'Trwa najwyżej sekundę', 'Jej skutki znikają po restarcie'], 'To A w skrócie ACID (atomicity). Pozostawanie skutków w bazie to trwałość.'),
  Q('ti-sql-08', 'Dla jakiej kolumny pasuje indeks bitmapowy?', ['Dla kolumny o niewielu różnych wartościach', 'Dla kolumny z numerem PESEL', 'Dla klucza głównego', 'Dla każdej kolumny z tekstem'], 'Czyli o niskiej kardynalności, np. płeć lub status.'),
  Q('ti-sql-09', 'Czym różni się uwierzytelnienie od autoryzacji?', ['Pierwsze ustala tożsamość, drugie uprawnienia', 'Pierwsze ustala uprawnienia, drugie tożsamość', 'Pierwsze szyfruje dane, drugie robi kopię', 'Niczym'], 'Najpierw login i hasło, potem sprawdzenie, do czego masz dostęp.'),
  Q('ti-sql-10', 'Które bazy należą do nierelacyjnych (NoSQL)?', ['Przechowujące pary klucz-wartość', 'Złożone z tabel połączonych kluczami', 'Pliki Excela', 'MS SQL i Oracle'], 'MS SQL i Oracle to bazy relacyjne.'),
  Q('ti-sql-11', 'Który związek wymaga zwykle dodatkowej tabeli łączącej?', ['wiele do wielu', '1 do 1', '1 do wielu', 'Żaden'], 'Np. studenci i kursy: tabela zapisów ma dwa klucze obce.'),
  Q('ti-sql-12', 'Które polecenie zmienia strukturę tabeli?', ['ALTER TABLE', 'UPDATE', 'INSERT INTO', 'SELECT'], 'ALTER należy do DDL. UPDATE zmienia dane, a nie strukturę.') ]);

dodaj('ti-obliczenia', [ r`W MATLAB-ie operator z kropką działa na każdym elemencie: x.^2 podnosi do kwadratu elementy, a x^2 to mnożenie macierzy. linspace(0,5,100) tworzy 100 punktów, inv odwraca macierz.` ], [
  Q('ti-obl-05', 'Co robi x.^2 w MATLAB-ie dla wektora x?', ['Podnosi do kwadratu każdy element', 'Mnoży wektor przez siebie macierzowo', 'Podwaja długość wektora', 'Zgłasza błąd'], 'Bez kropki MATLAB próbuje mnożenia macierzy, które dla wektora się nie uda.'),
  Q('ti-obl-06', 'Do czego służy Simulink?', ['Do modelowania układów dynamicznych', 'Do edycji tekstu', 'Do obsługi baz danych', 'Do szyfrowania'], 'To moduł MATLAB-a, na wykładzie użyty do symulacji regulatora PID.'),
  Q('ti-obl-07', 'Jaki program stoi za obliczeniami symbolicznymi WolframAlpha?', ['Mathematica', 'MATLAB', 'Excel', 'LaTeX'], 'WolframAlpha jest interfejsem do Mathematiki.'),
  Q('ti-obl-08', 'Ile liczb zwróci linspace(0, 5, 100)?', ['100', '5', '500', '6'], 'Trzeci argument to liczba punktów rozłożonych równo od 0 do 5.') ]);

dodaj('ti-systemy', [ 'Pamięć wirtualna rozszerza RAM o miejsce na dysku (stronicowanie). W Windows to plik wymiany, w Linuksie partycja swap.', 'Zakleszczenie (deadlock): procesy czekają na zasoby trzymane przez siebie nawzajem.', 'Cache leży między procesorem a RAM-em. Obsługuje go sprzęt, a nie system. Spooling to buforowanie całego zadania, np. dla drukarki.' ], [
  Q('ti-sys-07', 'Czym jest zakleszczenie (deadlock)?', ['Procesy czekają nawzajem na swoje zasoby i żaden nie rusza', 'Proces zużywa całą pamięć', 'System nie widzi dysku', 'Dwa programy mają tę samą nazwę'], 'Wykrywanie zakleszczeń należy do zadań systemu operacyjnego.'),
  Q('ti-sys-08', 'Po co jest pamięć wirtualna?', ['Daje procesom więcej pamięci niż jest wolnego RAM-u', 'Przyspiesza procesor', 'Zastępuje kopię zapasową', 'Przechowuje hasła'], 'Rzadko używane strony trafiają na dysk. To wolniejsze od RAM-u.'),
  Q('ti-sys-09', 'Do czego służy partycja swap w Linuksie?', ['Do wymiany stron pamięci z dyskiem', 'Do przechowywania programów', 'Do uruchamiania systemu', 'Do kopii zapasowych'], 'W Windows tę rolę pełni plik wymiany.'),
  Q('ti-sys-10', 'Które urządzenie jest typowym przykładem spoolingu?', ['Drukarka', 'Monitor', 'Mysz', 'Głośnik'], 'Dokumenty czekają w kolejce, więc wiele programów może drukować naraz.'),
  Q('ti-sys-11', 'Który poziom cache jest zintegrowany z procesorem i trzyma aktualnie przetwarzane dane?', ['L1', 'L3', 'RAM', 'swap'], 'L1 jest najmniejsza i najszybsza, L3 największa i wspólna dla rdzeni.'),
  Q('ti-sys-12', 'Czym jest proces?', ['Działającą instancją programu', 'Plikiem z kodem na dysku', 'Częścią procesora', 'Użytkownikiem systemu'], 'Program jest bierny, a proces aktywny. Jeden program może mieć wiele procesów.') ]);

D('ti-skrypty', 'Wykład 9', [
  'cmd: SET ustawia zmienną, %path% odczytuje. Argumenty skryptu to %1, %2, %3. Pętla po plikach: FOR, a w pliku .bat zmienną zapisuje się jako %%I.',
  'PowerShell: zmienne zaczynają się od $. Porównania: -eq, -gt, -lt. Wypisywanie: Write-Host.',
  'Bash: pierwsza linia #!/bin/bash. Argumenty $1, $2. Warunek if [ $x -gt 3 ]; then ... fi, pętla for ... do ... done. Znak & na końcu uruchamia program w tle.',
  'macOS używa domyślnie powłoki zsh.' ],
 [ 'W Bashu nie ma spacji wokół =: a=1. Z kolei w [ $x -gt 3 ] spacje są obowiązkowe.', 'W cmd pierwszy argument to %1, a w Bashu $1.' ],
 [
  Q('ti-skr-01', 'Jak w skrypcie Bash odczytać pierwszy argument?', ['$1', '%1', 'argv[0]', '&1'], '%1 to zapis z cmd.'),
  Q('ti-skr-02', 'Jak w PowerShellu sprawdzić, czy $a jest większe od 5?', ['$a -gt 5', '$a > 5', '$a gt 5', 'a -eq 5'], 'Znak > w PowerShellu przekierowuje wyjście do pliku.'),
  Q('ti-skr-03', 'Co wypisze w Bashu pętla: for v in {10..0..2}?', ['10 8 6 4 2 0', '10 9 8 ... 0', '0 2 4 6 8 10', '10 0 2'], 'Zapis to początek, koniec i krok.', 1, "[k for k,v in enumerate(['10 8 6 4 2 0','10 9 8 7 6 5 4 3 2 1 0','0 2 4 6 8 10','10 0 2']) if v==__import__('subprocess').run(['bash','-c','echo {10..0..2}'],capture_output=True,text=True).stdout.strip()]"),
  Q('ti-skr-04', 'Co robi & na końcu polecenia w Bashu?', ['Uruchamia program w tle', 'Łączy dwa pliki', 'Kończy skrypt', 'Uruchamia program jako administrator'], 'Z nohup program działa dalej po zamknięciu terminala.'),
  Q('ti-skr-05', 'Ile obrotów zrobi w cmd pętla FOR /L %%I IN (1,1,10)?', ['10', '1', '11', '9'], 'Liczby to początek, krok i koniec, czyli od 1 do 10.'),
  { id: 'ti-skr-06', typ: 'test', poziom: 2, nazwa: 'Bash: przewidź wynik', polecenie: 'Co wypisze skrypt? Podaj jedną liczbę.', jezyk: 'sh', kod: r`#!/bin/bash
s=0
for ((num = 1; num <= 5; num++))
do
    s=$((s + num))
    if [ $num -gt 3 ]
    then
        break
    fi
done
echo $s`, odp: '10', odpTex: '10', wskazowka: 'Sprawdź, dla którego num warunek jest pierwszy raz prawdziwy. Dodawanie stoi przed warunkiem.', kroki: [ 'Dla num = 1, 2, 3 suma rośnie do 6.', 'Dla num = 4 najpierw dodaje się 4, suma to 10, a potem break kończy pętlę.' ] },
  Q('ti-skr-07', 'Jaka powłoka jest domyślna w macOS?', ['zsh', 'cmd', 'PowerShell', 'bash.exe'], 'Starsze wersje macOS używały Basha.'),
  Q('ti-skr-08', 'Co wypisuje tekst w PowerShellu?', ['Write-Host', 'echo off', 'print()', 'printf'], 'print() to Python, a echo off w cmd wyłącza wypisywanie poleceń.') ]);

D('ti-python', 'Wykład 9: język Python', [
  'Bloki wyznacza wcięcie, a nie klamry. Po for, if, while i def stoi dwukropek.',
  'range(1, 10, 3) daje 1, 4, 7. Koniec zakresu nie wchodzi.',
  'Wycinki listy: t[1:4] to elementy o indeksach 1, 2, 3. t[-1] to ostatni element.',
  'List comprehension: [x**2 for x in a if x > 2]. Potęga to **. Słownik: d["klucz"] = wartość.',
  'Środowisko wirtualne: python -m venv .venv. Biblioteka pandas służy do pracy z tabelami danych.' ],
 [ 'Dzielenie / daje liczbę z ułamkiem, a // obcina do całkowitej.', 'x^2 to nie potęga, tylko operacja na bitach. Potęga to x**2.' ],
 [
  { id: 'ti-py-01', typ: 'test', poziom: 1, nazwa: 'Python: pętla', polecenie: 'Co wypisze program?', jezyk: 'py', kod: `s = 0
for i in range(1, 10, 3):
    s += i
print(s)`, odp: '12', odpTex: '12', wskazowka: 'Wypisz wartości i: start 1, krok 3, koniec przed 10.', kroki: [ 'i przyjmuje wartości 1, 4, 7.', '1 + 4 + 7 = 12.' ] },
  { id: 'ti-py-02', typ: 'test', poziom: 1, nazwa: 'Python: wycinki', polecenie: 'Co wypisze program?', jezyk: 'py', kod: `t = [10, 20, 30, 40, 50]
w = t[1:4]
print(w[-1] + t[-1])`, odp: '90', odpTex: '90', wskazowka: 'Wycinek nie zawiera elementu o indeksie 4.', kroki: [ 'w = [20, 30, 40], więc w[-1] = 40.', 't[-1] = 50. Razem 90.' ] },
  { id: 'ti-py-03', typ: 'test', poziom: 2, nazwa: 'Python: list comprehension', polecenie: 'Co wypisze program?', jezyk: 'py', kod: `a = [1, 2, 3, 4]
l = [x**2 for x in a if x > 2]
print(sum(l))`, odp: '25', odpTex: '25', wskazowka: 'Najpierw warunek, potem potęga.', kroki: [ 'Warunek przechodzą 3 i 4.', '9 + 16 = 25.' ] },
  { id: 'ti-py-04', typ: 'test', poziom: 2, nazwa: 'Python: słownik', polecenie: 'Co wypisze program?', jezyk: 'py', kod: `d = {"a": 2, "b": 5}
d["c"] = d["a"] * d["b"]
print(len(d) * d["c"])`, odp: '30', odpTex: '30', wskazowka: 'Ile kluczy ma słownik po drugiej linii?', kroki: [ 'd["c"] = 10.', 'Słownik ma 3 klucze, więc 3 · 10 = 30.' ] },
  { id: 'ti-py-05', typ: 'test', poziom: 2, nazwa: 'Python: napisz funkcję', polecenie: 'Napisz funkcję srednia(t), która zwraca średnią liczb z listy, a dla pustej listy zwraca 0.', jezyk: 'py', minZnakow: 30, rozwKod: `def srednia(t):
    if len(t) == 0:
        return 0
    s = 0
    for x in t:
        s += x
    return s / len(t)`, main: `print(srednia([int(x) for x in input().split()]))`, testy: [{ we: '2 4 9\n', wy: '5.0' }, { we: '\n', wy: '0' }], wskazowka: 'Pustą listę obsłuż na początku.', kroki: [ 'Bez sprawdzenia len(t) == 0 program dzieliłby przez zero.', 'Krócej: return sum(t) / len(t) if t else 0.' ] },
  { id: 'ti-py-06', typ: 'test', poziom: 2, nazwa: 'Python: filtr w jednej linii', polecenie: 'Napisz funkcję kwadraty(t), która zwraca listę kwadratów tylko parzystych liczb z listy t. Użyj list comprehension.', jezyk: 'py', minZnakow: 30, rozwKod: `def kwadraty(t):
    return [x**2 for x in t if x % 2 == 0]`, main: `print(kwadraty([int(x) for x in input().split()]))`, testy: [{ we: '1 2 3 4 -6\n', wy: '[4, 16, 36]' }, { we: '1 3\n', wy: '[]' }], wskazowka: 'Wzór: [wyrażenie for x in t if warunek].', kroki: [ 'x % 2 == 0 zostawia parzyste.', 'x**2 to potęga.' ] },
  Q('ti-py-07', 'Do czego służy python -m venv .venv?', ['Tworzy osobne środowisko z własnymi bibliotekami', 'Kompiluje program do pliku exe', 'Usuwa niepotrzebne biblioteki', 'Uruchamia program w przeglądarce'], 'Środowisko trzeba potem włączyć, np. source .venv/bin/activate.'),
  Q('ti-py-08', 'Co wyznacza blok kodu w Pythonie?', ['Wcięcie', 'Klamry { }', 'Średnik', 'Słowo end'], 'Klamry są w C, a end w MATLAB-ie.') ]);

dodaj('ti-bezp', [ 'Poczta: SMTP wysyła. POP3 pobiera i usuwa z serwera, IMAP zostawia wiadomości na serwerze.', 'HTTPS szyfruje całą komunikację oprócz adresu IP. Certyfikat szyfruje i potwierdza tożsamość strony. VPN szyfruje ruch i ukrywa Twój adres IP.', 'E-handel: B2B firma-firma, B2C firma-klient, C2C klient-klient. SSO to jedno logowanie do wielu usług (np. Kerberos).' ], [
  Q('ti-bez-07', 'Czym POP3 różni się od IMAP?', ['POP3 usuwa pocztę z serwera, IMAP ją zostawia', 'IMAP usuwa pocztę z serwera, POP3 ją zostawia', 'POP3 służy do wysyłania', 'IMAP działa bez internetu'], 'Tak podaje wykład. Do wysyłania służy SMTP.'),
  Q('ti-bez-08', 'Dlaczego DES uznaje się za słaby?', ['Ma klucz tylko 56 bitów i da się go złamać siłowo', 'Jest algorytmem asymetrycznym', 'Nie używa klucza', 'Szyfruje tylko cyfry'], 'Zastąpił go AES z kluczem 128, 192 lub 256 bitów.'),
  Q('ti-bez-09', 'Na czym opiera się bezpieczeństwo RSA?', ['Trudno rozłożyć dużą liczbę na dwa czynniki pierwsze', 'Klucz zmienia się co minutę', 'Algorytm jest tajny', 'Klucz ma 56 bitów'], 'Mnożenie jest łatwe, a operacja odwrotna bardzo kosztowna.'),
  Q('ti-bez-10', 'Do czego w praktyce używa się szyfrowania asymetrycznego?', ['Do przekazania klucza symetrycznego', 'Do uwierzytelniania', 'Do szyfrowania całych dużych plików', 'Do kompresji danych'], 'Jest wolne, więc dane szyfruje się symetrycznie.', 2),
  Q('ti-bez-11', 'Sklep internetowy sprzedaje klientom indywidualnym. Jaki to model?', ['B2C', 'B2B', 'C2C', 'SEO'], 'SEO to optymalizacja strony pod wyszukiwarki.'),
  Q('ti-bez-12', 'Co oznacza SSO?', ['Jedno logowanie do wielu usług', 'Szyfrowanie dysku', 'Kopię zapasową w chmurze', 'Blokowanie reklam'], 'Single Sign On, np. przez Kerberos lub Active Directory.'),
  Q('ti-bez-13', 'Czym jest trojan?', ['Szkodliwym programem, który udaje zwykłą aplikację', 'Błędem w procesorze', 'Protokołem pocztowym', 'Rodzajem zapory sieciowej'], 'Często trafia na telefon przez fałszywy SMS o paczce.') ]);

D('ti-struktury', 'Wykład 11. Konwencja kopca z wykładu: typ min, tablica od indeksu 1', [
  'Stos: LIFO, operacje push, pop, top. Kolejka: FIFO. Zastosowania stosu: cofnij, historia przeglądarki, wywołania funkcji.',
  r`Lista jednokierunkowa: dodanie i usunięcie na początku $O(1)$, usunięcie ostatniego $O(n)$. W tablicy dostęp po indeksie $O(1)$, ale wstawienie w środek wymaga przesunięcia.`,
  r`Kopiec z wykładu: klucz węzła jest $\ge$ od klucza ojca, więc **najmniejszy** stoi w korzeniu. Wysokość to $O(\log n)$.`.replace(/\*\*/g, ''),
  r`W tablicy komórka 0 jest pusta. Synowie elementu $i$ mają indeksy $2i$ i $2i+1$, ojciec $\lfloor i/2\rfloor$.`,
  r`insert (upheap) i removeMin (downheap): $O(\log n)$. Odczyt minimum: $O(1)$. Budowa bottom-up: $O(n)$. Sortowanie przez kopcowanie: $O(n\log n)$.` ],
 [ 'W wielu książkach kopiec ma maksimum w korzeniu i tablicę od 0. Na tym kursie obowiązuje wersja z wykładu.', 'Kopiec nie jest posortowany. Pewny jest tylko korzeń.', r`Notacja $O$ pomija stałe i niższe potęgi: $3n^3+20n^2+5$ to $O(n^3)$.` ],
 [
  Q('ti-str-01', 'Jaka jest złożoność sortowania przez kopcowanie?', [r`$O(n\log n)$`, r`$O(n^2)$`, r`$O(n)$`, r`$O(\log n)$`], r`$n$ razy usuwasz korzeń, a każde usunięcie kosztuje $O(\log n)$.`),
  Q('ti-str-02', 'Na stos odłożono kolejno 1, 2, 3 i zdjęto dwa elementy. Co jest teraz na wierzchu?', ['1', '2', '3', 'Stos jest pusty'], 'Najpierw schodzi 3, potem 2.', 1, '[k for k,v in enumerate([1,2,3]) if v==(lambda s: (s.pop(),s.pop(),s[-1])[2])([1,2,3])]'),
  Q('ti-str-07', 'Co stoi w korzeniu kopca według definicji z wykładu?', ['Najmniejszy klucz', 'Największy klucz', 'Klucz środkowy', 'Klucz dodany jako ostatni'], 'Klucz każdego węzła jest większy lub równy kluczowi ojca.'),
  Q('ti-str-08', 'Kopiec jest w tablicy od indeksu 1. Jakie indeksy mają synowie elementu 3?', ['6 i 7', '7 i 8', '4 i 5', '3 i 6'], r`$2\cdot3=6$ i $2\cdot3+1=7$.`, 1, '[0] if (2*3,2*3+1)==(6,7) else [9]'),
  Q('ti-str-09', 'Która kolejność kluczy (od indeksu 1) tworzy kopiec z minimum w korzeniu?', ['2, 5, 6, 9, 7', '2, 6, 5, 4, 7', '5, 2, 6, 9, 7', '9, 7, 6, 5, 2'], 'Każdy klucz musi być nie mniejszy od klucza ojca o indeksie i/2.', 1, '[k for k,h in enumerate([[0,2,5,6,9,7],[0,2,6,5,4,7],[0,5,2,6,9,7],[0,9,7,6,5,2]]) if all(h[i]>=h[i//2] for i in range(2,6))]'),
  { id: 'ti-str-10', typ: 'test', poziom: 2, polecenie: 'Do kopca min zapisanego jako 2, 5, 6, 9, 7 wstawiono klucz 1. Podaj tablicę po upheap (od indeksu 1).', typOdp: 'wektor', odp: '1;5;2;9;7;6', odpTex: r`1,\ 5,\ 2,\ 9,\ 7,\ 6`, spr: { py: "(lambda h: (__import__('heapq').heappush(h,1),h)[1])([2,5,6,9,7])" }, wskazowka: 'Nowy klucz trafia na indeks 6. Jego ojciec ma indeks 3.', kroki: [ '1 staje na indeksie 6. Ojciec (indeks 3) ma klucz 6, więc zamiana.', 'Teraz 1 ma indeks 3, a ojciec (indeks 1) klucz 2. Znowu zamiana.', 'Wynik: 1, 5, 2, 9, 7, 6.' ] },
  Q('ti-str-11', 'Ile kosztuje usunięcie ostatniego elementu listy jednokierunkowej?', [r`$O(n)$`, r`$O(1)$`, r`$O(\log n)$`, r`$O(n^2)$`], 'Trzeba przejść całą listę, żeby znaleźć przedostatni węzeł. Usunięcie pierwszego to O(1).'),
  Q('ti-str-12', r`Do jakiej klasy należy $3n^3+20n^2+5$?`, [r`$O(n^3)$`, r`$O(n^2)$`, r`$O(n)$`, r`$O(1)$`], 'Liczy się najszybciej rosnący składnik, bez stałej.', 1, '[0] if limit((3*n**3+20*n**2+5)/n**3,n,oo)==3 else [9]'),
  Q('ti-str-13', 'Które zastosowania ma stos?', ['Cofanie operacji w edytorze', 'Wywołania funkcji w programie', 'Kolejka do drukarki', 'Szybki dostęp po indeksie'], 'Kolejka do drukarki to FIFO, a dostęp po indeksie daje tablica.', 2) ]);

D('ti-protokoly', 'Wykład 12', [
  'Ethernet (IEEE 802.3) działa w dwóch najniższych warstwach. Dane w ramce: od 46 do 1500 bajtów. Podwarstwy łącza danych: LLC i MAC.',
  'CSMA/CD wykrywa kolizje, ale tylko w half-duplex (huby). Switche pracują w full-duplex i kolizji nie ma.',
  'IP jest bezpołączeniowy. TTL maleje o 1 na każdym routerze, a przy 0 pakiet jest odrzucany i wraca komunikat ICMP. Korzysta z tego traceroute.',
  'ARP znajduje adres MAC dla adresu IP. NAT tłumaczy adresy prywatne na publiczne. DHCP nadaje adresy. IPv6 ma 128 bitów, IPSec i nie potrzebuje NAT.',
  'CIDR: /29 zostawia 3 bity na hosta, czyli 8 adresów, z tego 6 dla urządzeń.' ],
 [ 'Slajd z przykładem 192.168.2.112/29 podaje rozgłoszeniowy .120. Poprawnie jest .119, bo blok to .112–.119.', 'Złącze nazywane RJ45 to technicznie 8P8C.' ],
 [
  Q('ti-pro-01', 'Co się dzieje, gdy TTL pakietu spadnie do 0?', ['Router odrzuca pakiet i wysyła komunikat ICMP', 'Pakiet wraca do nadawcy', 'Pakiet jest wysyłany ponownie', 'Pakiet zmienia się w ramkę'], 'Chroni to przed krążeniem pakietów w pętli.'),
  Q('ti-pro-02', 'Kiedy używa się CSMA/CD?', ['W trybie half-duplex, np. z hubem', 'W trybie full-duplex ze switchem', 'W sieciach światłowodowych PON', 'Zawsze w sieci Wi-Fi'], 'Switch w full-duplex nie ma kolizji. Wi-Fi używa CSMA/CA.'),
  Q('ti-pro-03', 'Do czego służy ARP?', ['Znajduje adres MAC dla znanego adresu IP', 'Tłumaczy nazwy na adresy IP', 'Nadaje adresy IP', 'Szyfruje ramki'], 'Nazwy tłumaczy DNS, a adresy nadaje DHCP.'),
  Q('ti-pro-04', 'Ile bajtów danych mieści standardowa ramka Ethernet?', ['Od 46 do 1500', 'Od 0 do 65535', 'Dokładnie 1024', 'Od 64 do 128'], 'Krótsze dane uzupełnia się zerami do 46 bajtów.'),
  Q('ti-pro-05', 'Ile urządzeń zaadresujesz w sieci 192.168.2.112/29?', ['6', '8', '29', '3'], r`$2^3-2=6$. Odpada adres sieci .112 i rozgłoszeniowy .119.`, 1, "[0] if len(list(__import__('ipaddress').ip_network('192.168.2.112/29').hosts()))==6 and str(__import__('ipaddress').ip_network('192.168.2.112/29').broadcast_address)=='192.168.2.119' else [9]"),
  Q('ti-pro-06', 'Które rozwiązania pomagają przy braku adresów IPv4?', ['NAT i adresy prywatne', 'Podsieci i CIDR', 'CSMA/CD', 'Złącza 8P8C'], 'Trwałym rozwiązaniem jest IPv6.', 2),
  Q('ti-pro-07', 'Co daje IPv6 w porównaniu z IPv4?', ['Dłuższe adresy (128 bitów)', 'Wbudowane IPSec', 'Konieczność używania NAT', 'Krótsze adresy (16 bitów)'], 'NAT przestaje być potrzebny, bo adresów wystarczy dla wszystkich.', 2),
  Q('ti-pro-08', 'Który protokół jest bezpołączeniowy i nie gwarantuje dostarczenia?', ['IP', 'UDP', 'TCP', 'HTTP'], 'TCP nawiązuje połączenie i potwierdza odbiór. HTTP działa ponad TCP.', 2) ]);
})();
