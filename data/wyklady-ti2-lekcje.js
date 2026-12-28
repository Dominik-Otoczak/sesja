// Technologie informacyjne: lekcje do nowych działów i dodatkowe fiszki. Fiszki tylko dopisuj na końcu, bo numer fiszki jest częścią zapisu postępu.
(() => {
const r = String.raw;
BAZA.lekcje = Object.assign(BAZA.lekcje || {}, {
'ti-kodowanie': {
  cz: [
    ['Wszystko jest zerami i jedynkami', 'Bit to jedno miejsce: 0 albo 1. Osiem bitów to bajt. Ten sam ciąg bitów może znaczyć liczbę, literę albo kolor. Decyduje umowa, czyli kod.'],
    ['System dwójkowy', r`Każde miejsce ma wagę dwa razy większą od sąsiada po prawej: 1, 2, 4, 8, 16, 32, 64, 128. Liczba to suma wag tam, gdzie stoi jedynka. Przykład: 1010 to $8+2=10$.`],
    ['Skąd wziąć minus: znak-moduł', 'Najprostszy pomysł: pierwszy bit mówi o znaku, reszta o wielkości. Wada: są dwa zera, a zwykłe dodawanie daje złe wyniki.'],
    ['Lepszy minus: U2', r`Pierwszy bit dostaje wagę ujemną: $-128$ na 8 bitach. Zmiana znaku: odwróć bity i dodaj 1. Dodaje się wtedy zwyczajnie, bez wyjątków.`],
    ['Ułamki: zapis zmiennopozycyjny', r`Liczbę trzyma się jako znak, mantysę i cechę: $x=z\cdot m\cdot2^c$. Mantysa niesie cyfry, a cecha przesuwa przecinek. Cyfr jest skończenie wiele, więc część ułamków jest zaokrąglona.`]],
  prz: { tr: 'Zapisz −37 w kodzie U2 na 8 bitach i sprawdź wynik.', kroki: [r`$37=32+4+1$, czyli 00100101.`, 'Odwróć bity: 11011010.', 'Dodaj 1: 11011011.', r`Sprawdzenie: $-128+64+16+8+2+1=-37$.`], spr: ['32+4+1==37', '-128+64+16+8+2+1==-37', '256-37==0b11011011'] },
  py: ['Liczba w U2 na 8 bitach zaczyna się od 1. Co wiesz na pewno?', ['Jest ujemna', 'Jest nieparzysta', 'Jest większa od 128'], r`Pierwszy bit ma wagę $-128$, a pozostałe razem dają najwyżej 127.`],
  f: [
    ['Słowo, półsłowo, podwójne słowo', '4, 2 i 8 bajtów (według wykładu)'], ['Ile bajtów ma 1 TB?', r`$10^{12}$`], ['Znak-moduł: jak zapisać minus?', 'Pierwszy bit 1, reszta to wartość bezwzględna.'],
    ['U2: jak zmienić znak?', 'Odwrócić wszystkie bity i dodać 1.'], ['Zakres U2 na 8 bitach', r`Od $-128$ do $127$`], ['Waga najstarszego bitu w U2 na 8 bitach', r`$-128$`],
    ['Ile zer jest w ZM, a ile w U2?', 'W ZM dwa, w U2 jedno.'], ['Wzór na liczbę zmiennopozycyjną', r`$x=z\cdot m\cdot2^c$: znak, mantysa, cecha`], ['Cecha a mantysa', 'Cecha daje zakres, mantysa dokładność.'],
    ['100 Mb/s to ile MB/s?', '12,5 MB/s'], ['Szesnastkowe A–F', '10, 11, 12, 13, 14, 15']] },
'ti-sprzet': {
  cz: [
    ['Co jest w środku', 'Płyta główna łączy wszystko. Procesor liczy. RAM trzyma to, nad czym pracujesz teraz. Dysk pamięta także po wyłączeniu prądu.'],
    ['Dlaczego jest tyle rodzajów pamięci', 'Szybka pamięć jest droga. Dlatego przy samym procesorze jest jej mało (rejestry, cache), a dalej jest coraz więcej, ale wolniejszej (RAM, dysk).'],
    ['SSD i HDD', 'HDD ma kręcące się talerze i ruchomą głowicę, więc czeka się na obrót. SSD to układy flash bez ruchomych części: szybkie, ale z ograniczoną liczbą zapisów.'],
    ['Rdzenie i wątki', 'Rdzeń to osobna jednostka licząca. Rdzeń P jest szybki i prowadzi dwa wątki. Rdzeń E jest oszczędny i prowadzi jeden.'],
    ['Licencje', 'Licencja mówi, co wolno zrobić z programem. OEM umiera razem z komputerem, BOX można przenieść, freeware jest za darmo, a open source daje jeszcze kod.']],
  prz: { tr: 'Procesor ma 8 rdzeni P (po 2 wątki) i 4 rdzenie E (po 1 wątku). Ile wątków wykona naraz?', kroki: [r`Rdzenie P: $8\cdot2=16$.`, r`Rdzenie E: $4\cdot1=4$.`, r`Razem: $16+4=20$.`], spr: ['8*2+4*1==20'] },
  py: ['Komputer zgasł bez zapisania pliku. Dlaczego praca przepadła?', ['Była tylko w RAM, a RAM traci dane bez prądu', 'Dysk SSD kasuje dane przy wyłączeniu', 'BIOS usunął plik'], 'Dopiero zapis przenosi dane z RAM na dysk.'],
  f: [
    ['BIOS a CMOS', 'BIOS: program startowy w pamięci ROM. CMOS: jego ustawienia.'], ['Mostek południowy', 'Obsługuje wolniejsze urządzenia.'], ['Super IO', 'Obsługuje m.in. klawiaturę i mysz.'], ['PCI Express', 'Szybkie połączenie punkt-punkt, np. dla karty graficznej.'],
    ['Pamięci od najszybszej', 'Rejestry, cache, RAM, dysk'], ['Rdzeń P i rdzeń E', 'P: wydajny. E: oszczędny, jeden wątek.'], ['Wada SSD', 'Ograniczona liczba zapisów'], ['OEM a BOX', 'OEM: związana ze sprzętem. BOX: można przenieść na inny komputer.'],
    ['Freeware a shareware', 'Freeware: darmowe. Shareware: do wypróbowania.'], ['Trzy licencje open source', 'GPL, Apache, MIT']] },
'ti-sieci': {
  cz: [
    ['Dwa adresy', 'Adres MAC to numer karty sieciowej, zwykle stały. Adres IP to adres w sieci, zmienia się po zmianie miejsca. Podobnie jak PESEL i adres zamieszkania.'],
    ['Kto przekazuje dalej', 'Switch łączy urządzenia w jednej sieci i patrzy na MAC. Router łączy różne sieci i patrzy na IP. Wzmacniacz tylko poprawia sygnał.'],
    ['Porty', 'Jeden komputer ma wiele usług. Port mówi, do której z nich idą dane. Strona www czeka na porcie 80 (HTTP) albo 443 (HTTPS), a SSH na 22.'],
    ['Kształt sieci', 'W gwieździe wszyscy łączą się ze środkiem. W magistrali wszyscy wiszą na jednym kablu. W siatce jest wiele tras, więc awaria jednej nie szkodzi.'],
    ['Zapas na wypadek awarii', 'Redundancja to celowy nadmiar: drugi dysk, drugi serwer, druga trasa. Kosztuje więcej, ale system działa mimo awarii. Protokoły STP, RIP, OSPF i HSRP przełączają na zapas.']],
  prz: { tr: 'Pięć routerów połączono w pełną siatkę. Ile jest łączy i ile zostanie po awarii jednego?', kroki: [r`Każdy router ma 4 łącza, a każde łącze liczy się dwa razy: $\frac{5\cdot4}2=10$.`, r`Po awarii: $10-1=9$. Wszystkie routery nadal się widzą.`], spr: ['5*4/2==10', '10-1==9'] },
  py: ['Strona otwiera się po adresie IP, ale nie po nazwie. Co nie działa?', ['DNS', 'DHCP', 'Switch'], 'DNS zamienia nazwę na adres IP. Skoro IP działa, sama sieć jest sprawna.'],
  f: [
    ['Porty FTP, SSH, Telnet, SMTP', '20 i 21, 22, 23, 25'], ['Porty DNS, HTTP, HTTPS', '53, 80, 443'], ['Porty POP3 i IMAP', '110 i 143'], ['Budowa adresu MAC', '48 bitów, pierwsze 24 to producent'], ['Switch a router', 'Switch: warstwa 2, adresy MAC. Router: warstwa 3, adresy IP.'],
    ['Co daje DHCP?', 'Adres IP, maskę, bramę i DNS'], ['Zasięg skrętki i światłowodu', '100 m i ok. 100 km'], ['RIP a OSPF', 'RIP: liczba przeskoków. OSPF: stan łączy.'], ['Do czego jest STP?', 'Blokuje pętle między switchami i włącza zapas po awarii.'], ['HSRP', 'Zapasowa brama domyślna'],
    ['Mirroring a duplexing', 'Oba: dwa dyski z tym samym. Duplexing: osobne kontrolery.'], ['Zagrożenia pasywne i aktywne', 'Pasywne: katastrofy i awarie. Aktywne: celowe ataki.'], ['Dostępność i integralność', 'System działa, gdy jest potrzebny. Dane nie są zmienione bez uprawnień.'], ['Ile łączy ma pełna siatka?', r`$\frac{n(n-1)}2$`]] },
'ti-optym': {
  cz: [
    ['O co chodzi', 'Masz coś ustalić (zmienne), coś ma wyjść jak najlepiej (funkcja celu) i czegoś nie wolno przekroczyć (ograniczenia). To cała optymalizacja.'],
    ['Obszar dopuszczalny', 'Ograniczenia wycinają z płaszczyzny figurę. Każdy punkt w środku i na brzegu jest dozwolony. Szukasz najlepszego z nich.'],
    ['Dlaczego wystarczą rogi', 'Gdy wszystko jest liniowe, funkcja rośnie równo w jedną stronę. Idziesz więc w tę stronę aż do brzegu, a potem do rogu. Najlepszy wynik jest w wierzchołku.'],
    ['Solver', 'W arkuszu wskazujesz komórkę celu, komórki zmieniane i warunki. Dla zadań liniowych wybierz metodę Simplex LP.'],
    ['Gdy funkcja jest krzywa', 'Może mieć kilka dołków. Metoda zaczyna w jednym punkcie i schodzi do najbliższego. Warto spróbować kilku punktów startu.']],
  prz: { tr: r`Zmaksymalizuj $f=4x+3y$ przy $x\ge0$, $y\ge0$, $x\le5$, $x+y\le8$.`, kroki: [r`Wierzchołki: $(0,0)$, $(5,0)$, $(5,3)$, $(0,8)$.`, r`$(5,0)$: $4\cdot5=20$. $(0,8)$: $3\cdot8=24$.`, r`$(5,3)$: $4\cdot5+3\cdot3=29$. To jest maksimum.`], spr: ['4*5+3*3==29', 'max(4*q+3*w for q in range(6) for w in range(9) if q+w<=8)==29'] },
  py: ['Gdzie leży najlepsze rozwiązanie zadania liniowego?', ['W wierzchołku obszaru', 'Zawsze w środku obszaru', 'Poza obszarem'], 'Czasem najlepszy jest cały bok, ale jego końce to też wierzchołki.'],
  f: [
    ['Trzy części zadania optymalizacji', 'Zmienne, funkcja celu, ograniczenia'], ['Programowanie liniowe', 'Funkcja celu i ograniczenia są liniowe.'], ['Metoda simplex', 'Przechodzi po wierzchołkach do coraz lepszego.'], ['Funkcja Rosenbrocka', 'Test z wąską, zakrzywioną doliną. Minimum w (1, 1).'],
    ['Funkcja Ackleya', 'Test z dużą liczbą minimów lokalnych.'], ['Po co warunek nieujemności?', 'Żeby nie wyszła np. ujemna liczba sztuk.'], ['Minimum lokalne', 'Najniższy punkt w okolicy, ale niekoniecznie najniższy w ogóle.']] },
'ti-windows': {
  cz: [
    ['Dwa światy', 'Zwykłe programy działają w trybie użytkownika i nie dotykają sprzętu. Jądro działa w trybie jądra i może wszystko. Dzięki temu błąd w programie nie psuje całego systemu.'],
    ['Droga do sprzętu', 'Program prosi bibliotekę, ta wchodzi przez Ntdll.dll do jądra (Ntoskrnl.exe), jądro woła sterownik, a sterownik przez HAL steruje urządzeniem.'],
    ['Start systemu', 'Smss.exe rusza jako pierwszy. Potem Wininit uruchamia Services.exe, czyli zarządcę usług, a Winlogon pokazuje logowanie.'],
    ['Usługi i rejestr', 'Usługa to program działający w tle bez okna. Ustawienia systemu, usług i programów leżą w rejestrze, a edytuje się je w regedit.']],
  prz: { tr: 'Menedżer zadań pokazuje: System Idle Process 70%, przeglądarka 18%, reszta 12%. Jakie jest prawdziwe obciążenie procesora?', kroki: ['Idle to wolny czas, a nie praca.', r`$100-70=30$, czyli obciążenie to 30 procent.`, r`Sprawdzenie: $18+12=30$.`], spr: ['100-70==30', '18+12==30'] },
  py: ['Program chce zapisać plik na dysku. Kto naprawdę steruje dyskiem?', ['Sterownik w trybie jądra', 'Sam program', 'Regedit'], 'Program tylko prosi system o zapis.'],
  f: [
    ['Tryb użytkownika a tryb jądra', 'Programy bez dostępu do sprzętu i jądro z pełnym dostępem'], ['Ntdll.dll', 'Brama z trybu użytkownika do jądra'], ['Ntoskrnl.exe', 'Centrum wykonawcze i jądro'], ['HAL.dll', 'Ukrywa różnice w sprzęcie.'],
    ['Smss.exe', 'Menedżer sesji, pierwszy proces trybu użytkownika'], ['Services.exe', 'Zarządza usługami.'], ['Winlogon', 'Obsługuje logowanie.'], ['Usługa Windows a Linux', 'Odpowiednik to demon.'], ['Regedit', 'Edytor rejestru, czyli bazy ustawień'], ['System Idle Process', 'Pokazuje wolny czas procesora.'], ['Rodzaje sterowników', 'Magistrali, funkcyjne, filtrujące']] }
});
const F = (id, f) => BAZA.lekcje[id].f.push(...f);
F('ti-podstawy', [['Czym jest rekord?', 'Zbiór powiązanych pól, np. dane jednej osoby'], ['Co to redundancja?', 'Celowy nadmiar, żeby system przetrwał awarię']]);
F('ti-latex', [
  ['Jak rozdzielić kolumny i wiersze tabeli?', r`Kolumny: &. Wiersze: \\.`], ['Pakiet do obrazów', r`graphicx, polecenie \includegraphics`], ['Spis rysunków i spis tabel', r`\listoffigures i \listoftables`], ['Wielkości tekstu rosnąco', r`\tiny, \small, \large, \Large, \LARGE, \huge`],
  ['Motyw i kolory Beamera', r`\usetheme i \usecolortheme`], ['Punkt od drugiego kroku', r`\item<2->`], ['Bibliografia: plik i odwołanie', r`Plik .bib i polecenie \cite{klucz}`], ['Marginesy', 'Pakiet geometry'], ['Wzór w osobnej linii bez numeru', r`\[ ... \]`], ['Kod programu w dokumencie', 'Pakiet listings, środowisko lstlisting']]);
F('ti-arkusze', [
  ['SUMA.WARUNKÓW', 'Sumuje komórki spełniające kilka warunków.'], ['Scenariusze', 'Porównują wyniki dla kilku zestawów danych: „co, jeśli”.'], ['Dim i Const', 'Zmienna i stała w VBA'], ['Exit For i Exit Do', 'Od razu kończą pętlę.'], ['On Error GoTo 0', 'Przywraca zatrzymanie programu przy błędzie.'],
  ['Err.Number i Err.Description', 'Numer i opis błędu w VBA'], ['Zapis do komórki w VBA', 'Worksheets("Arkusz1").Range("A1") = a'], ['Typ Variant', 'Przechowa dowolną wartość.']]);
F('ti-sql', [
  ['Poziomy izolacji od najsłabszego', 'READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE'], ['Brudny odczyt', 'Odczyt zmian, których ktoś jeszcze nie zatwierdził'], ['Zatwierdzanie dwufazowe', 'Najpierw prepare (gotowość), potem commit.'], ['Klucz złożony', 'Klucz z kilku kolumn'], ['Klucz kandydujący', 'Mógłby być kluczem głównym.'],
  ['INNER JOIN a LEFT JOIN', 'INNER: tylko pary. LEFT: wszystkie wiersze z lewej tabeli.'], ['B-drzewo czy bitmapa?', 'B-drzewo: dużo różnych wartości. Bitmapa: mało wartości i rzadkie zmiany.'], ['Obrona przed SQL injection', 'Zapytania z parametrami'], ['Bazy rozproszone: przykłady', 'CockroachDB, TiDB, Google Spanner, YugabyteDB'], ['QBE', 'Budowanie zapytania w siatce, np. w Accessie']]);
F('ti-obliczenia', [
  ['Schemat Hornera: jak liczyć?', 'Pomnóż przez x i dodaj następny współczynnik. Powtarzaj.'], ['Horner: ile mnożeń?', 'Tyle, ile wynosi stopień wielomianu'], ['Stopień wielomianu przez n + 1 punktów', 'Co najwyżej n'], ['Pierwszy indeks w MATLAB-ie', '1'], ['Co robi apostrof w MATLAB-ie?', 'Transpozycję: wiersz zamienia w kolumnę.'], ['inv, meshgrid, surf', 'Odwrotność macierzy, siatka punktów, wykres powierzchni'], ['linspace(a, b, n) a zapis a:k:b', 'linspace: podajesz liczbę punktów. Dwukropek: podajesz krok.']]);
F('ti-systemy', [
  ['L1, L2, L3', 'L1: dane aktualne. L2: przewidywane. L3: wspólna dla rdzeni.'], ['Segmentacja a stronicowanie', 'Kawałki różnej długości a kawałki równe'], ['Program a proces', 'Plik na dysku a program w trakcie działania'], ['NTFS i EXT4', 'Systemy plików Windows i Linuksa'], ['Jak uniknąć zakleszczenia?', 'Zajmować zasoby zawsze w tej samej kolejności.']]);
F('ti-skrypty', [
  ['Co znaczy 2>&1?', 'Błędy idą tam, gdzie zwykły wynik.'], ['nohup', 'Program działa po zamknięciu terminala.'], ['@echo off', 'Nie pokazuj wykonywanych poleceń.'], ['Zmienna zmieniana w pętli cmd', 'SETLOCAL ENABLEDELAYEDEXPANSION i !x!'], ['Lista plików w PowerShellu', 'Get-ChildItem'], ['Kolejność w FOR /L', 'Start, krok, koniec'],
  ['Kolejność w Bashu {a..b..k}', 'Początek, koniec, krok'], ['Komentarz w cmd', 'rem'], ['Spacje przy przypisaniu w Bashu', 'Nie wolno: a=5, a nie a = 5.'], ['ps, top, grep, find', 'Procesy, obciążenie, szukanie tekstu, szukanie plików']]);
F('ti-python', [['Funkcja bez return', 'Zwraca None.'], ['7 // 2 i 7 % 2', '3 i 1'], ['Dodanie na koniec listy', 't.append(x)'], ['break a continue', 'Koniec pętli a pominięcie jednego obrotu'], ['d.get(k, 0)', 'Wartość pod kluczem k albo 0, gdy klucza nie ma']]);
F('ti-bezp', [
  ['DES: klucz i blok', '56 i 64 bity'], ['AES: klucze i blok', '128, 192, 256 bitów. Blok 128 bitów.'], ['Szyfr strumieniowy a blokowy', 'Bit po bicie a całe bloki'], ['Jak odbiorca sprawdza podpis?', 'Liczy skrót i porównuje z odszyfrowanym kluczem publicznym nadawcy.'], ['Phishing', 'Wyłudzanie danych przez podszywanie się'], ['DV, OV, EV', 'Certyfikat domeny, organizacji i rozszerzony'], ['Co robi VPN?', 'Szyfruje ruch i ukrywa adres IP.'], ['SEO', 'Dopasowanie strony do wyszukiwarek'], ['Google Scholar', 'Wyszukiwarka prac naukowych'], ['Co HTTPS ukrywa, a czego nie?', 'Ukrywa treść. Nie ukrywa adresu IP serwera.']]);
F('ti-struktury', [
  ['Siedem funkcji rosnąco', r`$1$, $\log n$, $n$, $n\log n$, $n^2$, $n^3$, $2^n$`], ['Definicja $O(g(n))$', r`Od pewnego $n_0$: $f(n)\le c\cdot g(n)$`], ['Lista dwukierunkowa', 'Węzeł zna następny i poprzedni.'], ['push, pop, top', 'Dodaj, zdejmij i zwróć, tylko odczytaj'], ['Liść i korzeń', 'Węzeł bez synów i węzeł bez ojca'], ['Wysokość drzewa', 'Największy poziom, liczony od 0 w korzeniu'],
  ['Przepełniony stos na tablicy', 'Najlepiej podwoić rozmiar.'], ['removeMin krok po kroku', 'Ostatni element do korzenia, potem zamieniaj z mniejszym synem.'], ['Kolejka priorytetowa', 'Zawsze oddaje element z najmniejszym kluczem. Robi się ją na kopcu.']]);
F('ti-protokoly', [['Jak z TTL policzyć liczbę routerów?', 'TTL na starcie minus TTL na końcu'], ['Ile danych pliku mieści ramka 1500 B?', '1460 B, bo 40 B zajmują nagłówki IP i TCP.']]);
F('ti-neuro', [['Ile parametrów ma neuron?', 'Tyle, ile wejść, plus jeden próg'], ['Paczka (batch)', 'Grupa przykładów, po której sieć poprawia wagi']]);
})();
