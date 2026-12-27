// Pytania własne. n = liczba poprawnych (stoją na początku listy, aplikacja je miesza).

(() => {
const r = String.raw;
const Q = (id, polecenie, opcje, wyjasnienie, n = 1, spr) => ({ id, typ: 'test', poziom: 1, polecenie, opcje, dobre: [...Array(n).keys()], wyjasnienie, ...(spr ? { spr: { py: spr } } : {}) });
const D = (id, zrodlo, teoria, pulapki, zadania, uwaga) => BAZA.dodajDzial({ id, przedmiot: 'tel', zrodlo, teoria, metody: [], pulapki, zadania, uwaga });

D('tel-podstawy', 'Wykłady 1, 2 i 4a', [
  r`Łańcuch: źródło → koder źródła → koder kanału → modulator → kanał → demodulator → dekoder kanału → dekoder źródła.`,
  r`Kodowanie źródłowe zmniejsza liczbę bitów (kompresja). Kodowanie kanałowe dodaje bity nadmiarowe, żeby wykryć lub poprawić błędy.`,
  r`Kanał idealny (Nyquist): $C=2B\log_2M$. Kanał z szumem (Shannon-Hartley): $$C=B\log_2\left(1+\frac SN\right)$$`,
  r`Entropia: $H=-\sum p_i\log_2p_i$. Największa, gdy wszystkie symbole są równie prawdopodobne.`,
  r`ARQ: wykryj błąd i poproś o powtórzenie. FEC: dodaj tyle nadmiaru, żeby odbiornik poprawił błąd sam.` ],
 [ r`W obu wzorach $S/N$ to liczba, a nie dB. 30 dB to 1000.`, 'Kod blokowy (n, k): n to długość całego słowa, k to bity informacyjne, a nadmiar to n − k.' ],
 [
  Q('tel-pod-01', 'Co jest zadaniem kodera źródła?', ['Zmniejszenie ilości przesyłanych bitów', 'Dodanie bitów do korekcji błędów', 'Przesunięcie widma na częstotliwość nośną', 'Wzmocnienie sygnału przed nadaniem'], 'Koder źródła usuwa nadmiar, czyli kompresuje. Bity do korekcji dodaje koder kanału, a widmo przesuwa modulator.'),
  Q('tel-pod-02', r`Kanał bez szumu ma pasmo 4 kHz, a sygnał 4 poziomy. Jaka jest maksymalna szybkość transmisji?`, ['16 kb/s', '8 kb/s', '32 kb/s', '4 kb/s'], r`$C=2B\log_2M=2\cdot4000\cdot2=16\,000$ b/s.`, 1, '[0] if 2*4000*log(4,2)==16000 else [9]'),
  Q('tel-pod-03', r`Kanał ma pasmo 1 MHz i $S/N=15$ (w mierze liniowej). Jaka jest jego pojemność według Shannona?`, ['4 Mb/s', '15 Mb/s', '2 Mb/s', '16 Mb/s'], r`$C=B\log_2(1+S/N)=10^6\cdot\log_216=4$ Mb/s.`, 1, '[0] if simplify(log(16,2))==4 else [9]'),
  Q('tel-pod-04', 'Kiedy entropia źródła jest największa?', ['Gdy wszystkie symbole są jednakowo prawdopodobne', 'Gdy jeden symbol ma prawdopodobieństwo 1', 'Gdy symbole są silnie skorelowane', 'Gdy alfabet ma tylko jeden symbol'], 'Równe prawdopodobieństwa to największa niepewność. Symbol pewny nie niesie żadnej informacji.'),
  Q('tel-pod-05', 'Czym różni się FEC od ARQ?', ['FEC pozwala poprawić błąd w odbiorniku, ARQ wymaga powtórzenia transmisji', 'FEC wymaga powtórzenia transmisji, ARQ poprawia błąd w odbiorniku', 'FEC służy do kompresji, ARQ do szyfrowania', 'Niczym, to dwie nazwy tej samej metody'], 'FEC to korekcja w przód. ARQ to automatyczne żądanie powtórzenia.'),
  Q('tel-pod-06', 'Kod blokowy (7, 4) zamienia 4 bity informacyjne na 7. Ile bitów jest nadmiarowych?', ['3', '4', '7', '11'], r`$n-k=7-4=3$.`, 1, '[0] if 7-4==3 else [9]'),
  Q('tel-pod-07', 'Jaki kod dobiera krótsze ciągi bitów dla zdarzeń częstszych?', ['Kod Huffmana', 'Kod Hamminga', 'Kod Manchester', 'Kod NRZ'], 'Kod Huffmana to optymalne kodowanie źródłowe. Hamming służy do korekcji, a Manchester i NRZ to kody liniowe.'),
  Q('tel-pod-08', 'Co wynalazł Alexander Graham Bell w 1876 roku?', ['Telefon', 'Telegraf', 'Radio', 'Światłowód'], 'Telefon powstał w 1876 roku. Alfabet Morse’a jest starszy (1838), a próby radiowe Marconiego są późniejsze.') ]);

D('tel-sygnal', 'Wykład 3', [
  r`Droga do postaci cyfrowej: ograniczenie pasma → próbkowanie → kwantowanie → kodowanie.`,
  r`Twierdzenie o próbkowaniu: $f_p\ge2f_g$, gdzie $f_g$ to najwyższa częstotliwość w sygnale.`,
  r`PCM w telefonii: pasmo 300–3400 Hz, $f_p=8$ kHz, 8 bitów na próbkę, razem 64 kb/s. Ogólnie $R=f_p\cdot n$.` ],
 [ 'Za wolne próbkowanie daje aliasing, czyli nakładanie się widm. Tego nie da się już naprawić.', 'Kwantowanie zawsze wprowadza błąd (szum kwantowania). Samo próbkowanie zgodne z twierdzeniem nie traci informacji.' ],
 [
  Q('tel-syg-01', 'Sygnał ma najwyższą składową 15 kHz. Jaka jest najmniejsza dopuszczalna częstotliwość próbkowania?', ['30 kHz', '15 kHz', '7,5 kHz', '60 kHz'], r`$f_p\ge2f_g=30$ kHz.`, 1, '[0] if 2*15==30 else [9]'),
  Q('tel-syg-02', 'Jaką przepływność ma kanał telefoniczny PCM?', ['64 kb/s', '8 kb/s', '16 kb/s', '128 kb/s'], '8000 próbek na sekundę po 8 bitów daje 64 000 b/s.', 1, '[0] if 8000*8==64000 else [9]'),
  Q('tel-syg-03', 'Na czym polega aliasing?', ['Składowe o wysokiej częstotliwości nakładają się na niskoczęstotliwościowe', 'Sygnał traci amplitudę wraz z odległością', 'Impulsy rozszerzają się w światłowodzie', 'Odbiornik gubi synchronizację bitową'], 'To skutek zbyt małej częstotliwości próbkowania.'),
  Q('tel-syg-04', 'Co robi kwantowanie?', ['Przybliża wartości próbek skończonym zbiorem poziomów', 'Pobiera wartości sygnału w równych odstępach czasu', 'Zamienia bity na impulsy elektryczne', 'Usuwa składowe powyżej częstotliwości granicznej'], 'Pobieranie w odstępach czasu to próbkowanie, a zamiana poziomów na bity to kodowanie.'),
  Q('tel-syg-05', 'Kwantyzator ma 256 poziomów. Ile bitów potrzeba na próbkę?', ['8', '256', '16', '7'], r`$\log_2256=8$.`, 1, '[0] if 2**8==256 else [9]'),
  Q('tel-syg-06', 'Sygnał próbkowano z częstotliwością 48 kHz, 16 bitów na próbkę, dwa kanały. Jaka jest przepływność?', ['1536 kb/s', '768 kb/s', '96 kb/s', '3072 kb/s'], r`$48\,000\cdot16\cdot2=1\,536\,000$ b/s, czyli ok. 1,5 Mb/s.`, 1, '[0] if 48000*16*2==1536000 else [9]'),
  Q('tel-syg-07', 'Impuls bardzo krótki w czasie ma widmo:', ['szerokie', 'wąskie', 'złożone z jednego prążka', 'równe zeru'], 'Wąski impuls w czasie to szerokie widmo i odwrotnie.'),
  Q('tel-syg-08', 'Jaka jest poprawna kolejność operacji w PCM?', ['próbkowanie, kwantowanie, kodowanie', 'kodowanie, próbkowanie, kwantowanie', 'kwantowanie, kodowanie, próbkowanie', 'kodowanie, kwantowanie, próbkowanie'], 'Najpierw pobierasz próbki, potem przypisujesz im poziomy, a na końcu zapisujesz poziomy w bitach.') ]);

D('tel-modulacje', 'Wykłady 2 i 4b', [
  r`Modulacja uzależnia parametr sygnału nośnego od sygnału informacyjnego. ASK zmienia amplitudę, FSK częstotliwość, PSK fazę, QAM amplitudę i fazę.`,
  r`Modulacja o $M$ stanach przenosi $\log_2M$ bitów na symbol: QPSK 2, 16-QAM 4, 64-QAM 6.`,
  r`Zwielokrotnianie: FDM (częstotliwość), TDM (czas), CDM (kod), SDM (przestrzeń). Wielodostęp: FDMA, TDMA, CDMA, SDMA.` ],
 [ 'Zwielokrotnianie łączy sygnały w jednym kanale. Wielodostęp to sposób, w jaki wielu użytkowników korzysta ze wspólnego kanału.', 'Więcej stanów to większa szybkość, ale też większe wymagania co do S/N.' ],
 [
  Q('tel-mod-01', 'Po co stosuje się modulację?', ['Żeby dopasować sygnał do przesłania przez kanał, na przykład przesunąć jego widmo', 'Żeby zaszyfrować wiadomość', 'Żeby zmniejszyć liczbę bitów', 'Żeby wykryć błędy w odbiorniku'], 'Modulacja zmienia sygnał w postać dogodną do transmisji. Dzięki przesunięciu widma antena może być mała.'),
  Q('tel-mod-02', 'Ile bitów niesie jeden symbol 64-QAM?', ['6', '64', '8', '4'], r`$\log_264=6$.`, 1, '[0] if 2**6==64 else [9]'),
  Q('tel-mod-03', 'W którym zwielokrotnieniu każdy sygnał zajmuje kanał tylko przez wyznaczony odcinek czasu?', ['TDM', 'FDM', 'CDM', 'SDM'], 'T oznacza czas. W FDM wszystkie sygnały są obecne cały czas, ale w różnych pasmach.'),
  Q('tel-mod-04', 'Który parametr fali nośnej zmienia modulacja FSK?', ['Częstotliwość', 'Amplitudę', 'Fazę', 'Polaryzację'], 'FSK to Frequency Shift Keying.'),
  Q('tel-mod-05', 'Po co w FDM stosuje się pasma ochronne?', ['Oddzielają sąsiednie kanały, ale zmniejszają wykorzystanie pasma', 'Zwiększają szybkość transmisji w każdym kanale', 'Przenoszą dane sterujące', 'Usuwają potrzebę filtrowania'], 'Pasma ochronne ograniczają przenikanie się kanałów. Ich wadą jest zmarnowane pasmo.'),
  Q('tel-mod-06', 'Jaka jest typowa trudność w systemach CDMA?', ['Trzeba stale sterować mocą nadajników', 'Każdy użytkownik potrzebuje osobnej częstotliwości', 'Użytkownicy nadają na zmianę', 'Potrzebna jest bezpośrednia widoczność anten'], 'Wszyscy nadają w tym samym paśmie, więc zbyt silny nadajnik zagłuszałby pozostałe.'),
  Q('tel-mod-07', 'Które modulacje są cyfrowe?', ['PSK', 'FSK', 'QAM', 'AM'], 'PSK, FSK i QAM kluczują parametry nośnej ciągiem bitów. AM to klasyczna modulacja analogowa.', 3),
  Q('tel-mod-08', r`Antena ma długość równą połowie długości fali. Jaką długość ma dla $f=100$ MHz? Przyjmij $c=3\cdot10^8$ m/s.`, ['1,5 m', '3 m', '15 cm', '30 m'], r`$\lambda=\frac{3\cdot10^8}{10^8}=3$ m, połowa to 1,5 m.`, 1, '[0] if Rational(3*10**8,10**8)/2==Rational(3,2) else [9]') ]);

D('tel-media', 'Wykłady 6a, 6b i 7', [
  r`Kabel współosiowy: 50 Ω (systemy pomiarowe i antenowe), 75 Ω (telewizja). Skrętka: 100 Ω w okablowaniu strukturalnym, 120 Ω w dostępowym.`,
  r`Światłowód: rdzeń ma większy współczynnik załamania niż płaszcz, więc światło ulega całkowitemu wewnętrznemu odbiciu. Okna: I 850 nm, II 1310 nm, III 1550 nm.`,
  r`Jednomodowy, gdy $V<2{,}405$, rdzeń 8–10 µm. Wielomodowy: rdzeń 50–62,5 µm.`,
  r`Budżet łącza: $P_o=EIRP-L_{prop}+G_o-A_o$, $EIRP=P_n+G_i-A_n$. Wolna przestrzeń: $$L_{bf}=32{,}45+20\log f_{[MHz]}+20\log d_{[km]}$$`,
  r`$G_{[dBi]}=G_{[dBd]}+2{,}15$ dB, więc EIRP jest o 2,15 dB większe niż ERP.` ],
 [ 'Dwa razy większa odległość to 6 dB więcej tłumienia, a nie 3 dB.', 'Przejście fali do innego ośrodka zmienia jej długość, ale nie częstotliwość.' ],
 [
  Q('tel-med-01', 'Jaką impedancję ma kabel współosiowy używany w telewizji?', ['75 Ω', '50 Ω', '100 Ω', '120 Ω'], '50 Ω stosuje się w systemach antenowych i pomiarowych, 100 Ω i 120 Ω to skrętki.'),
  Q('tel-med-02', 'Dlaczego światło nie ucieka z rdzenia światłowodu?', ['Rdzeń ma większy współczynnik załamania niż płaszcz i zachodzi całkowite wewnętrzne odbicie', 'Płaszcz ma większy współczynnik załamania niż rdzeń', 'Płaszcz jest pokryty metalem', 'Rdzeń jest pusty w środku'], 'Całkowite odbicie wymaga przejścia z ośrodka gęstszego optycznie do rzadszego.'),
  Q('tel-med-03', 'Która długość fali odpowiada III oknu transmisyjnemu?', ['1550 nm', '850 nm', '1310 nm', '650 nm'], 'I okno to 850 nm, II to 1310 nm, III to 1550 nm. W trzecim tłumienie jest najmniejsze.'),
  Q('tel-med-04', 'Jaką średnicę ma rdzeń światłowodu jednomodowego?', ['8–10 µm', '50–62,5 µm', '125 µm', '1 mm'], '50–62,5 µm to rdzeń wielomodowy, a 125 µm to średnica całego włókna z płaszczem.'),
  Q('tel-med-05', 'O ile wzrośnie tłumienie wolnej przestrzeni po dwukrotnym zwiększeniu odległości?', ['O 6 dB', 'O 3 dB', 'O 2 dB', 'O 10 dB'], r`$20\log_{10}2\approx6$ dB, czyli czterokrotnie w mierze liniowej.`, 1, '[0] if round(N(20*log(2,10)))==6 else [9]'),
  Q('tel-med-06', 'Nadajnik ma moc 10 dBW, kabel tłumi 3 dB, a antena ma zysk 15 dBi. Ile wynosi EIRP?', ['22 dBW', '28 dBW', '25 dBW', '2 dBW'], r`$EIRP=P_n+G_i-A_n=10+15-3=22$ dBW.`, 1, '[0] if 10+15-3==22 else [9]'),
  Q('tel-med-07', 'Co się dzieje z falą radiową po wejściu z powietrza do dielektryka?', ['Długość fali maleje, częstotliwość się nie zmienia', 'Częstotliwość maleje, długość fali się nie zmienia', 'Rosną długość i częstotliwość', 'Nic się nie zmienia'], 'Fala zwalnia, więc przy stałej częstotliwości jej długość się skraca. Dlatego antena pokryta dielektrykiem może być mniejsza.'),
  Q('tel-med-08', 'Skutkiem czego jest rozszerzanie się impulsów w światłowodzie?', ['Dyspersji', 'Tłumienia', 'Przesłuchów', 'Aliasingu'], 'Tłumienie zmniejsza moc. Dyspersja rozmywa impuls w czasie i ogranicza szybkość transmisji.') ]);

D('tel-sieci', 'Wykład 8', [
  r`OSI od dołu: fizyczna, łącza danych, sieci, transportowa, sesji, prezentacji, aplikacji. TCP/IP: dostępu do sieci, internet, transportowa, aplikacji.`,
  r`Jednostki danych: segment (transportowa), pakiet (sieci), ramka (łącza danych), bity (fizyczna).`,
  r`MAC: 48 bitów, przypisany do karty, warstwa 2. IPv4: 32 bity. IPv6: 128 bitów.`,
  r`TCP: niezawodny, z potwierdzeniami i retransmisją. UDP: bez gwarancji, mniejszy narzut. DNS zamienia nazwy na adresy IP, DHCP nadaje adresy.` ],
 [ 'IP jest bezpołączeniowy i niczego nie gwarantuje. Za niezawodność odpowiada TCP.', 'W podsieci /24 jest 256 adresów, ale dla urządzeń zostają 254.' ],
 [
  Q('tel-sie-01', 'Jak nazywa się jednostka danych warstwy sieci?', ['Pakiet', 'Ramka', 'Segment', 'Bit'], 'Segment to warstwa transportowa, ramka to warstwa łącza danych.'),
  Q('tel-sie-02', 'Ile bitów ma adres MAC, a ile adres IPv6?', ['48 i 128', '32 i 64', '48 i 64', '64 i 128'], 'MAC ma 48 bitów, IPv4 32 bity, IPv6 128 bitów.'),
  Q('tel-sie-03', 'Które cechy dotyczą TCP?', ['Potwierdza odbiór danych', 'Retransmituje niepotwierdzone dane', 'Nie gwarantuje dostarczenia', 'Ma mniejszy narzut niż UDP'], 'Brak gwarancji i mniejszy narzut to cechy UDP.', 2),
  Q('tel-sie-04', 'Który adres jest prywatny?', ['172.20.5.1', '172.32.5.1', '11.0.0.1', '192.169.1.1'], 'Zakresy prywatne: 10.0.0.0/8, 172.16.0.0–172.31.255.255 oraz 192.168.0.0/16.', 1, "[k for k,a_ in enumerate(['172.20.5.1','172.32.5.1','11.0.0.1','192.169.1.1']) if __import__('ipaddress').ip_address(a_).is_private]"),
  Q('tel-sie-05', 'Ile urządzeń można zaadresować w sieci IPv4 z prefiksem /26?', ['62', '64', '126', '30'], r`Zostaje 6 bitów na hosta: $2^6-2=62$. Odpada adres sieci i rozgłoszeniowy.`, 1, "[0] if len(list(__import__('ipaddress').ip_network('192.168.1.0/26').hosts()))==62 else [9]"),
  Q('tel-sie-06', 'Do czego służy DNS?', ['Tłumaczy nazwy na adresy IP', 'Nadaje urządzeniom adresy IP', 'Przesyła pocztę', 'Szyfruje połączenia'], 'Adresy nadaje DHCP, pocztę wysyła SMTP.'),
  Q('tel-sie-07', 'Która warstwa OSI odpowiada za adresowanie IP i wybór trasy?', ['Sieci', 'Transportowa', 'Łącza danych', 'Sesji'], 'To trzecia warstwa modelu OSI.'),
  Q('tel-sie-08', 'Które protokoły służą do pobierania poczty?', ['POP', 'IMAP', 'SMTP', 'TFTP'], 'SMTP wysyła pocztę, a TFTP przesyła pliki.', 2) ]);

D('tel-dostep', 'Wykłady 9a i 9b', [
  r`PSTN: publiczna komutowana sieć telefoniczna. ISDN: BRA to 2B + D (2 × 64 + 16 kb/s), PRA to 30B + D (kanał D 64 kb/s). B przenosi dane użytkownika, D sygnalizację.`,
  r`xDSL symetryczne: IDSL, HDSL, SDSL. Asymetryczne: ADSL, VDSL. Szybciej płyną dane do użytkownika.`,
  r`WDM: wiele długości fali w jednym włóknie. Według wykładu DWDM ma odstęp kanałów od 1 do 0,1 nm.`,
  r`PON: sieć optyczna bez aktywnych elementów po drodze, z rozdzielaczami. FTTH: do domu, FTTB: do budynku, FTTC: do krawężnika.` ],
 [ 'W ADSL nie myl kierunków: downstream to transmisja do użytkownika.', 'AON ma aktywne urządzenia rozdzielające, PON pasywne.' ],
 [
  Q('tel-dos-01', 'Z jakich kanałów składa się dostęp podstawowy ISDN (BRA)?', ['2B + D', '30B + D', '2D + B', '23B + 2D'], '2 kanały B po 64 kb/s i kanał D 16 kb/s. 30B + D to dostęp pierwotny (PRA).'),
  Q('tel-dos-02', 'Do czego służy kanał D w ISDN?', ['Do sygnalizacji', 'Wyłącznie do rozmów', 'Do zasilania telefonu', 'Do synchronizacji światłowodu'], 'Dane użytkownika przenoszą kanały B.'),
  Q('tel-dos-03', 'Co oznacza asymetria w ADSL?', ['Szybkość do użytkownika jest większa niż od użytkownika', 'Szybkość od użytkownika jest większa niż do użytkownika', 'Łącze używa dwóch różnych kabli', 'Połączenie działa tylko w jedną stronę'], 'Typowy użytkownik więcej pobiera, niż wysyła.'),
  Q('tel-dos-04', 'Na czym polega WDM?', ['Na przesyłaniu wielu sygnałów na różnych długościach fali w jednym włóknie', 'Na przesyłaniu sygnałów kolejno w szczelinach czasowych', 'Na użyciu osobnego włókna dla każdego kanału', 'Na rozpraszaniu widma kodem'], 'To zwielokrotnienie falowe, optyczny odpowiednik FDM.'),
  Q('tel-dos-05', 'Czym wyróżnia się sieć PON?', ['Między centralą a użytkownikiem są tylko pasywne elementy rozdzielające', 'Każdy rozdzielacz wzmacnia sygnał', 'Używa wyłącznie kabli miedzianych', 'Każdy użytkownik ma osobny przełącznik w ulicy'], 'Pasywne rozdzielacze nie wymagają zasilania. Sieć z aktywnymi urządzeniami to AON.'),
  Q('tel-dos-06', 'Który system ma najmniejsze odstępy między kanałami?', ['DWDM', 'CWDM', 'Szerokopasmowy WDM (dwa okna)', 'NWDM'], 'D oznacza „dense”, czyli gęsty. W wykładzie: DWDM od 1 do 0,1 nm.'),
  Q('tel-dos-07', 'Co oznacza FTTH?', ['Światłowód doprowadzony do domu', 'Światłowód doprowadzony do szafy ulicznej', 'Światłowód doprowadzony do centrali', 'Sieć hybrydowa z kablem koncentrycznym'], 'H to home. Szafa to FTTCab, centrala to FTTEx, a sieć hybrydowa to HFC.'),
  Q('tel-dos-08', 'Która technika xDSL jest symetryczna?', ['HDSL', 'ADSL', 'ADSL2+', 'Żadna'], 'HDSL ma jednakową szybkość w obu kierunkach (T1 lub E1). ADSL i ADSL2+ są asymetryczne.') ]);

D('tel-komorkowe', 'Wykład 10, według notatek rocznika 2024', [
  r`1G: analogowy głos. 2G (GSM): cyfrowy głos, SMS. 3G (UMTS): dane do Mb/s. 4G (LTE): do 1 Gb/s, VoLTE. 5G: do 10 Gb/s, plasterkowanie sieci. 6G: od ok. 2028.`,
  r`Stacje bazowe: 2G BTS, 3G NB, 4G eNB, 5G gNB. Sterowniki są tylko w 2G (BSC) i 3G (RNC).`,
  r`Te same częstotliwości wracają w kolejnych klastrach. Większy klaster to mniejsze zakłócenia wspólnokanałowe, ale mniejsza pojemność.` ],
 [ 'HLR i VLR to rejestry lokalizacyjne, a nie stacje bazowe.', 'NSA korzysta z istniejącej sieci szkieletowej, SA jest samodzielna.' ],
 [
  Q('tel-kom-01', 'Która generacja jako pierwsza przesyłała głos cyfrowo?', ['2G', '1G', '3G', '4G'], '1G była analogowa. 2G, czyli GSM, wprowadziła cyfrowy głos i SMS.'),
  Q('tel-kom-02', 'Jak nazywa się stacja bazowa w sieci 4G?', ['eNB', 'BTS', 'gNB', 'RNC'], 'BTS to 2G, gNB to 5G, a RNC to sterownik w 3G.'),
  Q('tel-kom-03', 'Co daje większy rozmiar klastra częstotliwościowego?', ['Mniejsze zakłócenia wspólnokanałowe, ale mniejszą pojemność', 'Większe zakłócenia i większą pojemność', 'Mniejsze zakłócenia i większą pojemność', 'Nie wpływa na sieć'], 'Te same częstotliwości są dalej od siebie, ale na stację bazową przypada węższe pasmo.'),
  Q('tel-kom-04', 'Na czym polega plasterkowanie sieci (network slicing) w 5G?', ['Na jednej infrastrukturze działa wiele logicznych sieci dla różnych zastosowań', 'Każdy operator buduje osobne maszty', 'Rozmowa dzieli się na fragmenty nadawane z różnych krajów', 'Telefon korzysta tylko z jednej anteny'], 'Dla użytkownika każda warstwa wygląda jak osobna sieć.'),
  Q('tel-kom-05', 'W których generacjach występują osobne sterowniki stacji bazowych?', ['2G', '3G', '4G', '5G'], 'BSC w GSM i RNC w UMTS. W 4G i 5G nie ma osobnego sterownika.', 2),
  Q('tel-kom-06', 'Do czego służą HLR i VLR?', ['Przechowują dane o lokalizacji abonentów', 'Wzmacniają sygnał na granicy komórki', 'Szyfrują SMS-y', 'Zasilają stacje bazowe'], 'To rejestry lokalizacyjne sieci.'),
  Q('tel-kom-07', 'Co oznacza architektura 5G NSA?', ['5G korzysta z istniejącej sieci szkieletowej', '5G działa całkowicie samodzielnie', 'Sieć działa bez stacji bazowych', 'Sieć obsługuje tylko SMS-y'], 'NSA to non-stand-alone, wersja niesamodzielna. Samodzielna to SA.'),
  Q('tel-kom-08', 'Dlaczego mówi się, że sieci komórkowe są „samozakłócające się”?', ['Te same częstotliwości są używane w wielu komórkach', 'Telefony wyłączają się nawzajem', 'Stacje bazowe nadają tylko w nocy', 'Każda komórka używa innego standardu'], 'Powtórne wykorzystanie częstotliwości daje zakłócenia wspólnokanałowe. Dlatego planuje się częstotliwości i steruje mocą.') ],
 'Slajdów z wykładu 10 nie ma w udostępnionym folderze. Ten dział opiera się na notatkach starszego rocznika. Sprawdź go ze slajdami z ePortalu.');

D('tel-radio', 'Wykłady 11a, 12 i 13', [
  r`Orbity: LEO 500–2000 km, MEO 8000–12000 km, GSO 35786 km (jedna taka orbita, nad równikiem, satelita wydaje się nieruchomy), HEO silnie eliptyczna.`,
  r`„Bent pipe”: satelita tylko odbiera, zmienia częstotliwość, wzmacnia i odsyła sygnał.`,
  r`Radio FM: 88–108 MHz. Stereo: M = L + P, R = L − P, pilot 19 kHz. DAB+ i DVB-T używają OFDM.`,
  r`Bezprzewodowe według zasięgu: WBAN (ciało), WPAN (Bluetooth, ZigBee), WLAN (Wi-Fi), WMAN (WiMAX), LPWAN (LoRa, NB-IoT). RFID: LF 125 kHz, HF 13,56 MHz, UHF 868 MHz.` ],
 [ 'GSO daje opóźnienie nie mniejsze niż ok. 260 ms. LEO jest pod tym względem dużo lepsza, ale wymaga wielu satelitów.', 'LPWAN to duży zasięg i mała szybkość, a nie odwrotnie.' ],
 [
  Q('tel-rad-01', 'Na jakiej wysokości leży orbita geostacjonarna?', ['Ok. 35 786 km', 'Ok. 2 000 km', 'Ok. 10 000 km', 'Ok. 384 000 km'], 'To orbita kołowa w płaszczyźnie równika. 384 000 km to odległość do Księżyca.'),
  Q('tel-rad-02', 'Jaka jest główna zaleta satelitów LEO względem GSO?', ['Mniejsze opóźnienie', 'Jeden satelita wystarcza do ciągłej łączności', 'Satelita jest nieruchomy względem Ziemi', 'Większy obszar widziany przez jednego satelitę'], 'Pozostałe odpowiedzi opisują GSO. LEO wymaga konstelacji wielu satelitów.'),
  Q('tel-rad-03', 'Co robi satelita typu „bent pipe”?', ['Odbiera sygnał i odsyła go na Ziemię na innej częstotliwości, bez przetwarzania danych', 'Dekoduje dane, poprawia błędy i dopiero odsyła', 'Przechowuje dane i wysyła je raz na dobę', 'Łączy się tylko z innymi satelitami'], 'To „zagięta rura”. Satelita, który przetwarza sygnał, nazywa się regeneracyjny.'),
  Q('tel-rad-04', 'Jaką częstotliwość ma sygnał pilota w radiu FM stereo?', ['19 kHz', '38 kHz', '57 kHz', '15 kHz'], 'Na 38 kHz jest wytłumiona podnośna sygnału różnicowego, a na 57 kHz działa RDS.'),
  Q('tel-rad-05', 'Jaką technikę transmisji łączą DAB+ i DVB-T?', ['OFDM', 'CDMA', 'AM', 'FHSS'], 'Dane rozkłada się na wiele podnośnych. To pomaga przy odbiciach sygnału.'),
  Q('tel-rad-06', 'Na jakiej częstotliwości pracują systemy RFID HF, w tym NFC?', ['13,56 MHz', '125 kHz', '868 MHz', '2,4 GHz'], '125 kHz to LF, a 868 MHz to UHF.'),
  Q('tel-rad-07', 'Do czego najlepiej pasuje sieć LPWAN, na przykład LoRa?', ['Do czujników, które rzadko wysyłają mało danych na duży dystans', 'Do przesyłania wideo w domu', 'Do rozmów telefonicznych HD', 'Do połączenia słuchawek z telefonem'], 'LPWAN daje duży zasięg i czułość kosztem szybkości. Słuchawki łączy Bluetooth, czyli WPAN.'),
  Q('tel-rad-08', 'Jaką metodę dostępu do medium stosuje Wi-Fi (IEEE 802.11)?', ['CSMA/CA', 'CSMA/CD', 'Token Ring', 'FDMA'], 'CA oznacza unikanie kolizji. CSMA/CD, czyli wykrywanie kolizji, pochodzi z dawnego Ethernetu.') ]);
})();
