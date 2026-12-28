// Technologie informacyjne: notatki do nauki. Własne streszczenie wykładów. Opis bloków jest przy blokNotatki w js/app.js.
(() => {
const r = String.raw;
const T = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`, svg = (w, h, s, o) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img" aria-label="${o}">${s}</svg>`;
const KOLO = (x, y, t) => `<circle cx="${x}" cy="${y}" r="17"/>` + T(x, y + 5, t);
const KOPIEC = svg(300, 170, `<path d="M137 32L93 63M163 32L207 63M69 90L51 123M89 90L107 123M209 90L191 123"/>` + KOLO(150, 24, 2) + KOLO(80, 76, 4) + KOLO(220, 76, 3) + KOLO(42, 140, 9) + KOLO(116, 140, 6) + KOLO(182, 140, 8), 'Kopiec: korzeń 2, jego synowie 4 i 3, synowie czwórki 9 i 6, syn trójki 8');
const OBSZAR = svg(250, 215, `<path d="M40 185H235M40 185V15"/><path d="M40 35L190 185"/><path d="M130 185V20" stroke-dasharray="5 4"/><path d="M40 35L130 125V185H40Z" fill="currentColor" fill-opacity=".15"/>` + T(130, 205, 6) + T(190, 205, 10) + T(25, 40, 10) + T(172, 120, '(6, 4)') + T(228, 178, 'x') + T(54, 24, 'y'), 'Obszar dopuszczalny: pod prostą x + y = 10 i na lewo od x = 6. Najlepszy wierzchołek to (6, 4)');
const top = (x, t, k, w) => `<path d="${k}"/>` + w.map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="7" fill="currentColor"/>`).join('') + T(x + 45, 118, t);
const TOPO = svg(320, 130, top(5, 'gwiazda', 'M50 50L50 12M50 50L87 40M50 50L73 85M50 50L27 85M50 50L13 40', [[45, 50], [45, 12], [82, 40], [68, 85], [22, 85], [8, 40]]) + top(115, 'pierścień', 'M160 12L197 40L183 85L137 85L123 40Z', [[45, 12], [82, 40], [68, 85], [22, 85], [8, 40]]) + top(225, 'siatka', 'M270 12L307 40L293 85L247 85L233 40ZM270 12L293 85L233 40L307 40L247 85Z', [[45, 12], [82, 40], [68, 85], [22, 85], [8, 40]]), 'Trzy topologie: gwiazda, pierścień i pełna siatka');
BAZA.notatki = Object.assign(BAZA.notatki || {}, { ti: [
{ t: 'Bity, bajty i zapis liczb', zr: 'Wykład 1', d: 'ti-kodowanie', naj: ['Bajt to 8 bitów. Mb to megabity, MB to megabajty.', 'U2: odwróć bity i dodaj 1.', r`Zakres U2 na 8 bitach: od $-128$ do $127$.`], s: [
  ['Jednostki', { tab: [['Nazwa', 'Ile'], ['półsłowo', '2 bajty'], ['słowo', '4 bajty'], ['podwójne słowo', '8 bajtów'], ['1 KB, 1 MB, 1 GB', r`$10^3$, $10^6$, $10^9$ bajtów`], ['1 TB, 1 PB', r`$10^{12}$, $10^{15}$ bajtów`]] }, { u: 'Szybkość łącza podaje się w bitach, a rozmiar pliku w bajtach. Przed dzieleniem pomnóż bajty przez 8.' }],
  ['Liczby ujemne', { tab: [['', 'Znak-moduł', 'U2'], ['Pierwszy bit', 'mówi o znaku', r`ma wagę $-128$`], ['Zera', 'dwa', 'jedno'], ['Zakres (8 bitów)', r`$-127\dots127$`, r`$-128\dots127$`], ['Dodawanie', 'kłopotliwe', 'zwykłe']] }, { p: r`$-20$: 20 to 00010100. Odwróć: 11101011. Dodaj 1: 11101100. Sprawdzenie: $-128+64+32+8+4=-20$.` }],
  ['Ułamki', r`Zapis zmiennopozycyjny: $x=z\cdot m\cdot2^c$.`, { l: ['Znak z: plus albo minus.', 'Mantysa m: cyfry liczby. Więcej bitów to większa dokładność.', 'Cecha c: wykładnik. Więcej bitów to większy zakres.', 'Im dalej od zera, tym większe odstępy między liczbami.'] }]] },
{ t: 'Sprzęt i licencje', zr: 'Wykład 1', d: 'ti-sprzet', naj: ['Rejestry, cache, RAM, dysk: coraz wolniej, coraz więcej miejsca.', 'RAM traci dane bez prądu.', 'OEM nie można przenieść, BOX można.'], s: [
  ['Płyta główna', { tab: [['Element', 'Rola'], ['BIOS', 'program startowy w ROM'], ['CMOS', 'ustawienia'], ['Mostek południowy', 'wolniejsze urządzenia'], ['Super IO', 'klawiatura, mysz'], ['PCI Express', 'karty, połączenie punkt-punkt'], ['SATA i M.2', 'dyski; M.2 dla szybkich SSD']] }],
  ['Procesor i dyski', { l: ['Rdzeń P: wydajny, dwa wątki. Rdzeń E: oszczędny, jeden wątek.', 'Rozkazy: kopiowanie, arytmetyka, działania na bitach, skoki.', 'SSD: flash, bez ruchomych części, ograniczona liczba zapisów.', 'HDD: talerze i głowice, liczy się prędkość obrotowa.'] }],
  ['Licencje', { tab: [['Rodzaj', 'Co oznacza'], ['OEM', 'razem ze sprzętem, nie do przeniesienia'], ['BOX', 'do przeniesienia, jeden komputer naraz'], ['Freeware', 'za darmo, kod zamknięty'], ['Shareware', 'na próbę'], ['Open source', 'kod dostępny: GPL, Apache, MIT']] }]] },
{ t: 'Sieci, porty i niezawodność', zr: 'Wykład 1', d: 'ti-sieci', naj: ['Switch patrzy na MAC, router na IP.', 'HTTP 80, HTTPS 443, SSH 22, DNS 53, SMTP 25.', 'Redundancja to celowy zapas na wypadek awarii.'], s: [
  ['Porty', { tab: [['Usługa', 'Port'], ['FTP', '20 (dane), 21 (polecenia)'], ['SSH / Telnet', '22 / 23'], ['SMTP', '25'], ['DNS', '53'], ['HTTP / HTTPS', '80 / 443'], ['POP3 / IMAP', '110 / 143'], ['NTP', '123'], ['SNMP', '161, 162']] }],
  ['Topologie', { svg: TOPO }, 'Gwiazda: awaria kabla odcina jedno urządzenie, ale awaria środka wszystkie. Siatka: najwięcej tras i najwięcej kabli. Podwójny pierścień ma zapasową drogę w drugą stronę.'],
  ['Warstwy', { tab: [['Warstwa', 'Przykłady'], ['Aplikacji', 'HTTP, FTP, SMTP, DNS'], ['Prezentacji', 'MIME, SSL/TLS'], ['Sesji', 'NetBIOS'], ['Transportowa', 'TCP, UDP'], ['Sieci', 'IP, ICMP, IPsec, router'], ['Łącza danych', 'Ethernet, ARP, STP, switch']] }],
  ['Zapas', { l: ['Sprzęt: RAID, mirroring, duplexing (osobne kontrolery), klastry, kopia poza budynkiem.', 'Łącza: co najmniej dwie trasy.', 'STP: blokuje pętle i włącza zapas po awarii.', 'RIP: liczba przeskoków. OSPF: stan łączy. HSRP: zapasowa brama.'] }, { u: 'RAID to nie kopia zapasowa. Skasowany plik znika z obu dysków.' }]] },
{ t: 'LaTeX', zr: 'Wykład 2', d: 'ti-latex', naj: [r`Preambuła jest przed \begin{document}.`, r`& rozdziela kolumny, \\ kończy wiersz.`, r`equation ma numer, \[ \] nie ma.`], s: [
  ['Szkielet dokumentu', { kod: r`\documentclass[a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage{polski}
\usepackage{graphicx}
\begin{document}
\section{Wstęp}
Tekst.
\end{document}` }, 'Spacje się nie liczą, a pusta linia zaczyna nowy akapit.'],
  ['Rysunek i tabela', { kod: r`\begin{figure}[h!]
  \includegraphics[width=5cm]{plik}
  \caption{Podpis}
  \label{rys:a}
\end{figure}

\begin{tabular}{c|c}
a & b \\ \hline
1 & 2 \\
\end{tabular}` }, r`Odwołanie w tekście: \ref{rys:a}. Etykieta musi stać po podpisie.`],
  ['Spisy i bibliografia', { l: [r`\tableofcontents, \listoffigures, \listoftables, \lstlistoflistings.`, r`Źródła w pliku .bib, odwołanie \cite{klucz}.`, r`Lista źródeł: \printbibliography (biblatex) albo \bibliography{plik} (BibTeX).`] }, { u: 'Slajd podaje spis tabel w liczbie pojedynczej, listoftable. Działa tylko wersja listoftables.' }]] },
{ t: 'Beamer', zr: 'Wykład 3', d: 'ti-latex', naj: ['Slajd to środowisko frame.', r`\pause odsłania po kolei.`, 'Kod w ramce wymaga opcji fragile.'], s: [
  ['Slajd', { kod: r`\documentclass{beamer}
\usetheme{Warsaw}
\begin{document}
\begin{frame}{Tytuł}
  \begin{itemize}
    \item Od razu
    \item<2-> Od drugiego kroku
  \end{itemize}
\end{frame}
\end{document}` }],
  ['Co jeszcze', { l: [r`\usetheme: wygląd. \usecolortheme: kolory.`, 'Bloki: block, theorem, definition, example, proof.', r`\alert wyróżnia tekst.`, r`Sekcje stoją poza ramkami, a spis treści daje \tableofcontents.`] }, { u: 'Licznik listy numerowanej nazywa się enumi. Na slajdzie jest literówka.' }]] },
{ t: 'Arkusz kalkulacyjny', zr: 'Wykład 4', d: 'ti-arkusze', naj: ['Formuła zaczyna się od znaku =.', 'Dolar blokuje to, przed czym stoi.', 'Tablica przestawna podsumowuje dane.'], s: [
  ['Blokowanie adresu', { tab: [['Zapis', 'Co się zmieni po skopiowaniu'], ['B2', 'kolumna i wiersz'], ['B$2', 'tylko kolumna'], ['$B2', 'tylko wiersz'], ['dolar przed B i przed 2', 'nic']] }],
  ['Funkcje', { tab: [['Funkcja', 'Co robi'], ['JEŻELI (IF)', 'wybiera jedną z dwóch wartości'], ['SUMA.WARUNKÓW (SUMIFS)', 'sumuje przy kilku warunkach'], ['LICZ.WARUNKI (COUNTIFS)', 'liczy komórki przy kilku warunkach'], ['X.WYSZUKAJ (XLOOKUP)', 'znajduje wartość w tabeli'], ['FILTRUJ (FILTER)', 'zwraca pasujące wiersze'], ['LET', 'nadaje nazwę wynikowi pośredniemu']] }],
  ['Analiza', { l: ['Scenariusze: co, jeśli zmienię dane?', 'Analysis ToolPak: statystyka opisowa.', 'Tablica przestawna i wykres przestawny: szybkie podsumowanie.'] }]] },
{ t: 'VBA', zr: 'Wykład 5', d: 'ti-arkusze', naj: ['Alt+F11 otwiera edytor.', 'Sub wykonuje, Function zwraca wynik.', 'Until: aż do. While: dopóki.'], s: [
  ['Przykład', { kod: `Function pole(ByVal a As Double) As Double
  pole = a * a
End Function

Sub wypelnij()
  Dim i As Integer
  For i = 1 To 5
    Worksheets("Arkusz1").Range("A" & CStr(i)) = pole(i)
  Next i
End Sub` }, 'Funkcja oddaje wynik przez przypisanie do własnej nazwy. CStr zamienia liczbę na tekst.'],
  ['Błędy', { tab: [['Zapis', 'Co robi'], ['On Error Resume Next', 'pomija błąd i idzie dalej'], ['On Error GoTo 0', 'zatrzymuje i pokazuje błąd'], ['On Error GoTo -1', 'czyści bieżący błąd'], ['Err.Number, Err.Description', 'numer i opis']] }]] },
{ t: 'Optymalizacja i Solver', zr: 'Wykład 5', d: 'ti-optym', naj: ['Zmienne, funkcja celu, ograniczenia.', 'Zadanie liniowe: najlepszy jest wierzchołek.', 'Pamiętaj o nieujemności.'], s: [
  ['Zadanie liniowe', { k: ['Nazwij zmienne.', 'Zapisz funkcję celu i ograniczenia.', 'Znajdź wierzchołki obszaru.', 'Policz funkcję celu w każdym i wybierz najlepszy.'] }, { svg: OBSZAR }, { p: r`Maksimum $5x+3y$ przy $x\le6$ i $x+y\le10$. W $(6,4)$ wychodzi $30+12=42$, a w $(0,10)$ tylko 30.` }],
  ['Funkcje nieliniowe', { l: ['Metoda może utknąć w minimum lokalnym.', 'Rosenbrock: wąska dolina. Ackley: mnóstwo dołków.', 'Zacznij z kilku punktów i porównaj wyniki.'] }]] },
{ t: 'Bazy danych: budowa', zr: 'Wykład 6', d: 'ti-sql', naj: ['Wiersz to rekord, kolumna to atrybut.', 'Klucz obcy wskazuje klucz główny innej tabeli.', 'Wiele-wiele wymaga tabeli łączącej.'], s: [
  ['Klucze', { tab: [['Klucz', 'Znaczenie'], ['główny', 'jednoznacznie wskazuje wiersz'], ['kandydujący', 'mógłby być głównym'], ['złożony', 'z kilku kolumn'], ['obcy', 'wskazuje wiersz innej tabeli']] }],
  ['Związki', { l: ['1-1: kraj i stolica.', '1-wiele: klient i zamówienia.', 'wiele-wiele: pracownicy i umiejętności, z tabelą pośrodku.'] }],
  ['Indeksy', { tab: [['', 'B-drzewo', 'Bitmapowy'], ['Wartości w kolumnie', 'dużo różnych', 'kilka różnych'], ['Tabela', 'dowolna', 'rzadko zmieniana'], ['Przykład', 'numer klienta', 'tak/nie']] }],
  ['Rodzaje baz', { l: ['Hierarchiczne, relacyjne, obiektowe, NoSQL.', 'Rozproszone: CockroachDB, TiDB, Google Spanner, YugabyteDB.', 'Na jednym serwerze: Oracle, MySQL, SQL Server, PostgreSQL. Access to plik.'] }]] },
{ t: 'SQL i transakcje', zr: 'Wykład 6', d: 'ti-sql', naj: ['WHERE filtruje wiersze, HAVING grupy.', 'ACID: wszystko albo nic, spójnie, osobno, trwale.', 'SERIALIZABLE to najsilniejsza izolacja.'], s: [
  ['Podział poleceń', { tab: [['Grupa', 'Polecenia'], ['DDL (struktura)', 'CREATE, ALTER, DROP'], ['DML (dane)', 'SELECT, INSERT, UPDATE, DELETE'], ['DCL (uprawnienia)', 'GRANT, REVOKE']] }],
  ['Zapytanie', { kod: `SELECT k.miasto, COUNT(*) AS ile
FROM klienci k
JOIN zamowienia z ON z.klient_id = k.id
WHERE z.kwota > 100
GROUP BY k.miasto
HAVING COUNT(*) >= 3
ORDER BY ile DESC;` }, 'Baza działa w kolejności: FROM i JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.'],
  ['Transakcje', { l: ['COMMIT zatwierdza, ROLLBACK wycofuje.', 'READ UNCOMMITTED widzi cudze niezatwierdzone zmiany.', 'Zatwierdzanie dwufazowe: najpierw gotowość wszystkich, potem commit.'] }],
  ['Bezpieczeństwo', { l: ['Uwierzytelnienie: kim jesteś. Autoryzacja: co możesz.', 'SQL injection: atak przez pole formularza. Obrona: zapytania z parametrami.'] }]] },
{ t: 'WolframAlpha i MATLAB', zr: 'Wykład 7', d: 'ti-obliczenia', naj: ['Wolfram: symbole. MATLAB: liczby i macierze.', 'Kropka oznacza działanie na każdym elemencie.', 'W MATLAB-ie indeksy są od 1.'], s: [
  ['Najważniejsze zapisy', { tab: [['MATLAB', 'Znaczenie'], ['linspace(0,5,100)', '100 liczb od 0 do 5'], ['1:2:9', 'od 1 do 9 co 2'], ['x.^2', 'kwadrat każdego elementu'], ["A'", 'transpozycja'], ['inv(A)', 'macierz odwrotna'], ['meshgrid, surf', 'wykres powierzchni']] }],
  ['Schemat Hornera', { p: r`$2x^2+3x+4$ dla $x=5$: start 2, potem $2\cdot5+3=13$, potem $13\cdot5+4=69$.` }],
  ['Interpolacja Lagrange’a', r`Wielomian przechodzi dokładnie przez podane punkty. Dla $n+1$ punktów ma stopień co najwyżej $n$.`, { u: 'Przy wielu punktach wielomian może mocno falować między nimi.' }],
  ['Przykład z danymi', 'W danych o Titanicu brakujący wiek zastąpiono medianą z tej samej klasy, a brakujący port najczęstszą wartością. Dodano też wielkość rodziny: rodzeństwo i małżonek, rodzice i dzieci oraz 1 za samego pasażera.']] },
{ t: 'Systemy operacyjne', zr: 'Wykład 8', d: 'ti-systemy', naj: ['Proces to działający program. Wątki dzielą jego pamięć.', 'Zakleszczenie: każdy czeka na drugiego.', 'Strony mają równą długość, segmenty różną.'], s: [
  ['Zakleszczenie', { k: ['Proces A zajmuje zasób 1.', 'Proces B zajmuje zasób 2.', 'A chce zasób 2, a B zasób 1.', 'Oba czekają bez końca.'] }, 'Pomaga zajmowanie zasobów zawsze w tej samej kolejności.'],
  ['Pamięć', { tab: [['Poziom', 'Rozmiar', 'Co trzyma'], ['L1', '32–64 KB', 'dane używane teraz'], ['L2', '256 KB – kilka MB', 'dane przewidywane'], ['L3', 'kilka – kilkaset MB', 'dane wspólne rdzeni']] }, 'Pamięć wirtualna używa dysku, gdy brakuje RAM: plik wymiany w Windows, swap w Linuksie.', { u: 'Slajd łączy segmentację z fragmentacją wewnętrzną. W podręcznikach jest odwrotnie: segmentacja daje zewnętrzną, a stronicowanie wewnętrzną. Na teście uważaj na wersję z wykładu.' }],
  ['Pliki i prawa', { l: ['NTFS w Windows, EXT4 w Linuksie.', 'r = 4, w = 2, x = 1. Kolejność: właściciel, grupa, inni.'] }]] },
{ t: 'Budowa Windows', zr: 'Wykład 8', d: 'ti-windows', naj: ['Program, Ntdll.dll, Ntoskrnl.exe, HAL, sprzęt.', 'Smss.exe startuje pierwszy.', 'Usługa to odpowiednik demona.'], s: [
  ['Kto za co odpowiada', { tab: [['Plik', 'Rola'], ['Smss.exe', 'menedżer sesji, pierwszy proces'], ['Csrss.exe', 'podsystem Windows'], ['Wininit.exe', 'uruchamia usługi'], ['Winlogon.exe', 'logowanie'], ['Services.exe', 'zarządza usługami'], ['Ntdll.dll', 'przejście do jądra'], ['Ntoskrnl.exe', 'centrum wykonawcze i jądro'], ['HAL.dll', 'ukrywa różnice w sprzęcie']] }],
  ['Warto pamiętać', { l: ['Rejestr edytuje się w regedit.', 'Ctrl+Alt+Del nie da się przechwycić.', 'Sterowniki: magistrali, funkcyjne, filtrujące.', 'System Idle Process to wolny czas procesora.'] }]] },
{ t: 'Skrypty: cmd, PowerShell, Bash', zr: 'Wykład 9', d: 'ti-skrypty', naj: ['cmd (start,krok,koniec), Bash {start..koniec..krok}.', 'W Bashu bez spacji wokół =.', '2>&1 łączy błędy ze zwykłym wynikiem.'], s: [
  ['To samo w trzech językach', { tab: [['', 'cmd', 'PowerShell', 'Bash'], ['Przypisz', 'set x=5', '$x = 5', 'x=5'], ['Wypisz', 'echo %x%', 'Write-Host', 'echo'], ['Argument 1', '%1', 'param( )', '$1'], ['Większe', 'gtr', '-gt', '-gt'], ['Komentarz', 'rem', '#', '#'], ['W tle', 'start /b', 'Start-Process', '&']] }],
  ['Pętle', { kod: `REM cmd
FOR /L %%i IN (1,1,5) DO echo %%i

# PowerShell
foreach ($p in Get-ChildItem) { Write-Host $p }

# Bash
for i in {1..5}
do
    echo $i
done` }],
  ['Pułapki', { l: ['cmd: w pętli użyj !x! i SETLOCAL ENABLEDELAYEDEXPANSION.', 'cmd nie ma while. Zastępuje go etykieta i goto.', 'Bash: w nawiasach warunku muszą być spacje.', 'macOS używa zsh.'] }, { p: 'nohup python prog.py > log.txt 2>&1 & uruchamia program w tle, zapisuje wszystko do pliku i nie kończy go po zamknięciu okna.' }]] },
{ t: 'Python', zr: 'Wykład 9', d: 'ti-python', naj: ['Bloki wyznacza wcięcie.', 'range nie zawiera końca.', 'Potęga to **.'], s: [
  ['Najważniejszy kod', { kod: `def parzyste(t):
    return [x for x in t if x % 2 == 0]

for i in range(1, 10, 3):   # 1, 4, 7
    print(i)

t = [10, 20, 30, 40]
print(t[1:3])               # [20, 30]
d = {"a": 1}
d["b"] = 2` }],
  ['Środowisko wirtualne', { k: ['Utwórz: python -m venv .venv', r`Włącz: source .venv/bin/activate, a w Windows .venv\Scripts\activate`, 'Zainstaluj: pip install pandas'] }, 'Każdy projekt ma wtedy własne wersje bibliotek.']] },
{ t: 'Bezpieczeństwo i szyfrowanie', zr: 'Wykład 10', d: 'ti-bezp', naj: ['Poufność: klucz publiczny odbiorcy.', 'Podpis: klucz prywatny nadawcy.', 'DES 56 bitów, AES 128, 192 lub 256.'], s: [
  ['Szyfry', { tab: [['', 'Symetryczny', 'Asymetryczny'], ['Klucze', 'jeden wspólny', 'publiczny i prywatny'], ['Szybkość', 'szybki', 'wolny'], ['Użycie', 'dane', 'przekazanie klucza, podpis'], ['Przykłady', 'DES, AES', 'RSA']] }],
  ['Podpis cyfrowy', { k: ['Nadawca liczy skrót dokumentu.', 'Szyfruje skrót swoim kluczem prywatnym.', 'Odbiorca odszyfrowuje go kluczem publicznym nadawcy.', 'Liczy skrót sam i porównuje. Zgodne: dokument jest od nadawcy i nikt go nie zmienił.'] }],
  ['Sieć i poczta', { l: ['SMTP wysyła. POP3 pobiera i usuwa z serwera. IMAP zostawia na serwerze.', 'HTTPS szyfruje treść, ale nie ukrywa adresu IP serwera.', 'Certyfikat: DV (domena), OV (organizacja), EV (rozszerzony).', 'SSO: jedno logowanie, np. Kerberos, SAML2, Active Directory.'] }],
  ['E-handel i oszustwa', { l: ['B2B, B2C, C2C: kto sprzedaje komu.', 'SEO: tytuł, słowa kluczowe, nagłówki, linki.', 'Phishing: fałszywy SMS, mail lub strona. Trojan: szkodliwy program udający zwykły.', 'Obrona: aktualizacje, kopia na osobnym nośniku, oficjalny sklep z aplikacjami.'] }]] },
{ t: 'Złożoność, listy i stos', zr: 'Wykład 11', d: 'ti-struktury', naj: [r`$1<\log n<n<n\log n<n^2<n^3<2^n$`, 'Stos: ostatni wchodzi, pierwszy wychodzi.', 'W notacji O zostaje najszybciej rosnący składnik, bez stałej.'], s: [
  ['Koszt operacji', { tab: [['Operacja', 'Koszt'], ['tablica: odczyt po indeksie', r`$O(1)$`], ['tablica: wstawienie w środek', r`$O(n)$`], ['lista: dodanie lub usunięcie na początku', r`$O(1)$`], ['lista jednokierunkowa: usunięcie ostatniego', r`$O(n)$`], ['stos: push, pop, top', r`$O(1)$`]] }],
  ['Notacja O', r`$f(n)$ jest w $O(g(n))$, gdy od pewnego $n_0$ zachodzi $f(n)\le c\cdot g(n)$.`, { p: r`$7n-2$ jest w $O(n)$: weź $c=7$ i $n_0=1$. Funkcja $n^2$ nie jest w $O(n)$, bo $n$ przekroczy każdą stałą.` }],
  ['Stos na tablicy', 'Gdy zabraknie miejsca, podwój rozmiar. Kopiowanie zdarza się wtedy rzadko, więc średni koszt jednego push jest stały.'],
  ['Zastosowania stosu', { l: ['Cofnij w edytorze.', 'Historia przeglądarki.', 'Wywołania funkcji i rekurencja.'] }]] },
{ t: 'Kopiec', zr: 'Wykład 11', d: 'ti-struktury', naj: ['W korzeniu jest najmniejszy klucz.', r`Synowie $i$: $2i$ i $2i+1$. Tablica od indeksu 1.`, r`insert i removeMin: $O(\log n)$, budowa: $O(n)$.`], s: [
  ['Jak wygląda', { svg: KOPIEC }, 'Ten kopiec w tablicy: 2, 4, 3, 9, 6, 8. Czytasz go poziomami, od lewej.'],
  ['Wstawianie', { k: ['Dopisz element na końcu tablicy.', 'Porównaj z ojcem. Jeśli jest mniejszy, zamień.', 'Powtarzaj do korzenia albo do mniejszego ojca.'] }],
  ['Usuwanie minimum', { k: ['Zabierz korzeń.', 'Przenieś na jego miejsce ostatni element.', 'Zamieniaj z mniejszym synem, dopóki trzeba.'] }, { p: 'Z kopca 2, 4, 3, 9, 6, 8 po removeMin zostaje 3, 4, 8, 9, 6.' }],
  ['Budowa bottom-up', 'Wpisz elementy do tablicy. Idź od ostatniego węzła z synami do korzenia i dla każdego zrób downheap.'],
  ['Sortowanie przez kopcowanie', r`Zbuduj kopiec i $n$ razy usuń minimum. Koszt: $O(n\log n)$.`, { u: 'Slajd pisze, że downheap kończy się, gdy synowie mają klucze mniejsze lub równe. Powinno być: większe lub równe.' }]] }
] });
})();
