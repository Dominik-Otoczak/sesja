// Technologie informacyjne, ciąg dalszy: nowe działy, pytania w stylu kolokwium i zadania do policzenia. Liczby i treści własne.
(() => {
const r = String.raw;
const Q = (id, polecenie, opcje, wyjasnienie, n = 1, spr) => ({ id: 'ti-' + id, typ: 'test', poziom: 1, polecenie, opcje, dobre: [...Array(n).keys()], wyjasnienie, ...(spr ? { spr: { py: spr } } : {}) });
const D = (id, zrodlo, teoria, metoda, pulapki, zadania) => BAZA.dodajDzial({ id, przedmiot: 'ti', zrodlo, teoria, metody: [{ nazwa: metoda[0], kroki: metoda.slice(1) }], pulapki, zadania });
const dodaj = (id, teoria, zadania) => { const d = BAZA.dzialy[id]; d.teoria.push(...teoria); d.zadania.push(...BAZA.normuj(zadania)); };
// Z: zadanie z wynikiem. o = dodatkowe pola (kod i jezyk do pokazania, tol)
const Z = (id, poziom, polecenie, odp, odpTex, py, wskazowka, kroki, wyj, o = {}) => ({ id: 'ti-' + id, typ: 'ti-' + id.replace(/-\d+$/, ''), poziom, polecenie, ...(odp.includes(';') ? { typOdp: 'wektor' } : {}), odp, odpTex, spr: { py }, wskazowka, kroki, wyj, ...o });
// P: program w Pythonie lub Bashu. Wynik sprawdza tools/testuj_kod.py, uruchamiając go naprawdę.
const P = (id, poziom, jezyk, kod, odp, wskazowka, kroki, wyj) => ({ id: 'ti-' + id, typ: 'test', poziom, nazwa: (jezyk === 'py' ? 'Python' : 'Bash') + ': przewidź wynik', polecenie: 'Co wypisze program? Podaj jedną liczbę.', jezyk, kod, odp, odpTex: odp, wskazowka, kroki, wyj });

/* ---------- nowe działy ---------- */
D('ti-kodowanie', 'Wykład 1: bity, bajty, kodowanie liczb', [
  'Bit to 0 albo 1. Bajt to 8 bitów. Według wykładu słowo ma 4 bajty, półsłowo 2, a podwójne słowo 8.',
  r`Przedrostki dziesiętne: 1 KB to $10^3$ B, 1 MB to $10^6$ B, 1 GB to $10^9$ B, 1 TB to $10^{12}$ B, 1 PB to $10^{15}$ B. Szybkość łącza podaje się w bitach (Mb/s, Gb/s).`,
  'Znak-moduł (ZM): pierwszy bit to znak (1 oznacza minus), reszta to wartość bezwzględna.',
  r`Uzupełnienie do dwóch (U2): najstarszy bit ma wagę ujemną, na 8 bitach $-128$. Zmiana znaku: odwróć wszystkie bity i dodaj 1.`,
  r`Zakres U2 na $n$ bitach: od $-2^{n-1}$ do $2^{n-1}-1$. Dla 8 bitów: od $-128$ do $127$.`,
  r`Liczba zmiennopozycyjna: $x=z\cdot m\cdot2^c$. Znak $z$, mantysa $m$ (od $\frac12$ do 1), cecha $c$ zapisana w U2. Liczb jest skończenie wiele, a im dalej od zera, tym rzadziej leżą.` ],
 [ 'Zapis liczby ujemnej w U2', 'Zapisz wartość bezwzględną na 8 bitach, z zerami z przodu.', 'Odwróć wszystkie bity.', 'Dodaj 1.', 'Sprawdź: zsumuj wagi jedynek, pierwszy bit liczy się jako −128.' ],
 [ 'Mb to megabity, MB to megabajty. Różnica to 8 razy.', 'W U2 nie wystarczy ustawić pierwszego bitu na 1. Tak robi się w ZM.', 'W ZM są dwa zera (+0 i −0), a w U2 jedno.' ],
 [
  Q('kod-20', 'Ile bajtów ma słowo według definicji z wykładu?', ['4', '2', '8', '1'], 'Półsłowo ma 2 bajty, a podwójne słowo 8.'),
  Q('kod-21', 'Dysk ma 1 TB. Ile to gigabajtów w przedrostkach dziesiętnych?', ['1000', '1024', '100', '8000'], r`$10^{12}:10^9=1000$. Wersja z 1024 to przedrostki dwójkowe: TiB i GiB.`, 1, '[0] if 10**12/10**9==1000 else [9]'),
  Q('kod-22', 'Jak zmienić znak liczby zapisanej w U2?', ['Odwrócić wszystkie bity i dodać 1', 'Zmienić tylko pierwszy bit', 'Odwrócić bity i odjąć 1', 'Dopisać zero z przodu'], 'Zmiana samego pierwszego bitu działa w zapisie znak-moduł.'),
  Q('kod-23', 'Jaką wagę ma najstarszy bit liczby 8-bitowej w U2?', [r`$-128$`, r`$128$`, r`$-127$`, r`$-1$`], r`$-2^{7}=-128$. Pozostałe bity mają zwykłe, dodatnie wagi.`, 1, '[0] if -2**7==-128 else [9]'),
  Q('kod-24', 'Jaki zakres ma 8-bitowa liczba w U2?', [r`od $-128$ do $127$`, r`od $-127$ do $127$`, r`od $0$ do $255$`, r`od $-128$ do $128$`], r`Zakres od $-127$ do $127$ ma znak-moduł, a od $0$ do $255$ liczba bez znaku.`),
  Q('kod-25', 'Po co używa się U2 zamiast znak-moduł?', ['Dodawanie i odejmowanie robi się tak samo jak dla liczb bez znaku', 'Liczby zajmują mniej miejsca', 'Można zapisać ułamki', 'Zakres jest dwa razy większy'], 'Jeden układ dodający w procesorze wystarcza dla liczb dodatnich i ujemnych.'),
  Q('kod-26', 'Ile zapisów ma zero w kodzie znak-moduł?', ['2', '1', '0', '8'], 'Same zera albo jedynka i same zera, czyli +0 i −0.'),
  Q('kod-27', 'Z czego składa się liczba zmiennopozycyjna?', ['Ze znaku', 'Z mantysy', 'Z cechy (wykładnika)', 'Z adresu'], r`$x=z\cdot m\cdot2^c$`, 3),
  Q('kod-28', 'Co jest prawdą o liczbach zmiennopozycyjnych w komputerze?', ['Jest ich skończenie wiele', 'Im dalej od zera, tym rzadziej leżą', 'Leżą w równych odstępach', 'Zapisują dokładnie każdy ułamek'], 'Mantysa ma stałą liczbę bitów, więc przy dużej cesze krok między liczbami rośnie.', 2),
  Q('kod-29', 'Łącze ma 1 Gb/s. Ile to najwyżej megabajtów na sekundę?', ['125', '1000', '8000', '100'], r`$1000:8=125$ MB/s.`, 1, '[0] if Rational(1000,8)==125 else [9]'),
  Q('kod-30', 'Co odpowiada za wielkość zakresu, a co za dokładność liczby zmiennopozycyjnej?', ['Cecha za zakres, mantysa za dokładność', 'Mantysa za zakres, cecha za dokładność', 'Znak za oba', 'Tylko mantysa za oba'], 'Cecha to wykładnik dwójki. Mantysa niesie cyfry znaczące.'),
  Z('kod-40', 1, 'Zamień liczbę 90 na system dwójkowy.', '1011010', '1011010', "int(bin(90)[2:])", 'Rozłóż 90 na potęgi dwójki: zacznij od 64.', [r`$90=64+16+8+2$.`, 'Wagi 64, 32, 16, 8, 4, 2, 1 dają bity 1, 0, 1, 1, 0, 1, 0.', 'Wynik: 1011010.'], 'Każdy bit mówi, czy dana potęga dwójki wchodzi do sumy. Na 8 bitach dopisujesz z przodu zero: 01011010.'),
  Z('kod-41', 1, 'Zamień szesnastkowe B7 na system dziesiętny.', '183', '183', "int('B7',16)", 'B to 11. Pierwsza cyfra ma wagę 16.', ['B to 11, a 7 to 7.', r`$11\cdot16+7=183$.`], 'Cyfry A, B, C, D, E, F oznaczają 10, 11, 12, 13, 14, 15.'),
  Z('kod-42', 2, r`Zapisz liczbę $-52$ w kodzie U2 na 8 bitach.`, '11001100', '11001100', "int(bin(256-52)[2:])", 'Najpierw zapisz 52 na 8 bitach.', [r`$52=32+16+4$, czyli 00110100.`, 'Odwróć bity: 11001011.', 'Dodaj 1: 11001100.'], r`Sprawdzenie wagami: $-128+64+8+4=-52$. Zgadza się.`),
  Z('kod-43', 2, 'Jaką liczbę dziesiętną oznacza 10110101 w kodzie U2 (8 bitów)?', '-75', '-75', '-128+32+16+4+1', r`Pierwszy bit ma wagę $-128$.`, ['Jedynki stoją przy wagach −128, 32, 16, 4 i 1.', r`$-128+32+16+4+1=-75$.`], 'Pierwszy bit to 1, więc od razu wiadomo, że liczba jest ujemna.'),
  Z('kod-44', 1, r`Zapisz liczbę $-52$ w kodzie znak-moduł na 8 bitach.`, '10110100', '10110100', "int('1'+format(52,'07b'))", 'Pierwszy bit to znak, a pozostałe 7 to 52.', ['52 na siedmiu bitach to 0110100.', 'Znak minus to 1 z przodu: 10110100.'], 'Porównaj z U2, gdzie ta sama liczba to 11001100. Ten sam ciąg bitów znaczy co innego w każdym kodzie.'),
  Z('kod-45', 3, r`Oblicz w U2 na 8 bitach $45+(-52)$. Podaj wynik jako 8 bitów.`, '11111001', '11111001', "int(bin((45+256-52)%256)[2:])", r`$45$ to 00101101, a $-52$ to 11001100. Dodaj w słupku.`, [r`$45=32+8+4+1$, czyli 00101101.`, r`$-52$ to 11001100.`, 'Dodawanie w słupku: 00101101 + 11001100 = 11111001.', r`Sprawdzenie: $-128+64+32+16+8+1=-7$.`], 'W U2 nie trzeba osobnego odejmowania. Zwykłe dodawanie daje poprawny wynik ze znakiem. Gdyby wyszedł dziewiąty bit, trzeba go odrzucić.'),
  Z('kod-46', 2, r`Liczba ma postać $x=z\cdot m\cdot2^c$. Dane: $z=-1$, mantysa dwójkowo $0{,}101$, cecha $c=3$. Podaj $x$.`, '-5', '-5', '-(Rational(1,2)+Rational(1,8))*2**3', r`Bity po przecinku mają wagi $\frac12$, $\frac14$, $\frac18$.`, [r`$m=\frac12+\frac18=\frac58$.`, r`$x=-\frac58\cdot8=-5$.`], 'Cecha przesuwa przecinek. Mnożenie przez 8 to przesunięcie o 3 miejsca: 0,101 zmienia się w 101, czyli 5.'),
  Z('kod-47', 2, 'Plik ma 750 MB, a łącze 100 Mb/s. Ile sekund potrwa pobieranie (bez narzutu protokołów)?', '60', r`60\text{ s}`, '750*8/100', 'Zamień megabajty na megabity.', [r`$750\cdot8=6000$ Mb.`, r`$6000:100=60$ s.`], 'Duże B to bajty, małe b to bity. Pominięcie ósemki to najczęstszy błąd.'),
  Z('kod-48', 1, 'Ile bitów potrzeba, żeby ponumerować 300 różnych obiektów?', '9', '9', 'ceiling(log(300,2))', r`Szukaj najmniejszego $n$, dla którego $2^n\ge300$.`, [r`$2^8=256$, za mało.`, r`$2^9=512$, wystarczy. Potrzeba 9 bitów.`], 'Każdy dodatkowy bit podwaja liczbę możliwości. Wynik zawsze zaokrągla się w górę.') ]);

D('ti-sprzet', 'Wykład 1: budowa komputera i licencje', [
  'Jednostka centralna: płyta główna, procesor, pamięć operacyjna. Reszta to urządzenia zewnętrzne: wejścia (klawiatura, mysz), wyjścia (monitor, drukarka) i pamięci zewnętrzne.',
  'Płyta główna: BIOS leży w pamięci ROM, CMOS trzyma konfigurację, mostek południowy obsługuje wolniejsze urządzenia, Super IO klawiaturę i mysz.',
  'Złącza: SATA dla dysków, PCI Express dla kart (połączenie punkt-punkt), M.2 dla szybkich dysków SSD.',
  'Procesor: częstotliwość, długość słowa, liczba rdzeni. Rdzenie P są wydajne, rdzenie E oszczędne i wykonują jeden wątek.',
  'Hierarchia pamięci od najszybszej i najdroższej za bit: rejestry, cache, RAM, dysk. W tę samą stronę rośnie pojemność.',
  'SSD: pamięć flash, nieulotna, ograniczona liczba zapisów. HDD: talerze i głowice, liczy się prędkość obrotowa.',
  'Licencje: OEM sprzedawana ze sprzętem i nieprzenoszalna, BOX przenoszalna (jeden komputer naraz), freeware darmowa, shareware na próbę, open source z dostępem do kodu (GPL, Apache, MIT).' ],
 [ 'Jak rozpoznać licencję', 'Kupiona razem z komputerem i z nim związana: OEM.', 'Pudełko, które możesz przenieść na nowy komputer: BOX.', 'Za darmo, ale bez kodu: freeware. Do wypróbowania: shareware.', 'Masz kod i możesz go zmieniać: open source.' ],
 [ 'Freeware to nie open source. Program może być darmowy i mieć zamknięty kod.', 'RAM jest ulotna: po wyłączeniu prądu dane znikają. SSD i HDD pamiętają dalej.', 'BIOS i CMOS to co innego: BIOS to program, a CMOS przechowuje jego ustawienia.' ],
 [
  Q('spr-20', 'Która licencja jest związana z kupionym sprzętem i nie można jej przenieść?', ['OEM', 'BOX', 'Freeware', 'GPL'], 'BOX można przenieść na inny komputer, ale działa na jednym naraz.'),
  Q('spr-21', 'Które licencje należą do open source?', ['GPL', 'Apache', 'MIT', 'OEM'], 'OEM to licencja komercyjna.', 3),
  Q('spr-22', 'Czym shareware różni się od freeware?', ['Shareware jest do wypróbowania, freeware jest darmowe', 'Shareware ma otwarty kod', 'Freeware działa tylko 30 dni', 'Niczym'], 'Shareware po okresie próbnym zwykle wymaga zakupu.'),
  Q('spr-23', 'Co jest ustawione od najszybszej do najwolniejszej pamięci?', ['rejestry, cache, RAM, dysk', 'cache, rejestry, RAM, dysk', 'RAM, cache, rejestry, dysk', 'dysk, RAM, cache, rejestry'], 'Im bliżej procesora, tym szybciej, ale mniej miejsca i drożej za bit.'),
  Q('spr-24', 'Co rośnie, gdy przechodzisz z cache do RAM i na dysk?', ['Pojemność', 'Czas dostępu', 'Cena za bit', 'Szybkość'], 'Cena za bit i szybkość maleją.', 2),
  Q('spr-25', 'Która pamięć traci dane po wyłączeniu zasilania?', ['RAM', 'SSD', 'HDD', 'ROM'], 'RAM jest ulotna. Flash w SSD i talerze HDD są nieulotne.'),
  Q('spr-26', 'Co jest wadą dysków SSD?', ['Ograniczona liczba zapisów', 'Hałas talerzy', 'Wolne ustawianie głowicy', 'Utrata danych po każdym wyłączeniu'], 'Komórki flash się zużywają, dlatego kontroler rozkłada zapisy równomiernie.'),
  Q('spr-27', 'Do czego służy złącze M.2?', ['Do podłączania szybkich dysków SSD', 'Do podłączania monitora', 'Do zasilania płyty', 'Do podłączania drukarki'], 'Małe dyski w kształcie paska wpina się wprost w płytę.'),
  Q('spr-28', 'Co jest prawdą o PCI Express?', ['Łączy urządzenia punkt-punkt', 'Służy m.in. do kart graficznych', 'To rodzaj pamięci RAM', 'Wszystkie karty dzielą jedną wspólną szynę'], 'Każda karta ma własne linie, więc nie czeka na inne.', 2),
  Q('spr-29', 'Czym różni się rdzeń E od rdzenia P?', ['Jest oszczędniejszy i wykonuje jeden wątek', 'Jest szybszy i ma dwa wątki', 'Obsługuje tylko grafikę', 'Działa tylko przy wyłączonym systemie'], 'E od efficiency (oszczędność), P od performance (wydajność).'),
  Q('spr-30', 'Które elementy należą do jednostki centralnej?', ['Procesor', 'Pamięć operacyjna', 'Płyta główna', 'Drukarka'], 'Drukarka to urządzenie zewnętrzne.', 3),
  Q('spr-31', 'Za co odpowiada mostek południowy?', ['Za wolniejsze urządzenia, np. dyski i USB', 'Za rdzenie procesora', 'Za chłodzenie', 'Za obraz na monitorze'], 'Szybkie elementy łączą się bliżej procesora.'),
  Q('spr-32', 'Które rozkazy wykonuje procesor?', ['Kopiowanie danych', 'Działania arytmetyczne', 'Operacje na bitach i skoki', 'Tłumaczenie programu z języka C'], 'Tłumaczeniem zajmuje się kompilator, czyli program.', 3),
  Z('spr-40', 1, 'Procesor ma 6 rdzeni P po 2 wątki i 8 rdzeni E po 1 wątku. Ile wątków wykona naraz?', '20', '20', '6*2+8', 'Policz osobno rdzenie P i E.', [r`Rdzenie P: $6\cdot2=12$.`, r`Rdzenie E: 8.`, r`$12+8=20$.`], 'Rdzenie P mają hyperthreading, czyli dwa wątki na rdzeń. Rdzenie E go nie mają.'),
  Z('spr-41', 2, 'Ile daje działanie bitowe 13 XOR 6? Podaj wynik dziesiętnie.', '11', '11', '13^6', 'Zapisz obie liczby na 4 bitach. XOR daje 1 tam, gdzie bity się różnią.', ['13 to 1101, a 6 to 0110.', 'Bity różnią się na pozycjach 1, 3 i 4: 1011.', r`1011 to $8+2+1=11$.`], 'AND daje 1, gdy oba bity są jedynkami (tutaj 0100, czyli 4). OR, gdy co najmniej jeden (1111, czyli 15).'),
  Z('spr-42', 2, 'Liczbę 5 przesunięto bitowo o 3 miejsca w lewo. Ile wyszło?', '40', '40', '5<<3', 'Jedno przesunięcie w lewo to mnożenie przez 2.', ['5 to 101. Po przesunięciu: 101000.', r`$5\cdot2^3=40$.`], 'Przesunięcie w prawo dzieli przez 2 i odrzuca resztę. Procesor robi to szybciej niż zwykłe mnożenie.'),
  Z('spr-43', 2, 'Dysk SSD ma trwałość 600 TB zapisów. Codziennie zapisujesz 50 GB. Na ile dni wystarczy?', '12000', r`12000\text{ dni}`, '600*1000/50', 'Zamień terabajty na gigabajty.', [r`$600\text{ TB}=600000$ GB.`, r`$600000:50=12000$ dni.`], 'To ponad 32 lata. Limit zapisów istnieje, ale w zwykłym użyciu rzadko jest problemem.') ]);

D('ti-sieci', 'Wykład 1: sieci, porty i niezawodność', [
  'Adres MAC ma 48 bitów i jest przypisany do karty. Pierwsze 24 bity oznaczają producenta. Adres IP jest logiczny i zależy od sieci.',
  'Urządzenia: switch i most (warstwa 2, adresy MAC), router (warstwa 3, adresy IP), punkt dostępu (Wi-Fi), wzmacniacz (tylko odtwarza sygnał).',
  'Zasięgi z wykładu: skrętka 100 m, światłowód do ok. 100 km, radio ok. 500 m.',
  'Topologie: liniowa, magistrala, pierścień, podwójny pierścień, gwiazda, rozszerzona gwiazda, hierarchiczna, siatka.',
  'Porty: FTP 20 i 21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, NTP 123, IMAP 143, HTTPS 443.',
  'DHCP przydziela adres IP, maskę, bramę i serwer DNS. DNS zamienia nazwę na adres IP.',
  'Bezpieczeństwo to m.in. dostępność (system działa, gdy jest potrzebny) i integralność (nikt nie zmienił danych). Zagrożenia pasywne to awarie i katastrofy, a aktywne to celowe ataki, np. DoS.',
  'Redundancja sprzętu: RAID, mirroring, duplexing, klastry, kopia poza budynkiem. Redundancja połączeń: co najmniej dwie trasy.',
  'STP wyłącza zapasowe połączenia między switchami, żeby nie powstała pętla, i włącza je po awarii (około minuty). RIP wybiera trasę po liczbie przeskoków, OSPF po stanie łączy. HSRP daje zapasową bramę domyślną.' ],
 [ 'Jak dopasować protokół do warstwy', 'Aplikacja: HTTP, FTP, SMTP, DNS. Prezentacja: MIME, SSL/TLS.', 'Transport: TCP, UDP. Tu są numery portów.', 'Sieć: IP, ICMP, IGMP, IPsec. Tu działa router.', 'Łącze danych: Ethernet, ARP, STP. Tu działa switch.' ],
 [ 'HTTP to 80, a HTTPS 443. SMTP (25) wysyła, POP3 (110) i IMAP (143) odbierają.', 'Mirroring i duplexing to dwa dyski z tym samym. W duplexingu każdy dysk ma jeszcze osobny kontroler.', 'RAID nie zastępuje kopii zapasowej: skasowany plik znika z obu dysków naraz.' ],
 [
  Q('sie-20', 'Które porty są dobrze przypisane?', ['HTTPS 443', 'SSH 22', 'DNS 53', 'SMTP 80'], '80 to HTTP, a SMTP ma 25.', 3),
  Q('sie-21', 'Na którym porcie działa IMAP?', ['143', '110', '25', '443'], '110 to POP3, a 25 to SMTP.'),
  Q('sie-22', 'Do czego służą porty 20 i 21?', ['Do FTP', 'Do SSH', 'Do DNS', 'Do poczty'], 'Port 21 przenosi polecenia, a 20 dane.'),
  Q('sie-23', 'Ile bitów ma adres MAC i co oznacza jego pierwsza połowa?', ['48 bitów, producenta karty', '32 bity, numer sieci', '48 bitów, numer sieci', '128 bitów, producenta karty'], '32 bity ma IPv4, a 128 bitów IPv6.'),
  Q('sie-24', 'Które urządzenie przekazuje ramki na podstawie tablicy adresów MAC?', ['Switch', 'Router', 'Wzmacniacz', 'Serwer DNS'], 'Router patrzy na adresy IP, a wzmacniacz nie patrzy na adresy wcale.'),
  Q('sie-25', 'Które urządzenie łączy różne sieci IP?', ['Router', 'Switch warstwy 2', 'Wzmacniacz', 'Skrętka'], 'Router działa w warstwie 3.'),
  Q('sie-26', 'W której topologii awaria jednego kabla odcina tylko jedno urządzenie?', ['Gwiazda', 'Magistrala', 'Liniowa', 'Pojedynczy pierścień z transmisją w jedną stronę'], 'W gwieździe każdy ma swój kabel. Słabym punktem jest urządzenie w środku.'),
  Q('sie-27', 'Która topologia daje najwięcej tras zapasowych?', ['Siatka', 'Gwiazda', 'Magistrala', 'Liniowa'], 'W pełnej siatce każdy węzeł łączy się z każdym.'),
  Q('sie-28', 'Co DHCP przekazuje komputerowi?', ['Adres IP', 'Maskę podsieci', 'Bramę domyślną i adres DNS', 'Adres MAC'], 'Adres MAC jest już zapisany w karcie sieciowej.', 3),
  Q('sie-29', 'Do czego służy protokół STP?', ['Blokuje nadmiarowe połączenia między switchami, żeby nie było pętli', 'Szyfruje pocztę', 'Zamienia nazwy na adresy IP', 'Przydziela adresy IP'], 'Gdy główna trasa padnie, STP włącza zapasową.'),
  Q('sie-30', 'Po czym protokół RIP wybiera trasę?', ['Po liczbie przeskoków', 'Po cenie łącza', 'Po adresie MAC', 'Losowo'], 'OSPF patrzy na stan łączy, więc bierze pod uwagę ich szybkość.'),
  Q('sie-31', 'Co zapewnia HSRP?', ['Zapasową bramę domyślną', 'Szyfrowanie stron', 'Kopię dysku', 'Dłuższy zasięg Wi-Fi'], 'Dwa routery udają jeden. Gdy pierwszy padnie, drugi przejmuje jego adres.'),
  Q('sie-32', 'Które rozwiązania to redundancja sprzętowa?', ['RAID', 'Klaster serwerów', 'Kopia zapasowa poza budynkiem', 'Silne hasło'], 'Hasło chroni dostęp, ale nie zastąpi zepsutego sprzętu.', 3),
  Q('sie-33', 'Czym duplexing różni się od mirroringu?', ['Każdy dysk ma własny kontroler', 'Dane są tylko na jednym dysku', 'Działa bez drugiego dysku', 'Szyfruje dane'], 'Dzięki temu system przeżyje też awarię kontrolera.'),
  Q('sie-34', 'Atak DoS narusza przede wszystkim:', ['dostępność', 'integralność', 'długość klucza', 'licencję'], 'Serwer jest zasypany żądaniami i nie odpowiada zwykłym użytkownikom.'),
  Q('sie-35', 'Co to jest integralność danych?', ['Dane nie zostały zmienione bez uprawnień', 'Dane są zawsze dostępne', 'Dane są zapisane w jednym pliku', 'Dane są szyfrowane'], 'Sprawdza się ją np. funkcją skrótu.'),
  Q('sie-36', 'Czym TCP różni się od UDP?', ['TCP nawiązuje połączenie i potwierdza odbiór', 'UDP ma mniejszy narzut', 'UDP gwarantuje kolejność', 'TCP działa tylko w sieci lokalnej'], 'UDP wysyła bez potwierdzeń, dlatego pasuje do rozmów i gier.', 2),
  Q('sie-37', 'Które protokoły działają w warstwie sieci?', ['IP', 'ICMP', 'TCP', 'HTTP'], 'TCP to transport, a HTTP aplikacja.', 2),
  Q('sie-38', 'Ułóż sieci od najmniejszej do największej.', ['PAN, LAN, WAN', 'LAN, PAN, WAN', 'WAN, LAN, PAN', 'PAN, WAN, LAN'], 'PAN to otoczenie jednej osoby, LAN budynek, WAN kraje i kontynenty.'),
  Z('sie-40', 2, 'Pełna siatka ma 8 węzłów, każdy połączony z każdym. Ile jest połączeń?', '28', '28', 'binomial(8,2)', r`Każdy z 8 węzłów ma 7 kabli, ale każdy kabel liczysz dwa razy.`, [r`$\frac{8\cdot7}2=28$.`], r`Wzór ogólny: $\frac{n(n-1)}2$. Gwiazda dla tych samych 8 urządzeń potrzebuje tylko 8 kabli do switcha.`),
  Z('sie-41', 2, 'Serwer jest dostępny przez 99,9% czasu. Ile godzin w roku (365 dni) może nie działać?', '8,76', r`8{,}76\text{ h}`, '365*24*0.001', 'Policz godziny w roku i weź 0,1%.', [r`$365\cdot24=8760$ h.`, r`$8760\cdot0{,}001=8{,}76$ h.`], 'Każda kolejna dziewiątka skraca przerwę 10 razy. Przy 99,99% to niecała godzina rocznie.', { tol: 0.01 }),
  Z('sie-42', 3, 'Każdy z dwóch dysków w mirroringu psuje się w ciągu roku z prawdopodobieństwem 0,05, niezależnie od drugiego. Jakie jest prawdopodobieństwo (w procentach), że w ciągu roku zepsują się oba?', '0,25', r`0{,}25\text{ procent}`, '0.05*0.05*100', 'Zdarzenia są niezależne, więc mnożysz.', [r`$0{,}05\cdot0{,}05=0{,}0025$.`, r`$0{,}0025\cdot100=0{,}25$ procent.`], 'Ryzyko spadło z 5% do 0,25%. W praktyce zepsuty dysk od razu się wymienia, więc wychodzi jeszcze mniej.', { tol: 0.01 }),
  Z('sie-43', 2, 'Dwa dyski po 4 TB pracują w mirroringu. Ile terabajtów danych się na nich zmieści?', '4', r`4\text{ TB}`, '4', 'Na obu dyskach jest to samo.', ['Drugi dysk jest kopią pierwszego.', 'Miejsca na dane jest tyle, ile na jednym dysku: 4 TB.'], 'Płacisz połową pojemności za to, że awaria jednego dysku nie kasuje danych.'),
  Z('sie-44', 2, 'Ile adresów dla urządzeń jest w sieci z prefiksem /26?', '62', '62', '2**6-2', r`Na urządzenia zostaje $32-26$ bitów.`, [r`$32-26=6$ bitów.`, r`$2^6-2=62$.`], 'Odejmujesz adres sieci (pierwszy) i adres rozgłoszeniowy (ostatni).') ]);

D('ti-optym', 'Wykład 5: optymalizacja i Solver', [
  'Zadanie optymalizacji ma trzy części: zmienne (co ustalasz), funkcję celu (co ma być największe albo najmniejsze) i ograniczenia.',
  r`Programowanie liniowe: funkcja celu i ograniczenia są liniowe, $f=c^Tx$. Rozwiązanie leży w wierzchołku obszaru dopuszczalnego.`,
  'Metoda simplex przechodzi po wierzchołkach, za każdym razem do lepszego.',
  'Funkcje do testowania metod: Rosenbrocka (wąska, zakrzywiona dolina) i Ackleya (dużo minimów lokalnych).',
  'Metoda dla funkcji nieliniowej może utknąć w minimum lokalnym. Wynik zależy od punktu startu.' ],
 [ 'Zadanie liniowe z dwiema zmiennymi', 'Nazwij zmienne i zapisz funkcję celu.', 'Zapisz ograniczenia, pamiętaj o nieujemności.', 'Znajdź wierzchołki obszaru: przecięcia prostych.', 'Policz funkcję celu w każdym wierzchołku i wybierz najlepszą.' ],
 [ 'Zapomniany warunek nieujemności: Solver może kazać wyprodukować −5 krzeseł.', 'Produkt z największym zyskiem na sztukę nie zawsze jest najlepszy, bo może zużywać dużo materiału.', 'Wierzchołek trzeba sprawdzić ze wszystkimi ograniczeniami.' ],
 [
  Q('opt-20', 'Z czego składa się zadanie optymalizacji?', ['Z funkcji celu', 'Ze zmiennych', 'Z ograniczeń', 'Z tablicy przestawnej'], 'W Solverze to kolejno: komórka celu, komórki zmieniane i warunki.', 3),
  Q('opt-21', 'Kiedy zadanie jest programowaniem liniowym?', ['Gdy funkcja celu i ograniczenia są liniowe', 'Gdy ma jedną zmienną', 'Gdy nie ma ograniczeń', 'Gdy wykres jest parabolą'], r`Liniowe wyrażenie to np. $3x+2y$. Iloczyn $xy$ albo kwadrat już nie.`),
  Q('opt-22', 'Którą metodę w Solverze wybierzesz do zadania liniowego?', ['Simplex LP', 'Metodę bisekcji', 'Sortowanie przez kopcowanie', 'Tablicę przestawną'], 'Dla zadań liniowych daje optimum globalne.'),
  Q('opt-23', 'Dlaczego funkcja Ackleya jest trudna do minimalizacji?', ['Ma dużo minimów lokalnych', 'Nie ma minimum', 'Jest liniowa', 'Ma tylko jedną zmienną'], 'Algorytm łatwo zatrzymuje się w najbliższym dołku.'),
  Q('opt-24', 'Co jest trudne w funkcji Rosenbrocka?', ['Minimum leży w wąskiej, zakrzywionej dolinie', 'Funkcja jest nieciągła', 'Nie da się policzyć jej wartości', 'Jest stała'], 'Do doliny trafia się szybko, ale wzdłuż dna idzie się powoli.'),
  Q('opt-25', 'Solver zwrócił ujemną liczbę sztuk. Czego zabrakło?', ['Warunku nieujemności zmiennych', 'Funkcji celu', 'Wykresu', 'Makra'], 'W Solverze jest też osobne pole, które ustawia nieujemność.'),
  Q('opt-26', 'Które problemy można rozwiązać Solverem?', ['Plan produkcji', 'Najtańsze trasy dostaw', 'Obsadę zmian pracowników', 'Usuwanie wirusów'], 'Wszystkie trzy mają cel i ograniczenia zapisane liczbami.', 3),
  Z('opt-40', 2, r`Zmaksymalizuj $f=5x+3y$ przy $x\ge0$, $y\ge0$, $x\le6$, $x+y\le10$. Podaj $x;\ y;\ f$.`, '6;4;42', r`x=6,\ y=4,\ f=42`, '(lambda m:[m[1],m[2],m[0]])(max((5*i+3*j,i,j) for i in range(7) for j in range(11) if i+j<=10))', r`Wierzchołki: $(0,0)$, $(6,0)$, $(6,4)$, $(0,10)$.`, [r`W $(6,0)$: $5\cdot6=30$.`, r`W $(0,10)$: $3\cdot10=30$.`, r`W $(6,4)$: $5\cdot6+3\cdot4=42$. To jest maksimum.`], r`Optimum leży tam, gdzie spotykają się dwa ograniczenia: $x=6$ i $x+y=10$. Wystarczy sprawdzić wierzchołki.`),
  Z('opt-41', 3, 'Stół daje 80 zł zysku i zajmuje 4 godziny pracy oraz 2 deski. Krzesło daje 30 zł, zajmuje 1 godzinę i 1 deskę. Masz 40 godzin i 24 deski. Podaj liczbę stołów, liczbę krzeseł i największy zysk.', '8;8;880', r`8\text{ i }8,\ 880`, '(lambda m:[m[1],m[2],m[0]])(max((80*i+30*j,i,j) for i in range(41) for j in range(41) if 4*i+j<=40 and 2*i+j<=24))', r`Ograniczenia: $4s+k\le40$ i $2s+k\le24$.`, [r`Funkcja celu: $80s+30k$.`, r`Przecięcie: odejmij równania, $2s=16$, więc $s=8$ i $k=24-2\cdot8=8$.`, r`Zysk: $80\cdot8+30\cdot8=880$ zł.`, r`Same stoły ($s=10$): $80\cdot10=800$ zł. Same krzesła ($k=24$): $30\cdot24=720$ zł.`], 'Mieszanka wygrywa, bo zużywa do końca i godziny, i deski. Same stoły zostawiają niewykorzystane deski, a same krzesła wolne godziny.'),
  Z('opt-42', 2, r`Zminimalizuj koszt $f=2x+3y$ przy $x+y\ge10$, $x\le7$, $y\ge0$. Podaj $x;\ y;\ f$.`, '7;3;23', r`x=7,\ y=3,\ f=23`, '(lambda m:[m[1],m[2],m[0]])(min((2*i+3*j,i,j) for i in range(8) for j in range(31) if i+j>=10))', r`Tańszy jest $x$. Weź go tyle, ile wolno.`, [r`$x=7$ to najwięcej, ile wolno.`, r`Zostaje $y=10-7=3$.`, r`$2\cdot7+3\cdot3=23$.`], 'Przy minimalizacji ograniczenie jest z dołu: trzeba zebrać co najmniej 10. Najpierw wykorzystujesz tańszą opcję, resztę dobierasz droższą.'),
  Z('opt-43', 1, r`Funkcja Rosenbrocka to $f(x,y)=(1-x)^2+100(y-x^2)^2$. Oblicz $f(2,3)$.`, '101', '101', '(1-2)**2+100*(3-4)**2', 'Podstaw i licz każdy nawias osobno.', [r`$(1-2)^2=1$.`, r`$100\cdot(3-2^2)^2=100$.`, r`$1+100=101$.`], r`Minimum tej funkcji jest w $(1,1)$ i wynosi 0. Czynnik 100 sprawia, że zejście z krzywej $y=x^2$ dużo kosztuje.`),
  Z('opt-44', 2, r`Solver minimalizuje $f(x)=x^2-10x+30$ przy warunku $x\le3$. Podaj $x;\ f$.`, '3;9', r`x=3,\ f=9`, '[3, 9-30+30]', r`Bez warunku minimum byłoby w $x=5$.`, [r`Wierzchołek paraboli: $x=\frac{10}2=5$, ale to łamie warunek.`, r`Na lewo od 5 funkcja maleje, więc najlepszy jest brzeg $x=3$.`, r`$3^2-10\cdot3+30=9$.`], 'Gdy ograniczenie odcina prawdziwe minimum, najlepszy punkt leży na brzegu. Solver zatrzyma się dokładnie tam.') ]);

D('ti-windows', 'Wykład 8: budowa systemu Windows', [
  'Programy działają w trybie użytkownika, a jądro w trybie jądra. Przejście odbywa się przez wywołanie systemowe.',
  'Ntdll.dll to brama z trybu użytkownika do jądra. Ntoskrnl.exe zawiera centrum wykonawcze i jądro. HAL.dll ukrywa różnice między płytami głównymi.',
  'Smss.exe (menedżer sesji) to pierwszy proces trybu użytkownika. Winlogon obsługuje logowanie, Csrss podsystem Windows, Wininit uruchamia usługi, a Services.exe nimi zarządza.',
  'Usługi Windows działają w tle, tak jak demony w Linuksie.',
  'Sterowniki: magistrali, funkcyjne i filtrujące.',
  'Rejestr przechowuje konfigurację systemu i programów. Edytor to regedit.',
  'Ctrl+Alt+Del trafia wprost do systemu i zwykły program nie może go przechwycić. Dlatego fałszywe okno logowania się nie uda.',
  'Jądro napisano głównie w C, z fragmentami w asemblerze.' ],
 [ 'Droga od programu do sprzętu w Windows', 'Program wywołuje funkcję z biblioteki podsystemu.', 'Ntdll.dll przełącza procesor w tryb jądra.', 'Ntoskrnl.exe sprawdza uprawnienia i wybiera sterownik.', 'Sterownik korzysta z HAL i steruje sprzętem.' ],
 [ 'Services.exe zarządza usługami, a sama usługa działa najczęściej w procesie svchost.exe.', 'Proces System Idle nie jest obciążeniem. Pokazuje wolny czas procesora.', 'Winlogon i Wininit to dwa różne procesy: logowanie i start systemu.' ],
 [
  Q('win-20', 'Za co odpowiada HAL.dll?', ['Ukrywa różnice w sprzęcie przed jądrem', 'Rysuje okna', 'Sprawdza hasło', 'Wysyła pocztę'], 'HAL to warstwa abstrakcji sprzętu.'),
  Q('win-21', 'Co zawiera Ntoskrnl.exe?', ['Centrum wykonawcze i jądro', 'Rejestr', 'Program Eksplorator', 'Bibliotekę okien'], 'To główny plik systemu, ładowany przy starcie.'),
  Q('win-22', 'Który proces trybu użytkownika startuje jako pierwszy?', ['Smss.exe', 'Winlogon.exe', 'Explorer.exe', 'Services.exe'], 'Menedżer sesji uruchamia następne procesy.'),
  Q('win-23', 'Dlaczego logowanie zaczyna się od Ctrl+Alt+Del?', ['Zwykły program nie może przechwycić tej kombinacji', 'Zwalnia pamięć', 'Szyfruje hasło na ekranie', 'Włącza kartę graficzną'], 'Masz pewność, że okno logowania pochodzi od systemu.'),
  Q('win-24', 'Czym w Linuksie jest odpowiednik usługi Windows?', ['Demonem', 'Potokiem', 'Partycją swap', 'Powłoką'], 'Oba działają w tle, bez okna.'),
  Q('win-25', 'Czym jest rejestr Windows?', ['Bazą ustawień systemu i programów', 'Listą plików na dysku', 'Pamięcią w procesorze', 'Dziennikiem odwiedzanych stron'], 'Rejestr procesora to coś zupełnie innego: mała, bardzo szybka pamięć.'),
  Q('win-26', 'Co robi Ntdll.dll?', ['Przekazuje wywołania z trybu użytkownika do jądra', 'Zarządza licencjami', 'Przechowuje hasła', 'Obsługuje tylko drukarkę'], 'Każdy program używa jej pośrednio.'),
  Q('win-27', 'Jakie są rodzaje sterowników według wykładu?', ['Magistrali', 'Funkcyjne', 'Filtrujące', 'Pivotowe'], 'Filtrujący dokłada coś do innego sterownika, np. skanowanie antywirusowe.', 3),
  Q('win-28', 'System Idle Process pokazuje 95%. Co to znaczy?', ['Procesor jest prawie bezczynny', 'Procesor jest przeciążony', 'W systemie jest wirus', 'Brakuje pamięci'], 'Ten proces zbiera czas, w którym nie ma nic do zrobienia.'),
  Q('win-29', 'W jakich językach napisano jądro Windows?', ['Głównie w C', 'Częściowo w asemblerze', 'W Pythonie', 'W PowerShellu'], 'Asembler jest tam, gdzie trzeba sterować procesorem bezpośrednio.', 2),
  Z('win-40', 1, 'System Idle Process zajmuje 85% czasu, a program A 9%. Ile procent zajmuje cała reszta?', '6', r`6\text{ procent}`, '100-85-9', 'Wszystkie procesy razem dają 100%.', [r`$100-85-9=6$.`], 'Rzeczywiste obciążenie to 15%, bo proces bezczynności liczy wolny czas.') ]);

/* ---------- rozszerzenia działów ---------- */
dodaj('ti-latex', [
  r`Wielkość tekstu od małej do dużej: \tiny, \small, \large, \Large, \LARGE, \huge. Krój: \textbf (gruby), \textit (kursywa).`,
  r`Rysunek: pakiet graphicx, środowisko figure, polecenia \includegraphics, \caption, \label. Tabela: środowisko tabular, & rozdziela kolumny, a \\ kończy wiersz.`,
  r`Spisy: \tableofcontents, \listoffigures, \listoftables, \lstlistoflistings. Kod programu: środowisko lstlisting z pakietu listings.`,
  r`Bibliografia: wpisy w pliku .bib, odwołanie \cite{klucz}. Wydruk listy: \printbibliography (biblatex) albo \bibliography{plik} (BibTeX).`,
  r`Beamer: \usetheme (wygląd), \usecolortheme (kolory), środowiska block, theorem, example. Nakładki: \item<2-> pokazuje punkt od drugiego kroku.` ], [
  Q('lat-20', 'Co rozdziela kolumny w środowisku tabular?', ['&', ';', '|', ','], r`Pionowa kreska stoi tylko w opisie kolumn, np. {c|c}. Wiersz kończy \\.`),
  Q('lat-21', 'Który pakiet pozwala wstawiać obrazy?', ['graphicx', 'geometry', 'listings', 'inputenc'], 'geometry ustawia marginesy, a listings pokazuje kod.'),
  Q('lat-22', 'Co utworzy spis rysunków?', [r`\listoffigures`, r`\tableofcontents`, r`\listoftables`, r`\figures`], 'Do spisu trafiają podpisy z \\caption.'),
  Q('lat-23', 'Która kolejność rośnie?', [r`\tiny, \small, \large, \Large, \LARGE, \huge`, r`\small, \tiny, \large, \huge, \Large, \LARGE`, r`\tiny, \small, \LARGE, \Large, \large, \huge`, r`\huge, \LARGE, \Large, \large, \small, \tiny`], 'Im więcej wielkich liter w słowie large, tym większy tekst.'),
  Q('lat-24', r`Co zrobi \item<2-> w Beamerze?`, ['Pokaże punkt od drugiego kroku slajdu', 'Wstawi dwa punkty', 'Pokaże punkt tylko na drugim slajdzie prezentacji', 'Zmniejszy tekst dwa razy'], r`Zapis bez kreski, \item<2>, pokazałby punkt tylko w kroku drugim.`),
  Q('lat-25', r`Które polecenie zmienia motyw prezentacji Beamer?`, [r`\usetheme{Warsaw}`, r`\documentclass{Warsaw}`, r`\frametitle{Warsaw}`, r`\pause`], r`Same kolory zmienia \usecolortheme.`),
  Q('lat-26', 'Które środowiska dadzą numer równania?', ['equation', 'eqnarray', r`\[ ... \]`, 'tekst między znakami dolara'], 'Nawiasy kwadratowe z ukośnikiem dają wzór w osobnej linii, ale bez numeru.', 2),
  Q('lat-27', 'Co zrobi LaTeX, gdy wpiszesz pięć spacji między słowami?', ['Pokaże jedną spację', 'Pokaże pięć spacji', 'Zacznie nowy akapit', 'Zgłosi błąd'], r`Dodatkowy odstęp daje \hspace.`),
  Q('lat-28', 'Gdzie trzyma się dane książek i artykułów do bibliografii?', ['W pliku .bib', 'W pliku .png', 'W środowisku figure', 'W nagłówku strony'], r`W tekście odwołujesz się przez \cite{klucz}.`),
  Q('lat-29', r`Co robi \pause w ramce Beamera?`, ['Dzieli slajd na kroki, odsłaniane po kolei', 'Zatrzymuje kompilację', 'Wstawia pustą stronę', 'Dodaje dźwięk'], 'W pliku PDF każdy krok to osobna strona.'),
  Q('lat-30', r`Co znaczy h w \begin{figure}[h!]?`, ['Umieść rysunek w tym miejscu, jeśli się da', 'Ustaw wysokość', 'Ukryj rysunek', 'Dodaj nagłówek'], 'Bez tego LaTeX sam wybiera miejsce, np. na górze strony.'),
  Q('lat-31', 'Jak ustawić marginesy na 2 cm?', [r`\usepackage[margin=2cm]{geometry}`, r`\margin{2cm}`, r`\usepackage{margin}`, r`\vspace{2cm}`], r`Można też wczytać geometry i osobno napisać \geometry{margin=2cm}.`),
  Z('lat-40', 1, 'Ile kolumn i ile wierszy danych ma ta tabela? Podaj dwie liczby.', '3;2', r`3,\ 2`, '[3,2]', 'Kolumny policz z nawiasu przy tabular, a wiersze po końcówkach z dwoma ukośnikami.', ['Opis {l|c|r} to trzy kolumny: do lewej, na środek, do prawej.', 'Dwa wiersze: a, b, c oraz 1, 2, 3.'], r`Pionowe kreski w opisie rysują linie i nie są kolumnami. \hline rysuje linię poziomą i nie jest wierszem.`, { jezyk: 'tex', kod: r`\begin{tabular}{l|c|r}
a & b & c \\ \hline
1 & 2 & 3 \\
\end{tabular}` }),
  Z('lat-41', 2, 'Na ile stron PDF rozłoży się ten slajd Beamera?', '3', '3', '3', 'Każde polecenie pauzy dodaje jeden krok.', ['Krok 1: punkt A.', 'Krok 2, po pierwszej pauzie: A i B.', 'Krok 3, po drugiej pauzie: A, B i C.'], 'Liczba stron to liczba pauz plus jeden. Numer slajdu na wszystkich tych stronach jest ten sam.', { jezyk: 'tex', kod: r`\begin{frame}{Plan}
\begin{itemize}
  \item A \pause
  \item B \pause
  \item C
\end{itemize}
\end{frame}` }),
  Z('lat-42', 2, 'Jaki numer dostanie ostatnie równanie w tym artykule?', '2', '2', '2', 'Które zapisy dają numer?', ['Pierwsze equation dostaje numer 1.', 'Wzór w nawiasach kwadratowych nie ma numeru.', 'Drugie equation dostaje numer 2.'], 'Licznik zwiększa tylko środowisko z numerem. Dlatego w tekście używa się etykiet, a nie numerów wpisanych ręcznie.', { jezyk: 'tex', kod: r`\begin{equation} a = b \end{equation}
\[ c = d \]
\begin{equation} e = f \end{equation}` }) ]);

dodaj('ti-arkusze', [
  'Nowsze funkcje: SUMA.WARUNKÓW (SUMIFS), LICZ.WARUNKI (COUNTIFS), X.WYSZUKAJ (XLOOKUP), FILTRUJ (FILTER), LET.',
  'Scenariusze odpowiadają na pytanie „co, jeśli”: zapisują kilka zestawów danych wejściowych i porównują wyniki. Statystykę opisową daje dodatek Analysis ToolPak.',
  'VBA: edytor pod Alt+F11, zmienna przez Dim, stała przez Const. Komórka: Worksheets("Arkusz1").Range("A1"). Okienko: MsgBox. Zamiana liczby na tekst: CStr.',
  'Pętle VBA: For…Next, Do While…Loop, Do Until…Loop. Przerwanie: Exit For, Exit Do.',
  'Błędy w VBA: On Error GoTo 0 zatrzymuje program i pokazuje błąd, Resume Next idzie dalej, a szczegóły są w Err.Number i Err.Description.' ], [
  Q('ark-20', 'Która funkcja sumuje komórki spełniające kilka warunków naraz?', ['SUMA.WARUNKÓW', 'SUMA', 'JEŻELI', 'LICZ.WARUNKI'], 'LICZ.WARUNKI liczy, ile jest takich komórek, ale ich nie sumuje.'),
  Q('ark-21', 'Do czego służą scenariusze w arkuszu?', ['Do porównania wyników dla różnych danych wejściowych', 'Do nagrywania makr', 'Do rysowania wykresu', 'Do ochrony hasłem'], 'To analiza „co, jeśli”, np. wariant dobry, zły i średni.'),
  Q('ark-22', 'Jakim słowem deklaruje się w VBA zwykłą zmienną?', ['Dim', 'Const', 'Sub', 'Loop'], 'Const tworzy stałą, której nie można zmienić.'),
  Q('ark-23', 'Co robi w VBA instrukcja Exit For?', ['Od razu kończy pętlę For', 'Pomija jeden obrót', 'Kończy cały program', 'Zamyka Excela'], 'Dla pętli Do jest Exit Do.'),
  Q('ark-24', 'Co robi On Error GoTo 0?', ['Przywraca zwykłe zatrzymanie i komunikat o błędzie', 'Ignoruje błędy', 'Skacze do linii numer 0', 'Kasuje arkusz'], 'Ignorowanie błędów włącza On Error Resume Next.'),
  Q('ark-25', 'Który typ VBA przechowa dowolną wartość?', ['Variant', 'Integer', 'Boolean', 'Byte'], 'Jest wygodny, ale zajmuje więcej pamięci.'),
  Q('ark-26', 'Gdzie działa program napisany w VBA?', ['Wewnątrz programu z pakietu Office', 'Jako samodzielny plik exe', 'Tylko w przeglądarce', 'Tylko w Linuksie'], 'Kod jest zapisany razem z dokumentem, np. w pliku xlsm.'),
  Q('ark-27', 'Jak w VBA wpisać zmienną a do komórki A1?', ['Worksheets("Arkusz1").Range("A1") = a', 'a = Range("A1")', 'MsgBox("A1", a)', 'Dim A1 = a'], 'Drugi zapis działa odwrotnie: czyta komórkę do zmiennej.'),
  Q('ark-28', 'Kiedy Excel przelicza formułę =A1+B1?', ['Gdy zmieni się A1 lub B1', 'Tylko po zapisaniu pliku', 'Tylko po uruchomieniu makra', 'Nigdy sam'], 'Arkusz pamięta zależności między komórkami.'),
  Z('ark-40', 1, 'W A1:A4 są liczby 5, 8, 12, 3, a w B1:B4 litery x, y, x, y. Ile zwróci =SUMA.JEŻELI(B1:B4;"x";A1:A4)?', '17', '17', "sum(q for q,w in zip([5,8,12,3],'xyxy') if w=='x')", 'Znajdź wiersze z literą x.', ['x stoi w wierszu 1 i 3.', r`$5+12=17$.`], 'Pierwszy argument to miejsce sprawdzania warunku, drugi warunek, a trzeci to liczby do sumowania.'),
  Z('ark-41', 2, 'W A1 jest 4. W B1 wpisano =A1*2, a w C1 =JEŻELI(B1>7;B1-A1;B1+A1). Jaka liczba jest w C1?', '4', '4', '(lambda q:(q*2-q) if q*2>7 else q*2+q)(4)', 'Policz najpierw B1.', [r`B1: $4\cdot2=8$.`, r`8 jest większe od 7, więc działa pierwszy wariant: $8-4=4$.`], 'JEŻELI liczy tylko jedną z dwóch wartości: drugi argument dla prawdy, trzeci dla fałszu.'),
  Z('ark-42', 2, r`W kolumnie A jest A1=2, A2=3, A3=5, a w B1 stoi 10. W C1 wpisano =A1*B$1 i skopiowano w dół do C3. Ile wynosi suma C1:C3?`, '100', '100', '(2+3+5)*10', 'Wiersz 1 w B jest zablokowany.', [r`C1: $2\cdot10=20$.`, r`C2: $3\cdot10=30$, C3: $5\cdot10=50$.`, r`$20+30+50=100$.`], 'Bez blokady C2 brałoby pustą komórkę B2 i wyszłoby 0. Blokujesz to, co ma zostać w miejscu.'),
  Z('ark-43', 2, 'Jaką liczbę pokaże okienko?', '24', '24', '1*2*3*4', 'Prześledź wartości s po każdym obrocie.', ['Start: s = 1.', 'i = 2: s = 2. i = 3: s = 6. i = 4: s = 24.'], 'Program liczy silnię z 4. W VBA koniec pętli For wchodzi do zakresu, inaczej niż range w Pythonie.', { jezyk: 'vb', kod: `Sub licz()
  Dim s As Long, i As Integer
  s = 1
  For i = 1 To 4
    s = s * i
  Next i
  MsgBox s
End Sub` }),
  Z('ark-44', 2, 'Jaką liczbę pokaże okienko?', '16', '16', '(lambda f:f(f,1))(lambda f,q:q if q>10 else f(f,2*q))', 'Until znaczy „aż do”: pętla kończy się, gdy warunek jest prawdziwy.', ['x: 1, 2, 4, 8, 16.', '16 jest większe od 10, więc pętla się kończy.'], 'Warunek stoi przy Do, więc jest sprawdzany przed każdym obrotem. Do While z tym samym warunkiem nie wykonałoby się ani razu.', { jezyk: 'vb', kod: `Sub podwajaj()
  Dim x As Integer
  x = 1
  Do Until x > 10
    x = x * 2
  Loop
  MsgBox x
End Sub` }) ]);

dodaj('ti-sql', [
  'Klucz kandydujący: każda kolumna (lub zestaw), która mogłaby być kluczem głównym. Klucz złożony ma więcej niż jedną kolumnę.',
  'Poziomy izolacji od najsłabszego: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE.',
  'Zatwierdzanie dwufazowe (rozproszone bazy): najpierw wszyscy potwierdzają gotowość (prepare), potem wszyscy zatwierdzają (commit). ROLLBACK wycofuje transakcję.',
  'Indeks na B-drzewie pasuje do kolumn z wieloma różnymi wartościami. Bitmapowy do kolumn z kilkoma wartościami i tabel, które rzadko się zmieniają.',
  'SQL injection: ktoś wpisuje kawałek SQL w pole formularza. Obrona: zapytania z parametrami, a nie sklejanie tekstu.' ], [
  Q('sql-20', 'Który poziom izolacji jest najsilniejszy?', ['SERIALIZABLE', 'READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ'], 'Wynik jest taki, jakby transakcje szły jedna po drugiej. Płaci się za to szybkością.'),
  Q('sql-21', 'Na którym poziomie izolacji zobaczysz zmiany, których ktoś jeszcze nie zatwierdził?', ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'], 'To brudny odczyt. Tamta transakcja może się jeszcze wycofać.'),
  Q('sql-22', 'Jakie są dwie fazy zatwierdzania dwufazowego?', ['Przygotowanie i zatwierdzenie', 'Odczyt i zapis', 'Logowanie i wylogowanie', 'Kopia i usunięcie'], 'Jeśli choć jeden węzeł nie jest gotowy, wszystkie się wycofują.'),
  Q('sql-23', 'Co to jest klucz złożony?', ['Klucz z więcej niż jednej kolumny', 'Klucz z samych liter', 'Klucz z innej tabeli', 'Klucz zaszyfrowany'], 'Przykład: numer zamówienia razem z numerem produktu.'),
  Q('sql-24', 'Jaki jest związek między krajem a jego stolicą?', ['1-1', '1-wiele', 'wiele-wiele', 'Żaden'], 'Jeden kraj ma jedną stolicę, a miasto jest stolicą jednego kraju.'),
  Q('sql-25', 'Jaki jest związek między klientem a zamówieniem?', ['1-wiele', '1-1', 'wiele-wiele', 'Żaden'], 'Klient ma wiele zamówień, ale zamówienie należy do jednego klienta.'),
  Q('sql-26', 'Jak najlepiej bronić się przed SQL injection?', ['Używać zapytań z parametrami', 'Ukryć nazwę tabeli', 'Dodać indeks', 'Zwiększyć pamięć serwera'], 'Parametr jest traktowany jako dana, a nie jako część polecenia.'),
  Q('sql-27', 'Czym jest QBE w programie Access?', ['Budowaniem zapytania w siatce, bez pisania SQL', 'Kopią zapasową', 'Rodzajem indeksu', 'Językiem makr'], 'Query By Example. Access i tak tworzy z tego SQL.'),
  Q('sql-28', 'Co robi ROLLBACK?', ['Wycofuje zmiany z bieżącej transakcji', 'Zatwierdza zmiany', 'Usuwa tabelę', 'Tworzy indeks'], 'Zatwierdza COMMIT. Po nim ROLLBACK już nic nie cofnie.'),
  Q('sql-29', 'Które bazy są rozproszone?', ['CockroachDB', 'Google Spanner', 'TiDB', 'Microsoft Access'], 'Access to plik na jednym komputerze.', 3),
  Q('sql-30', 'Który JOIN zwróci tylko wiersze, które mają parę w obu tabelach?', ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], 'Pozostałe zostawiają też wiersze bez pary i wstawiają NULL.'),
  Q('sql-31', 'Które polecenia należą do DML?', ['INSERT', 'UPDATE', 'DELETE', 'CREATE TABLE'], 'CREATE, ALTER i DROP to DDL, bo zmieniają strukturę.', 3),
  Z('sql-40', 1, 'Tabela oceny ma 5 wierszy: (Ola, 4), (Jan, 3), (Ola, 5), (Ewa, 5), (Jan, 2). Ile wierszy zwróci zapytanie?', '3', '3', "len({'Ola','Jan','Ewa'})", 'GROUP BY daje jeden wiersz na każdą grupę.', ['Różne imiona: Ola, Jan, Ewa.', 'Trzy grupy, więc trzy wiersze.'], 'Bez GROUP BY funkcja AVG dałaby jeden wiersz dla całej tabeli.', { jezyk: 'sql', kod: `SELECT imie, AVG(ocena)
FROM oceny
GROUP BY imie;` }),
  Z('sql-41', 2, 'Ta sama tabela oceny: (Ola, 4), (Jan, 3), (Ola, 5), (Ewa, 5), (Jan, 2). Ile wierszy zwróci zapytanie?', '1', '1', "(lambda t:sum(1 for i in {q for q,_ in t} if len([o for q,o in t if q==i and o>=3])>1))([('Ola',4),('Jan',3),('Ola',5),('Ewa',5),('Jan',2)])", 'Najpierw WHERE, potem grupowanie, na końcu HAVING.', ['WHERE usuwa (Jan, 2). Zostają: Ola 4, Jan 3, Ola 5, Ewa 5.', 'Liczność grup: Ola 2, Jan 1, Ewa 1.', 'HAVING zostawia tylko Olę: 1 wiersz.'], 'WHERE działa na pojedynczych wierszach, a HAVING na gotowych grupach. Gdyby nie było WHERE, zostałby też Jan.', { jezyk: 'sql', kod: `SELECT imie, COUNT(*)
FROM oceny
WHERE ocena >= 3
GROUP BY imie
HAVING COUNT(*) > 1;` }),
  Z('sql-42', 2, 'Tabela klienci ma id 1, 2, 3, 4. W tabeli zamowienia kolumna klient_id ma wartości 1, 1, 3. Ile wierszy zwróci INNER JOIN, a ile LEFT JOIN (klienci po lewej)?', '3;5', r`3,\ 5`, "(lambda k,o:[sum(o.count(q) for q in k),sum(max(1,o.count(q)) for q in k)])([1,2,3,4],[1,1,3])", 'Dla każdego klienta policz, ile ma zamówień.', ['Klient 1 ma 2 zamówienia, klient 3 jedno. INNER JOIN: 3 wiersze.', r`LEFT JOIN dokłada klientów 2 i 4 z NULL: $3+2=5$.`], 'Klient z dwoma zamówieniami pojawia się dwa razy. Klient bez zamówień znika w INNER JOIN, a w LEFT JOIN zostaje.'),
  Z('sql-43', 3, 'Indeks bitmapowy: dla miasto=Opole bity 101101, dla plan=premium bity 011100. Ile wierszy spełnia oba warunki?', '2', '2', "bin(0b101101 & 0b011100).count('1')", 'Połącz bity działaniem AND.', ['101101 AND 011100 = 001100.', 'Dwie jedynki, czyli 2 wiersze (trzeci i czwarty).'], 'Każda pozycja to jeden wiersz tabeli. Baza łączy warunki szybkim działaniem na bitach, bez czytania samych wierszy.'),
  Z('sql-44', 2, 'Na koncie A jest 500 zł, a na B 200 zł. Transakcja przelewa 150 zł z A na B, ale przed COMMIT gaśnie serwer. Ile jest po ponownym uruchomieniu na A i B?', '500;200', r`500,\ 200`, '[500,200]', 'Niepodzielność: wszystko albo nic.', ['Transakcja nie została zatwierdzona.', 'Baza ją wycofuje: A ma 500 zł, B ma 200 zł.'], 'Bez transakcji pieniądze mogłyby zniknąć z A i nie trafić na B. Gdyby COMMIT się udał, trwałość gwarantowałaby 350 i 350.') ]);

dodaj('ti-obliczenia', [
  'WolframAlpha liczy na symbolach (analiza matematyczna), a MATLAB na liczbach i macierzach (algebra numeryczna).',
  r`Schemat Hornera: $a_nx^n+\dots+a_0=(\dots(a_nx+a_{n-1})x+\dots)x+a_0$. Wystarczy $n$ mnożeń i $n$ dodawań.`,
  r`Interpolacja Lagrange'a: przez $n+1$ punktów o różnych $x$ przechodzi dokładnie jeden wielomian stopnia co najwyżej $n$.`,
  'MATLAB: indeksy od 1, apostrof to transpozycja, inv odwraca macierz, meshgrid i surf rysują powierzchnię. Funkcję zapisuje się w pliku .m o tej samej nazwie.' ], [
  Q('obl-20', 'Od jakiego numeru zaczynają się indeksy w MATLAB-ie?', ['Od 1', 'Od 0', 'Od −1', 'Od dowolnego'], 'W C i w Pythonie indeksy zaczynają się od 0.'),
  Q('obl-21', 'Ile mnożeń potrzebuje schemat Hornera dla wielomianu stopnia 5?', ['5', '10', '15', '25'], 'Jedno mnożenie i jedno dodawanie na każdy stopień.'),
  Q('obl-22', 'Jakiego najwyżej stopnia jest wielomian Lagrange’a przez 4 punkty?', ['3', '4', '5', '2'], 'Stopień jest o jeden mniejszy niż liczba punktów.', 1, '[0] if 4-1==3 else [9]'),
  Q('obl-23', 'Czym różni się A*B od A.*B w MATLAB-ie?', ['A*B mnoży macierze, A.*B mnoży element przez element', 'Niczym', 'A.*B mnoży macierze', 'A*B działa tylko dla wektorów'], 'Kropka zawsze oznacza działanie na pojedynczych elementach.'),
  Q('obl-24', r`Co robi apostrof w zapisie linspace(0,5,100)'?`, ['Zamienia wiersz w kolumnę', 'Kończy napis', 'Liczy pochodną', 'Odwraca kolejność'], 'To transpozycja: z rozmiaru 1×100 robi się 100×1.'),
  Q('obl-25', 'Do czego służą meshgrid i surf?', ['Do narysowania powierzchni, czyli funkcji dwóch zmiennych', 'Do odwracania macierzy', 'Do czytania pliku', 'Do rozwiązywania równań'], 'meshgrid tworzy siatkę punktów, a surf ją rysuje.'),
  Q('obl-26', 'Jak uzupełniono brak wieku pasażera w przykładzie z Titanikiem?', ['Medianą wieku z tej samej klasy', 'Zerem', 'Największą wartością', 'Usunięto kolumnę'], 'Mediana jest odporna na pojedyncze skrajne wartości.'),
  Q('obl-27', 'Jak nazwać plik z funkcją pole w MATLAB-ie?', ['pole.m', 'dowolnie', 'pole.exe', 'main.m'], 'MATLAB szuka funkcji po nazwie pliku.'),
  Z('obl-40', 2, r`Oblicz schematem Hornera $W(2)$ dla $W(x)=2x^3-3x^2+4x-5$. Podaj kolejne wartości: po każdym dodaniu współczynnika.`, '2;1;6;7', r`2,\ 1,\ 6,\ 7`, '[2,2*2-3,1*2+4,6*2-5]', 'Zacznij od 2. Potem: razy 2 i dodaj następny współczynnik.', ['Start: 2.', r`$2\cdot2-3=1$.`, r`$1\cdot2+4=6$.`, r`$6\cdot2-5=7$, więc $W(2)=7$.`], r`Ostatnia liczba to wartość wielomianu. Trzy pierwsze to współczynniki ilorazu z dzielenia przez $x-2$.`),
  Z('obl-41', 3, r`Wielomian Lagrange'a przechodzi przez punkty $(0,1)$, $(1,3)$, $(2,9)$. Oblicz jego wartość dla $x=3$.`, '19', '19', 'interpolate([(0,1),(1,3),(2,9)],x).subs(x,3)', r`Policz trzy ułamki dla $x=3$ i pomnóż przez wartości $y$.`, [r`Dla $x_0=0$: $\frac{(3-1)(3-2)}{(0-1)(0-2)}=1$.`, r`Dla $x_1=1$: $\frac{(3-0)(3-2)}{(1-0)(1-2)}=-3$.`, r`Dla $x_2=2$: $\frac{(3-0)(3-1)}{(2-0)(2-1)}=3$.`, r`$1\cdot1+3\cdot(-3)+9\cdot3=19$.`], r`Każdy ułamek ma wartość 1 w swoim punkcie i 0 w pozostałych. Ten wielomian to $2x^2+1$, sprawdź: $2\cdot9+1=19$.`),
  Z('obl-42', 1, 'Jaki odstęp jest między sąsiednimi liczbami w linspace(0, 10, 5)?', '2,5', r`2{,}5\text{ }`, 'Rational(10,4)', 'Między 5 punktami są 4 odstępy.', [r`$5-1=4$ odstępy.`, r`$10:4=2{,}5$.`], 'Wektor to 0; 2,5; 5; 7,5; 10. Trzeci argument to liczba punktów, a nie krok. Krok podaje się w zapisie 0:2.5:10.'),
  Z('obl-43', 2, 'Ile wynosi s po wykonaniu tego kodu w MATLAB-ie?', '14', '14', 'sum(q**2 for q in [1,2,3])', 'Kropka przed ^ oznacza każdy element osobno.', ['v.^2 daje wektor 1, 4, 9.', r`$1+4+9=14$.`], 'Bez kropki, v^2, MATLAB próbowałby pomnożyć wektor 1×3 przez siebie jak macierz i zgłosiłby błąd.', { jezyk: 'm', kod: `v = [1 2 3];
s = sum(v.^2);` }),
  Z('obl-44', 2, r`Oblicz iloczyn macierzy A = [1 2; 3 4] i B = [2 0; 1 1]. Podaj cztery liczby wierszami.`, '4;2;10;4', r`4,\ 2,\ 10,\ 4`, 'list(Matrix([[1,2],[3,4]])*Matrix([[2,0],[1,1]]))', 'Wiersz razy kolumna.', [r`Pierwszy wiersz: $1\cdot2+2\cdot1=4$ i $1\cdot0+2\cdot1=2$.`, r`Drugi wiersz: $3\cdot2+4\cdot1=10$ i $3\cdot0+4\cdot1=4$.`], 'Działanie A.*B dałoby co innego: 2, 0, 3, 4. Kropka zmienia sens mnożenia.') ]);

dodaj('ti-systemy', [
  'Cache według wykładu: L1 (32–64 KB) trzyma aktualnie przetwarzane dane, L2 (256 KB do kilku MB) dane przewidywane, L3 (kilka do kilkuset MB) jest wspólna dla rdzeni.',
  'Segmentacja dzieli pamięć na kawałki różnej długości, a stronicowanie na kawałki równe.',
  'Program to plik na dysku (bierny), a proces to program w trakcie działania (czynny). Wątki jednego procesu współdzielą pamięć.',
  'Systemy plików: NTFS w Windows, EXT4 w Linuksie. Logowanie: hasło, karta albo biometria.' ], [
  Q('sys-20', 'Która pamięć cache jest wspólna dla rdzeni procesora?', ['L3', 'L1', 'L2', 'Żadna'], 'L1 jest najmniejsza, najszybsza i osobna dla każdego rdzenia.'),
  Q('sys-21', 'Czym stronicowanie różni się od segmentacji?', ['Strony mają równą długość, segmenty różną', 'Strony są tylko na dysku', 'Segmenty są zawsze mniejsze', 'Niczym'], 'Równe strony łatwo układać w pamięci bez dziur między nimi.'),
  Q('sys-22', 'Który system plików jest domyślny w Windows, a który w wielu Linuksach?', ['NTFS w Windows, EXT4 w Linuksie', 'EXT4 w Windows, NTFS w Linuksie', 'FAT32 w obu', 'NTFS w obu'], 'Windows sam z siebie nie czyta zwykłej partycji EXT4.'),
  Q('sys-23', 'Jak zapobiec zakleszczeniu dwóch procesów?', ['Zajmować zasoby zawsze w tej samej kolejności', 'Zajmować zasoby w dowolnej kolejności', 'Wyłączyć cache', 'Zwiększyć rozdzielczość'], 'Gdy oba zaczynają od zasobu 1, nie powstanie krąg wzajemnego czekania.'),
  Q('sys-24', 'Kto zarządza zawartością pamięci cache procesora?', ['Sprzęt, automatycznie', 'Użytkownik', 'Drukarka', 'Przeglądarka'], 'Program nie wydaje poleceń „zapisz do L1”.'),
  Q('sys-25', 'Uruchamiasz ten sam program trzy razy. Co powstaje?', ['Trzy procesy', 'Jeden proces', 'Trzy programy na dysku', 'Trzy systemy'], 'Każdy proces ma własną pamięć.'),
  Q('sys-26', 'Co wspólnego mają wątki jednego procesu?', ['Pamięć', 'Otwarte pliki', 'Stos', 'Nic'], 'Każdy wątek ma własny stos i własne miejsce w kodzie.', 2),
  Q('sys-27', 'Które zadania należą do systemu operacyjnego?', ['Zarządzanie procesami', 'Zarządzanie pamięcią', 'Obsługa plików i urządzeń', 'Pisanie programów za użytkownika'], 'System rozdziela zasoby między programy.', 3),
  Z('sys-40', 1, 'Właściciel ma prawa rwx, grupa r-x, inni tylko r. Jaką liczbę podasz w chmod?', '754', '754', '(4+2+1)*100+(4+1)*10+4', 'r to 4, w to 2, x to 1.', [r`Właściciel: $4+2+1=7$.`, r`Grupa: $4+1=5$. Inni: 4.`, 'Razem 754.'], 'Każda cyfra to suma praw jednej grupy osób, w kolejności: właściciel, grupa, inni.'),
  Z('sys-41', 2, 'Procesor znajduje dane w cache w 90% przypadków i czeka wtedy 2 ns. W pozostałych 10% dostęp trwa razem 80 ns. Ile nanosekund trwa średni dostęp?', '9,8', r`9{,}8\text{ ns}`, '0.9*2+0.1*80', 'Policz średnią ważoną.', [r`$0{,}9\cdot2=1{,}8$ ns.`, r`$0{,}1\cdot80=8$ ns.`, r`$1{,}8+8=9{,}8$ ns.`], 'Rzadkie pudła dają prawie cały czas. Dlatego większa skuteczność cache tak dużo zmienia.', { tol: 0.01 }),
  Z('sys-42', 2, 'Strona pamięci ma 4 KiB (4096 B). Ile stron potrzebuje program, który zajmuje 30 000 B?', '8', '8', 'ceiling(Rational(30000,4096))', 'Podziel i zaokrąglij w górę.', [r`$7\cdot4096=28672$, za mało.`, r`$8\cdot4096=32768$, wystarczy. Potrzeba 8 stron.`], 'W ostatniej stronie zostaje 2768 wolnych bajtów. To fragmentacja wewnętrzna, cecha stronicowania.'),
  Z('sys-43', 2, 'Strona ma 4096 B. Program chce odczytać adres 10 000. Podaj numer strony (od 0) i przesunięcie w stronie.', '2;1808', r`2,\ 1808`, '[10000//4096,10000%4096]', 'Dzielenie z resztą.', [r`$10000=2\cdot4096+1808$.`, 'Numer strony to 2, a przesunięcie 1808.'], 'System zamienia numer strony na miejsce w RAM z tablicy stron. Przesunięcie się nie zmienia.') ]);

dodaj('ti-skrypty', [
  'cmd: set x=5 (bez spacji wokół =), odczyt %x%, komentarz rem, działania set /a. @echo off wyłącza pokazywanie poleceń.',
  'cmd: wewnątrz pętli %x% ma wartość sprzed pętli. Potrzebne jest SETLOCAL ENABLEDELAYEDEXPANSION i zapis !x!.',
  'cmd: FOR /L (start,krok,koniec) liczy, FOR /D przechodzi po katalogach, FOR /R także po podkatalogach. W pliku .bat zmienna pętli ma dwa procenty, a w konsoli jeden.',
  'PowerShell: Get-ChildItem daje listę plików, foreach po niej przechodzi, param( ) czyta argumenty. Wynikiem poleceń są obiekty, a nie sam tekst.',
  'Bash: nohup program > log.txt 2>&1 & uruchamia w tle i zapisuje wszystko do pliku. 2>&1 kieruje błędy tam, gdzie zwykły wynik.',
  'Bash: ps pokazuje procesy, top ich obciążenie, grep szuka tekstu, find szuka plików, screen utrzymuje sesję po rozłączeniu.' ], [
  Q('skr-20', 'Co robi 2>&1 w poleceniu?', ['Kieruje błędy tam, gdzie zwykły wynik', 'Uruchamia program dwa razy', 'Mnoży przez 2', 'Kasuje plik z błędami'], '1 to zwykłe wyjście, a 2 to wyjście błędów.'),
  Q('skr-21', 'Po co jest nohup?', ['Program działa dalej po zamknięciu terminala', 'Program działa szybciej', 'Program działa jako administrator', 'Program nie wypisuje błędów'], 'Zwykle razem ze znakiem & na końcu.'),
  Q('skr-22', 'Co robi @echo off na początku pliku .bat?', ['Wyłącza pokazywanie wykonywanych poleceń', 'Wyłącza komputer', 'Wycisza dźwięk', 'Kończy skrypt'], 'Widać wtedy tylko wyniki, a nie same linie skryptu.'),
  Q('skr-23', 'Zmieniasz x wewnątrz pętli w cmd, a echo %x% pokazuje starą wartość. Co pomoże?', ['SETLOCAL ENABLEDELAYEDEXPANSION i !x!', 'Zapis $x', 'Dodanie rem', 'Zapis %%x%%'], '%x% jest podstawiane raz, przed startem całej pętli.'),
  Q('skr-24', 'Które polecenie PowerShella zwróci listę plików w folderze?', ['Get-ChildItem', 'Write-Host', 'Get-Square', 'Start-Process'], 'Start-Process uruchamia program.'),
  Q('skr-25', 'Która para to komentarz w cmd i w Bashu?', ['rem oraz #', '# oraz rem', '// oraz %', 'echo oraz !'], 'W PowerShellu i w Pythonie też jest #.'),
  Q('skr-26', 'Co zrobi ps aux | grep python?', ['Pokaże procesy, które mają w opisie python', 'Usunie Pythona', 'Uruchomi Pythona', 'Pokaże pliki .py'], 'grep zostawia tylko pasujące linie.'),
  Q('skr-27', 'Jaki błąd jest w Bashu w zapisie a = 5?', ['Wokół = nie może być spacji', 'Brakuje średnika', 'Trzeba napisać int a', 'Trzeba użyć %'], 'Bash uzna a za nazwę polecenia. Poprawnie: a=5.'),
  Q('skr-28', 'Które operatory porównują liczby w PowerShellu?', ['-gt', '-lt', '-eq', '=='], 'W PowerShellu nie ma ==. Pojedyncze = przypisuje wartość.', 3),
  P('skr-40', 1, 'sh', `#!/bin/bash
n=0
for i in {1..9..2}
do
    ((n++))
done
echo $n`, '5', 'Zapis to początek, koniec i krok.', ['Wartości i: 1, 3, 5, 7, 9.', 'Pięć obrotów, więc n = 5.'], 'W Bashu krok stoi na końcu, a w cmd FOR /L w środku. Łatwo to pomylić.'),
  P('skr-41', 2, 'sh', `#!/bin/bash
x=100
k=0
while [ $x -gt 10 ]
do
    x=$((x / 2))
    k=$((k + 1))
done
echo $((x + k))`, '10', 'Bash dzieli liczby całkowite i odrzuca resztę.', ['x: 100, 50, 25, 12, 6.', 'Cztery obroty, więc k = 4.', 'x + k = 6 + 4 = 10.'], 'Warunek -gt znaczy „większe niż”. 25 / 2 daje 12, bo Bash nie zna ułamków.'),
  Z('skr-42', 2, 'Ile razy wykona się polecenie echo w tym pliku .bat?', '6', '6', 'len(range(0,26,5))', 'Kolejność w nawiasie: start, krok, koniec.', ['Wartości: 0, 5, 10, 15, 20, 25.', 'To 6 obrotów.'], 'Koniec wchodzi do zakresu. W Pythonie range(0, 25, 5) dałby 5 obrotów, bo tam koniec nie wchodzi.', { jezyk: 'bat', kod: `@echo off
FOR /L %%i IN (0,5,25) DO echo %%i` }),
  Z('skr-43', 3, 'Jaką liczbę wypisze ostatnia linia tego pliku .bat?', '15', '15', '5+sum(range(1,5))', 'Ile razy skrypt wraca do etykiety?', ['x: start 5, i: start 0.', 'Obroty dla i = 1, 2, 3, 4 dodają do x: 1, 2, 3, 4.', r`$5+1+2+3+4=15$.`], 'cmd nie ma pętli while, więc robi się ją etykietą i goto. Tutaj %x% działa poprawnie, bo każda linia jest czytana od nowa.', { jezyk: 'bat', kod: `@echo off
set /a x=5
set /a i=0
:start
set /a i+=1
set /a x+=i
if %i% lss 4 goto start
echo %x%` }) ]);

dodaj('ti-python', [
  'Funkcję tworzy def, wynik oddaje return. Bez return funkcja zwraca None.',
  'Listę zmienisz (append, t[0] = 5), a krotki i napisu nie. len(t) to liczba elementów.' ], [
  Q('py-20', 'Co zwróci funkcja bez instrukcji return?', ['None', '0', 'Pusty napis', 'Błąd'], 'None oznacza brak wartości.'),
  Q('py-21', 'Jaki jest wynik 7 // 2 i 7 % 2?', ['3 i 1', '3,5 i 1', '3 i 0', '4 i 1'], '// to dzielenie całkowite, a % to reszta.', 1, '[0] if (7//2,7%2)==(3,1) else [9]'),
  Q('py-22', 'Jak dodać element na koniec listy t?', ['t.append(5)', 't.push(5)', 't + 5', 'append(t, 5)'], 'push występuje w innych językach, np. w JavaScripcie.'),
  Q('py-23', 'Jak włączyć środowisko .venv w Linuksie?', ['source .venv/bin/activate', 'python .venv', 'pip .venv', 'start .venv'], r`W Windows: .venv\Scripts\activate.`),
  Q('py-24', 'Co zwróci "abc"[0]?', ['a', 'b', 'abc', 'Błąd'], 'Napis ma indeksy tak jak lista, od zera.'),
  P('py-40', 1, 'py', `t = [3, 1, 4]
t.append(1)
t[0] = 10
print(sum(t))`, '16', 'Zapisz listę po każdej linii.', ['Po append: [3, 1, 4, 1].', 'Po zmianie: [10, 1, 4, 1].', 'Suma: 16.'], 'Lista jest zmienna, więc można podmienić element. Z krotką druga i trzecia linia dałyby błąd.'),
  P('py-41', 2, 'py', `def f(x, y=2):
    return x * y + 1

print(f(3) + f(2, 5))`, '18', 'Gdy nie podasz y, jest równe 2.', ['f(3) = 3 · 2 + 1 = 7.', 'f(2, 5) = 2 · 5 + 1 = 11.', '7 + 11 = 18.'], 'Wartość domyślna działa tylko wtedy, gdy argument zostanie pominięty.'),
  P('py-42', 2, 'py', `s = 0
for x in range(1, 8):
    if x % 3 == 0:
        continue
    if x == 7:
        break
    s += x
print(s)`, '12', 'continue pomija jeden obrót, a break kończy pętlę.', ['3 i 6 są pominięte.', 'Przy 7 pętla się kończy.', '1 + 2 + 4 + 5 = 12.'], 'range(1, 8) daje liczby od 1 do 7. Dodawanie stoi na końcu, więc przy continue i break się nie wykona.'),
  P('py-43', 3, 'py', `d = {}
for z in "banan":
    d[z] = d.get(z, 0) + 1
print(d["a"] * 10 + d["n"])`, '22', 'Program liczy, ile razy występuje każda litera.', ['b: 1, a: 2, n: 2.', '2 · 10 + 2 = 22.'], 'd.get(z, 0) zwraca 0, gdy litery jeszcze nie ma w słowniku. Bez tego pierwszy odczyt dałby błąd.') ]);

dodaj('ti-bezp', [
  'DES: klucz 56 bitów, blok 64 bity (1977). AES: klucz 128, 192 lub 256 bitów, blok 128 bitów. Szyfry symetryczne dzielą się na strumieniowe (bit po bicie) i blokowe.',
  'Podpis cyfrowy: nadawca liczy skrót i szyfruje go kluczem prywatnym. Odbiorca liczy skrót sam i porównuje z odszyfrowanym kluczem publicznym.',
  'Certyfikaty: walidacja domeny (DV), organizacji (OV) i rozszerzona (EV). Let’s Encrypt wydaje bezpłatne certyfikaty domeny.',
  'Phishing: wyłudzanie danych przez fałszywe wiadomości i strony. Obrona: aktualizacje, kopia zapasowa na osobnym nośniku, aplikacje tylko z oficjalnego sklepu.',
  'SEO: słowa kluczowe, tytuł, nagłówki, linki, teksty alternatywne obrazów. Prace naukowe znajdziesz w Google Scholar.' ], [
  Q('bez-20', 'Jaka jest kolejność tworzenia podpisu cyfrowego?', ['Skrót dokumentu, potem klucz prywatny nadawcy', 'Klucz publiczny odbiorcy, potem skrót', 'Skrót, potem klucz publiczny nadawcy', 'Tylko skrót'], 'Klucz prywatny ma tylko nadawca, więc nikt inny nie zrobi takiego podpisu.'),
  Q('bez-21', 'Co to jest phishing?', ['Wyłudzanie danych przez podszywanie się pod kogoś', 'Szyfrowanie dysku', 'Atak przez zgadywanie wszystkich kluczy', 'Awaria serwera'], 'Zgadywanie wszystkich kluczy to atak siłowy.'),
  Q('bez-22', 'Co potwierdza certyfikat typu DV?', ['Kontrolę nad domeną', 'Dane firmy sprawdzone w dokumentach', 'Szybkość strony', 'Wiek właściciela'], 'Dane firmy sprawdza się przy OV i dokładniej przy EV.'),
  Q('bez-23', 'Jakie długości klucza ma AES?', ['128 bitów', '192 bity', '256 bitów', '56 bitów'], '56 bitów ma DES.', 3),
  Q('bez-24', 'Czym szyfr strumieniowy różni się od blokowego?', ['Szyfruje bit po bicie, a blokowy całe bloki', 'Ma dwa klucze', 'Nie używa klucza', 'Działa tylko w telefonie'], 'AES i DES są blokowe.'),
  Q('bez-25', 'Co poprawia pozycję strony w wyszukiwarce (SEO)?', ['Dobry tytuł i nagłówki', 'Teksty alternatywne obrazów', 'HTTPS', 'Usunięcie wszystkich linków'], 'Linki wewnętrzne i zewnętrzne pomagają.', 3),
  Q('bez-26', 'SMS każe zainstalować aplikację do śledzenia paczki z podanego linku. Co robisz?', ['Nie klikam i sprawdzam paczkę w oficjalnej aplikacji', 'Instaluję i skanuję potem', 'Odpisuję, podając hasło', 'Wysyłam link znajomym'], 'Tak rozsyła się trojany. Aplikacje instaluj z oficjalnego sklepu.'),
  Q('bez-27', 'Gdzie najlepiej szukać artykułów naukowych?', ['Google Scholar', 'Komentarze pod filmem', 'Reklamy', 'Sklep z aplikacjami'], 'Z sieci uczelni i przez bibliotekę masz też dostęp do płatnych czasopism.'),
  Q('bez-28', 'Co robi VPN?', ['Szyfruje ruch do serwera VPN', 'Ukrywa Twój adres IP przed stroną', 'Usuwa wirusy', 'Przyspiesza procesor'], 'VPN nie chroni przed phishingiem ani przed złośliwym plikiem.', 2),
  Z('bez-40', 1, 'Ile razy więcej możliwych kluczy ma szyfr z kluczem 60 bitów niż szyfr z kluczem 56 bitów?', '16', '16', '2**(60-56)', 'Każdy bit podwaja liczbę kluczy.', [r`$2^{60}:2^{56}=2^4=16$.`], 'Dlatego 128 bitów to nie „trochę ponad dwa razy lepiej” niż 56, tylko niewyobrażalnie więcej możliwości.'),
  Z('bez-41', 2, 'Szyfr Cezara przesuwa każdą literę o 3 w alfabecie A–Z (26 liter). Na którym miejscu alfabetu (A to 1) jest zaszyfrowana litera Y?', '2', '2', '(25+3-1)%26+1', 'Po Z wracasz do A.', ['Y ma miejsce 25.', r`$25+3-26=2$, czyli litera B.`], 'To prosty szyfr symetryczny: do odszyfrowania używasz tego samego klucza, przesuwając w drugą stronę. Kluczy jest tylko 25, więc łamie się go od ręki.'),
  Z('bez-42', 3, r`Uproszczone RSA: klucz publiczny $n=33$, $e=3$. Zaszyfruj wiadomość $m=4$, czyli oblicz resztę z dzielenia $m^e$ przez $n$.`, '31', '31', 'pow(4,3,33)', 'Najpierw potęga, potem reszta.', [r`$4^3=64$.`, r`$64=1\cdot33+31$, więc szyfrogram to 31.`], r`$33=3\cdot11$. Przy tak małej liczbie rozkład na czynniki jest łatwy, a z niego wynika klucz prywatny. Prawdziwe $n$ ma tysiące bitów.`),
  Z('bez-43', 2, '10 osób chce wymieniać poufne wiadomości, każdy z każdym. Ile kluczy potrzeba przy szyfrze symetrycznym (osobny klucz na parę), a ile razem przy asymetrycznym (dwa klucze na osobę)?', '45;20', r`45,\ 20`, '[binomial(10,2),20]', 'Policz pary osób.', [r`Pary: $\frac{10\cdot9}2=45$ kluczy.`, r`Asymetrycznie: $10\cdot2=20$ kluczy.`], 'Przy 1000 osób byłoby to 499 500 kluczy przeciw 2000. Dlatego klucze symetryczne przekazuje się szyfrem asymetrycznym.') ]);

dodaj('ti-struktury', [
  r`Rosnąco według szybkości wzrostu: $1$, $\log n$, $n$, $n\log n$, $n^2$, $n^3$, $2^n$.`,
  r`Definicja: $f(n)$ jest w $O(g(n))$, gdy od pewnego $n_0$ zachodzi $f(n)\le c\cdot g(n)$ dla stałej $c$.`,
  'Drzewo: korzeń nie ma ojca, liść nie ma synów. Poziom węzła to liczba krawędzi do korzenia, a wysokość drzewa to największy poziom.',
  'Lista dwukierunkowa: każdy węzeł zna następny i poprzedni. Usunięcie ostatniego jest wtedy szybkie.',
  'Stos na tablicy: gdy brakuje miejsca, lepiej podwoić rozmiar niż dodawać stałą liczbę komórek.',
  'Algorytm musi mieć skończoną liczbę jasno określonych kroków i zawsze się zakończyć z poprawną odpowiedzią.' ], [
  Q('str-20', 'Która funkcja rośnie najszybciej?', [r`$2^n$`, r`$n^3$`, r`$n\log n$`, r`$1000n$`], 'Funkcja wykładnicza wygrywa z każdą potęgą, gdy n jest duże.'),
  Q('str-21', r`Do której klasy należy $2n+10$?`, [r`$O(n)$`, r`$O(1)$`, r`$O(\log n)$`, r`$O(\sqrt n)$`], r`Dla $c=3$ i $n\ge10$ zachodzi $2n+10\le3n$.`),
  Q('str-22', 'Po co jest lista dwukierunkowa?', ['Można iść także do poprzedniego elementu', 'Zajmuje mniej pamięci', 'Daje dostęp po indeksie w czasie stałym', 'Jest zawsze posortowana'], 'Kosztem jest drugi wskaźnik w każdym węźle.'),
  Q('str-23', 'Co się stanie przy pop na pustym stosie według wykładu?', ['Pojawi się wyjątek', 'Zwróci 0', 'Stos się powiększy', 'Nic'], 'Dlatego przed pop sprawdza się isEmpty.'),
  Q('str-24', 'Czym top różni się od pop?', ['top tylko odczytuje, pop też usuwa', 'top usuwa, pop odczytuje', 'top dodaje element', 'Niczym'], 'push dokłada element na wierzch.'),
  Q('str-25', 'Jak nazywa się węzeł drzewa bez synów?', ['Liść', 'Korzeń', 'Przodek', 'Kopiec'], 'Korzeń to węzeł bez ojca.'),
  Q('str-26', 'Stos na tablicy się przepełnił. Która strategia jest wydajniejsza przy wielu push?', ['Podwajanie rozmiaru', 'Dodawanie stałej liczby komórek', 'Obie tak samo', 'Kasowanie stosu'], r`Przy podwajaniu $n$ operacji push kosztuje razem $O(n)$, a przy stałym kroku $O(n^2)$.`),
  Q('str-27', 'Jakie własności ma poprawny algorytm?', ['Kończy się po skończonej liczbie kroków', 'Kroki są jasno określone', 'Daje poprawny wynik dla każdych poprawnych danych', 'Jest zapisany w C++'], 'Język nie ma znaczenia, wystarczy pseudokod.', 3),
  Q('str-28', 'Do czego używa się kopca?', ['Do kolejki priorytetowej', 'Do sortowania', 'Do szyfrowania', 'Do adresowania sieci'], 'Kolejka priorytetowa zawsze oddaje element o najmniejszym kluczu.', 2),
  Q('str-29', 'Dlaczego dodanie na koniec listy z wskaźnikiem tail jest szybkie, a usunięcie z końca nie?', ['Przy usuwaniu trzeba dojść do przedostatniego węzła', 'Bo tail zawsze jest pusty', 'Bo trzeba posortować listę', 'Bo usuwanie zmienia head'], r`Węzeł nie zna swojego poprzednika, więc przechodzi się całą listę: $O(n)$.`),
  Z('str-40', 2, 'Zbuduj kopiec min metodą bottom-up z tablicy 9, 4, 7, 1, 8, 2, 5 (od indeksu 1). Podaj wynik.', '1;4;2;9;8;7;5', r`1,\ 4,\ 2,\ 9,\ 8,\ 7,\ 5`, "(lambda h:(__import__('heapq').heapify(h),h)[1])([9,4,7,1,8,2,5])", 'Zacznij od ostatniego węzła z synami: indeks 3. Potem 2 i 1.', ['Indeks 3: 7 ma synów 2 i 5. Zamiana z 2: 9, 4, 2, 1, 8, 7, 5.', 'Indeks 2: 4 ma synów 1 i 8. Zamiana z 1: 9, 1, 2, 4, 8, 7, 5.', 'Indeks 1: 9 ma synów 1 i 2. Zamiana z 1: 1, 9, 2, 4, 8, 7, 5.', '9 schodzi dalej: synowie 4 i 8, zamiana z 4: 1, 4, 2, 9, 8, 7, 5.'], r`Zawsze zamieniasz z mniejszym synem. Idziesz od dołu, więc mniejsze kopce są już gotowe, gdy dochodzisz do ich ojca. Koszt: $O(n)$.`),
  Z('str-41', 2, 'Z kopca min 2, 4, 3, 9, 6, 8 (od indeksu 1) wykonano removeMin. Podaj tablicę po operacji.', '3;4;8;9;6', r`3,\ 4,\ 8,\ 9,\ 6`, "(lambda h:(__import__('heapq').heappop(h),h)[1])([2,4,3,9,6,8])", 'Na miejsce korzenia wstaw ostatni element.', ['Usuwasz 2, w korzeniu staje 8: 8, 4, 3, 9, 6.', 'Synowie to 4 i 3. Zamiana z mniejszym, czyli 3: 3, 4, 8, 9, 6.', 'Indeks 3 nie ma już synów. Koniec.'], 'Ostatni element przenosi się po to, żeby drzewo zostało pełne. Potem downheap naprawia porządek od góry.'),
  Z('str-42', 1, 'Do kopca min 3, 5, 4, 8 (od indeksu 1) wstawiono 2. Podaj tablicę po operacji.', '2;3;4;8;5', r`2,\ 3,\ 4,\ 8,\ 5`, "(lambda h:(__import__('heapq').heappush(h,2),h)[1])([3,5,4,8])", 'Nowy element trafia na indeks 5, a jego ojciec ma indeks 2.', ['Na końcu: 3, 5, 4, 8, 2.', 'Ojciec to 5, zamiana: 3, 2, 4, 8, 5.', 'Ojciec to 3, zamiana: 2, 3, 4, 8, 5.'], r`Upheap porównuje tylko z ojcem, a nie z bratem. Zamian jest najwyżej tyle, ile poziomów, czyli $O(\log n)$.`),
  Z('str-43', 1, 'Na pusty stos: push 4, push 7, pop, push 2, push 9, pop. Podaj elementy na stosie od dna do wierzchołka.', '4;2', r`4,\ 2`, '[4,2]', 'pop zdejmuje ostatnio dodany.', ['Po push 4 i push 7: 4, 7. Po pop: 4.', 'Po push 2 i push 9: 4, 2, 9. Po pop: 4, 2.'], 'Stos to LIFO: ostatni wchodzi, pierwszy wychodzi. W kolejce po tych samych krokach zostałoby 2 i 9.'),
  Z('str-44', 2, 'Kopiec ma 100 elementów. Jaka jest jego wysokość (korzeń na poziomie 0)?', '6', '6', 'floor(log(100,2))', r`Szukaj największego $h$, dla którego $2^h\le100$.`, [r`$2^6=64$ mieści się, a $2^7=128$ już nie.`, 'Wysokość to 6.'], r`Dlatego wstawienie do kopca ze 100 elementami to najwyżej 6 zamian. Przy milionie elementów wystarczy 19.`),
  Z('str-45', 2, r`Algorytm $O(n^2)$ działa 3 s dla $n=1000$. Ile sekund mniej więcej potrwa dla $n=4000$?`, '48', r`48\text{ s}`, '3*(4000/1000)**2', 'Dane urosły 4 razy. Co się dzieje z kwadratem?', [r`$4^2=16$ razy dłużej.`, r`$3\cdot16=48$ s.`], r`Przy $O(n)$ byłoby 12 s, a przy $O(n^3)$ 192 s. To przybliżenie, bo notacja $O$ pomija stałe i mniejsze składniki.`),
  Z('str-46', 3, r`Dla funkcji $2n+10$ i stałej $c=4$ znajdź najmniejsze naturalne $n_0$, od którego $2n+10\le4n$.`, '5', '5', 'min(q for q in range(1,99) if 2*q+10<=4*q)', r`Przenieś $2n$ na prawą stronę.`, [r`$10\le2n$.`, r`$n\ge5$, więc $n_0=5$.`], r`Większe $c$ daje mniejsze $n_0$. Wystarczy znaleźć jedną taką parę, żeby pokazać, że $2n+10$ jest w $O(n)$.`) ]);

dodaj('ti-podstawy', [], [
  Q('pod-20', 'Czym jest rekord?', ['Zbiorem powiązanych pól, np. dane jednej osoby', 'Pojedynczym bitem', 'Nazwą dysku', 'Rodzajem procesora'], 'Plik może się składać z wielu rekordów.'),
  Q('pod-21', 'Która para to zagrożenie pasywne i aktywne?', ['Pożar i atak DoS', 'Atak DoS i pożar', 'Włamanie i phishing', 'Powódź i awaria prądu'], 'Pasywne dzieją się bez złej woli, a aktywne są celowe.'),
  Z('pod-40', 1, 'Ile różnych liczb zapiszesz na dwóch cyfrach szesnastkowych?', '256', '256', '16**2', 'Każda cyfra ma 16 możliwości.', [r`$16\cdot16=256$.`], 'Dwie cyfry szesnastkowe to dokładnie jeden bajt, bo jedna cyfra odpowiada 4 bitom.') ]);

dodaj('ti-neuro', [], [
  Q('neu-20', 'Kiedy uczenie sieci zatrzymuje się wcześniej (early stopping)?', ['Gdy błąd na danych sprawdzających przestaje maleć', 'Gdy błąd na danych uczących rośnie do 100%', 'Po pierwszym przykładzie', 'Gdy skończy się pamięć'], 'Dalsze uczenie prowadziłoby do przeuczenia.'),
  Z('neu-40', 1, r`Neuron ma wagi $3$ i $-2$, próg (bias) $1$ i aktywację ReLU. Co zwróci dla wejść $2$ i $1$?`, '5', '5', 'max(0,3*2-2*1+1)', 'Najpierw suma ważona, potem ReLU.', [r`$3\cdot2-2\cdot1+1=5$.`, r`ReLU zostawia liczby dodatnie: 5.`], 'Gdyby suma była ujemna, ReLU dałoby 0.'),
  Z('neu-41', 2, 'Sieć gęsta ma 4 wejścia, warstwę ukrytą z 5 neuronami i 2 wyjścia. Ile ma parametrów razem z progami?', '37', '37', '(4+1)*5+(5+1)*2', 'Każdy neuron ma wagę do każdego wejścia i jeden próg.', [r`Warstwa ukryta: $(4+1)\cdot5=25$.`, r`Warstwa wyjściowa: $(5+1)\cdot2=12$.`, r`$25+12=37$.`], 'Wejścia nie mają parametrów, bo tylko przekazują liczby.'),
  Z('neu-42', 2, 'Jest 1200 przykładów, a paczka (batch) ma 50. Ile razy sieć poprawi wagi w ciągu 3 epok?', '72', '72', '1200/50*3', 'Jedna paczka to jedna poprawka.', [r`$1200:50=24$ paczki w epoce.`, r`$24\cdot3=72$.`], 'Epoka to przejście przez wszystkie dane raz.') ]);

dodaj('ti-protokoly', [], [
  Z('pro-40', 2, 'Do jakiego adresu sieci należy komputer 192.168.5.77 z prefiksem /27? Podaj ostatnią liczbę adresu sieci.', '64', '64', '77//32*32', r`Blok ma $2^{32-27}$ adresów.`, [r`$2^5=32$ adresy w bloku.`, 'Bloki zaczynają się od 0, 32, 64, 96.', '77 leży między 64 a 95, więc sieć to 192.168.5.64.'], 'Ostatni adres bloku, 192.168.5.95, jest rozgłoszeniowy. Dla urządzeń zostają od 65 do 94.'),
  Z('pro-41', 2, 'Pakiet wychodzi z TTL = 64 i dociera z TTL = 57. Przez ile routerów przeszedł?', '7', '7', '64-57', 'Każdy router zmniejsza TTL o 1.', [r`$64-57=7$.`], 'Gdy TTL spadnie do 0, router wyrzuca pakiet i wysyła komunikat ICMP. Na tym opiera się program traceroute.'),
  Z('pro-42', 2, 'Plik ma 4500 B. Ramka Ethernet przenosi do 1500 B, z czego 40 B to nagłówki IP i TCP. Ile ramek potrzeba?', '4', '4', 'ceiling(Rational(4500,1460))', 'Policz, ile bajtów pliku mieści jedna ramka.', [r`$1500-40=1460$ B danych pliku.`, r`$3\cdot1460=4380$, za mało. Potrzebna jest czwarta ramka.`], 'Bez nagłówków wyszłyby dokładnie 3 ramki. Nagłówki zawsze zabierają część miejsca.') ]);
})();
