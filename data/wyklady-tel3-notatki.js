// Notatki z telekomunikacji. Klocki opisuje blokNotatki w js/app.js. Opracowanie własne na podstawie notatek z wykładów.
(() => {
const r = String.raw, S = BAZA.rysTel;
BAZA.notatki = Object.assign(BAZA.notatki || {}, { tel: [
{ t: 'Jak wygląda kolokwium', zr: 'Na podstawie testu z 22 stycznia 2025',
  naj: ['10 pytań ABCD, w każdym jedna poprawna odpowiedź.', 'Czasu jest mało: około minuty na pytanie. Pytania idą na ekranie z zegarem.', 'To głównie definicje i liczby z wykładów, a nie długie obliczenia.'],
  s: [
    ['O co pytano w 2025 roku', 'Tematy, nie dosłowne pytania. Każdy z nich masz w tej aplikacji:', { l: ['co opisuje impedancja kabla', 'jak ekranowana jest skrętka S-FTP', 'z czego składa się nadajnik', 'co to jest modulacja', 'kolejność operacji w nadajniku', 'impedancja kabli symetrycznych', 'zakres długości fal w światłowodzie', 'czego dotyczy twierdzenie Shannona-Hartleya', 'co to jest sygnał modulujący', 'na czym polega TDM'] }],
    ['Odpowiedzi w jednym miejscu', { tab: [['Temat', 'Co zapamiętać'], ['Impedancja', 'zależność prądu i napięcia przy prądzie zmiennym'], ['S-FTP', 'folia i siatka (oplot)'], ['Nadajnik', 'koder źródłowy, koder kanałowy, modulator'], ['Modulacja', 'nośna zmienia się w rytm sygnału z informacją'], ['Kolejność', 'kodowanie źródłowe, szyfrowanie, kodowanie kanałowe, modulacja'], ['Kabel symetryczny', r`$100\pm15\ \Omega$`], ['Światłowód', '850–1700 nm'], ['Shannon-Hartley', 'teoretyczna pojemność kanału'], ['Sygnał modulujący', 'niesie informację'], ['TDM', 'jeden kanał, wiele sygnałów po kolei w czasie']] }],
    ['Jak się uczyć', { k: ['Przeczytaj rozdział notatek.', 'Zrób fiszki z tego działu.', 'Odpowiedz na pytania w dziale.', 'Zrób próbny egzamin i wróć do działów, w których były błędy.'] }],
    ['Pułapki w odpowiedziach', { l: ['Te same słowa w odwrotnej kolejności: „nośna zależy od informacji” to prawda, „informacja zależy od nośnej” to fałsz.', 'Pomylone pary: FDM z TDM, FTP z STP, kodowanie źródłowe z kanałowym.', 'Bity i bajty, MHz i GHz, nm i µm.'] }, { u: 'Test z 2025 roku to jedyny, jaki mam. W tym roku liczba pytań i zasady mogą być inne, więc potwierdź je u prowadzącego.' }] ] },

{ t: 'Czym jest telekomunikacja', zr: 'Wykład 1', d: 'tel-podstawy',
  naj: ['„Tele” znaczy „daleko”.', 'Telekomunikacja to nadawanie, przesyłanie i odbiór informacji przewodem, radiem lub światłem.', 'W Polsce pasmem i numeracją zarządza UKE.'],
  s: [
    ['Krótka historia', { tab: [['Kiedy', 'Co'], ['starożytność', 'dźwięk i obraz: bębny, ogień, dym'], ['XVIII/XIX w.', 'telegraf optyczny (semafory)'], ['XIX w.', 'telegraf elektryczny, alfabet Morse’a'], ['1876', 'telefon: Alexander Graham Bell'], ['przełom XIX i XX w.', 'radio'], ['XX w.', 'telewizja, satelity, internet, sieci komórkowe']] }],
    ['Po co przepisy i normy', { l: ['Kompatybilność: telefon jednej firmy dodzwoni się do telefonu innej.', 'Ograniczone pasmo: dwa nadajniki na tej samej częstotliwości zagłuszą się.', 'Numeracja: każdy numer musi być jeden na świecie.'] }],
    ['Kto wydaje normy', { tab: [['Zasięg', 'Organizacje'], ['świat', 'ITU-T (sieci), ITU-R (radio), ISO/IEC'], ['Europa', 'ETSI, CEPT, CEN/CENELEC'], ['USA', 'IEEE, EIA, TIA, FCC']] }] ] },

{ t: 'Droga informacji: od źródła do odbiorcy', zr: 'Wykłady 2 i 4a', d: 'tel-podstawy',
  naj: ['Nadajnik: koder źródłowy, koder kanałowy, modulator.', 'Kolejność: kompresja, szyfrowanie, kodowanie kanałowe, modulacja. Odbiornik cofa to od końca.', 'Kodowanie źródłowe zmniejsza liczbę bitów, a kanałowe zwiększa.'],
  s: [
    ['Cały łańcuch', { svg: S.LANCUCH }, { tab: [['Blok', 'Co robi'], ['Koder źródłowy', 'usuwa zbędne bity (kompresja)'], ['Szyfrator', 'ukrywa treść i potwierdza nadawcę'], ['Koder kanałowy', 'dodaje bity do wykrywania i poprawiania błędów'], ['Modulator', 'zamienia bity na falę pasującą do kanału'], ['Kanał', 'przenosi sygnał, osłabia go i dodaje szum']] }],
    ['Dlaczego taka kolejność', { l: ['Najpierw kompresja, bo zaszyfrowane dane wyglądają losowo i nie da się ich skompresować.', 'Kodowanie kanałowe na końcu, bo odbiornik musi najpierw poprawić błędy. Jeden zły bit zepsułby odszyfrowanie.'] }],
    ['Ile informacji niesie źródło', r`Entropia to średnia liczba bitów informacji na symbol: $$H=\sum p_i\log_2\frac1{p_i}$$ Jest największa, gdy wszystkie symbole są tak samo prawdopodobne. Wtedy $H=\log_2N$.`, 'Redundancja to nadmiar: bity, które nie niosą nic nowego. Kompresja bezstratna usuwa tylko nadmiar. Stratna usuwa też to, czego człowiek nie zauważy.', { p: r`Symbole z prawdopodobieństwami $\frac12,\frac14,\frac14$: $H=\frac12\cdot1+\frac14\cdot2+\frac14\cdot2=1{,}5$ bitu.` }],
    ['Ile zmieści kanał', r`Kanał bez szumu (Nyquist): $C=2B\log_2M$. Kanał z szumem (Shannon-Hartley): $$C=B\log_2\left(1+\frac SN\right)$$`, { p: r`$B=1$ MHz, $\frac SN=30$ dB, czyli $1000$ razy. $C=10^6\cdot\log_21001\approx10$ Mb/s.` }, { u: r`W notatkach z wykładu jest napisane, że $\frac SN$ podaje się w dB. Tak się je zwykle podaje, ale do wzoru trzeba wstawić zwykły stosunek mocy: $10^{dB/10}$.` }] ] },

{ t: 'Sygnały, próbkowanie i PCM', zr: 'Wykład 3', d: 'tel-sygnal',
  naj: [r`Próbkuj co najmniej 2 razy częściej niż najwyższa częstotliwość: $f_p\ge2f_g$.`, 'Kolejność: filtr, próbkowanie, kwantowanie, kodowanie.', 'Kwantowanie zawsze coś traci. Poprawne próbkowanie nie traci nic.', 'Telefon: 8 kHz razy 8 bitów to 64 kb/s.'],
  s: [
    ['Rodzaje sygnałów', { tab: [['Podział', 'Znaczenie'], ['analogowy', 'dowolna wartość w dowolnej chwili'], ['cyfrowy', 'wybrane chwile i skończona liczba wartości'], ['deterministyczny', 'da się opisać wzorem, np. sinusoida'], ['stochastyczny', 'losowy, np. szum albo mowa'], ['okresowy', r`powtarza się: $g(t)=g(t+T_0)$`]] }],
    ['Widmo', r`Każdy sygnał jest sumą sinusoid. Widmo mówi, jakie to częstotliwości i jak silne. Liczy się je transformatą Fouriera: $$G(f)=\int_{-\infty}^{\infty}g(t)e^{-j2\pi ft}dt$$ Krótki impuls ma szerokie widmo, a długi ton wąskie.`],
    ['PCM krok po kroku', { k: ['Filtr obcina częstotliwości powyżej połowy częstotliwości próbkowania.', 'Próbkowanie: mierzysz wartość w równych odstępach.', 'Kwantowanie: zaokrąglasz do najbliższego poziomu.', 'Kodowanie: zapisujesz numer poziomu bitami.'] }],
    ['Aliasing', 'Gdy próbkujesz za rzadko, wysoki ton udaje niski. Po fakcie nie da się tego naprawić.', { p: r`Ton 9 kHz przy $f_p=12$ kHz odtworzy się jako $12-9=3$ kHz.` }],
    ['Kwantowanie w liczbach', { l: [r`Liczba poziomów: $2^n$.`, r`Krok: $q=\frac{\text{zakres}}{2^n}$.`, r`Największy błąd przy zaokrąglaniu: $\frac q2$, przy obcinaniu: $q$.`, r`Jakość: $6{,}02n+1{,}76$ dB, czyli ok. 6 dB na każdy bit.`] }, r`Przepływność: $R=f_p\cdot n\cdot\text{liczba kanałów}$.`] ] },

{ t: 'Kodowanie kanałowe i szyfry', zr: 'Wykłady 2 i 4a', d: 'tel-kodowanie',
  naj: ['ARQ: wykryj i poproś o powtórkę. FEC: popraw sam.', r`Kod o odległości $d$ wykrywa $d-1$ błędów, a poprawia $\left\lfloor\frac{d-1}2\right\rfloor$.`, r`Kod $(n,k)$ ma $n-k$ bitów kontrolnych i sprawność $\frac kn$.`],
  s: [
    ['ARQ i FEC', { tab: [['', 'ARQ', 'FEC'], ['Co robi', 'prosi o powtórzenie', 'poprawia błąd u odbiorcy'], ['Kanał zwrotny', 'potrzebny', 'niepotrzebny'], ['Nadmiar', 'mały', 'większy'], ['Gdzie', 'internet (TCP), Wi-Fi', 'telewizja, satelity, sieci komórkowe']] }],
    ['Rodzaje kodów', { l: ['Blokowe: każdy blok koduje się osobno. Parzystości, powtórzeniowe, Hamminga, BCH.', 'Splotowe: wynik zależy też od poprzednich bitów. Na nich oparte są turbokody.', 'CRC: reszta z dzielenia dopisana do ramki. Wykrywa błędy, ale nie poprawia.'] }],
    ['Bit parzystości', { p: 'Dane 1100101 mają 4 jedynki. Dopisujesz 0, żeby liczba była parzysta. Gdy jeden bit się przekłamie, jedynek będzie nieparzyście.' }, { u: 'Dwa błędy naraz przejdą niezauważone, bo parzystość wróci.' }],
    ['CRC krok po kroku', { k: ['Dopisz do danych tyle zer, ile wynosi długość dzielnika minus 1.', 'Dziel, używając XOR: takie same bity dają 0, różne dają 1.', 'Resztę wpisz w miejsce dopisanych zer.', 'Odbiornik dzieli całość. Reszta 0 oznacza brak wykrytych błędów.'] }],
    ['Szyfrowanie', 'Daje prywatność (obcy nie przeczyta) i autentyczność (wiesz, kto wysłał). Zwykle nie zwiększa liczby bitów i nie poprawia błędów.', { tab: [['Rodzaj', 'Klucze', 'Przykłady'], ['symetryczne', 'jeden wspólny, tajny', 'AES, DES, IDEA'], ['asymetryczne', 'para: jawny i prywatny', 'RSA, DSA (podpis)']] }] ] },

{ t: 'Modulacje i zwielokrotnianie', zr: 'Wykłady 2 i 4b', d: 'tel-modulacje',
  naj: ['Modulacja: nośna zmienia się w rytm sygnału z informacją.', 'Sygnał modulujący niesie informację. Nośna ją tylko wiezie.', 'FDM: inna częstotliwość, cały czas. TDM: cała częstotliwość, inny czas.'],
  s: [
    ['Trzy sygnały', { tab: [['Nazwa', 'Co to'], ['modulujący', 'sygnał z informacją, np. głos'], ['nośna', 'regularna fala o wysokiej częstotliwości'], ['zmodulowany', 'nośna po zmianie, wysyłana w kanał']] }],
    ['Po co modulować', { l: ['Kanał przepuszcza tylko niektóre częstotliwości.', r`Antena ma długość rzędu $\frac\lambda4$. Dla głosu musiałaby mieć dziesiątki kilometrów.`, 'Wiele sygnałów zmieści się obok siebie.'] }],
    ['Co się zmienia', { tab: [['Parametr', 'Analogowo', 'Cyfrowo'], ['amplituda', 'AM', 'ASK'], ['częstotliwość', 'FM', 'FSK'], ['faza', 'PM', 'PSK'], ['amplituda i faza', '', 'QAM']] }],
    ['Bity na symbol', r`Modulacja o $M$ stanach przenosi $\log_2M$ bitów na symbol: BPSK 1, QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8. Więcej stanów to szybsze łącze, ale mniejsza odporność na szum.`, { p: r`16-QAM i 3 miliony symboli na sekundę: $3\cdot4=12$ Mb/s.` }],
    ['FDM i TDM', { svg: S.FDMTDM }, { tab: [['Skrót', 'Co dzieli', 'Przykład'], ['FDM, WDM, OFDM', 'częstotliwość', 'stacje radiowe, światłowód, LTE'], ['TDM', 'czas', 'E1, GSM'], ['CDM (DSSS, FHSS)', 'kod', 'UMTS, GPS'], ['SDM, MIMO', 'przestrzeń', 'Wi-Fi, 5G']] }],
    ['Demodulacja', 'Dobry demodulator analogowy daje największy stosunek sygnału do szumu. Dobry demodulator cyfrowy daje najmniejsze prawdopodobieństwo błędu.'] ] },

{ t: 'Decybele, szumy i zakłócenia', zr: 'Wykład 5', d: 'tel-tor',
  naj: ['Dla mocy: 3 dB to 2 razy, 10 dB to 10 razy.', '0 dBm to 1 mW, 30 dBm to 1 W.', r`Szum termiczny: $N=kTB$. Rośnie z temperaturą i pasmem.`, 'Dodawaj dB, ale nigdy nie dodawaj dBm do dBm.'],
  s: [
    ['Wzory', r`$$A_{[dB]}=10\log_{10}\frac{P_2}{P_1}=20\log_{10}\frac{U_2}{U_1}$$ $$P_{[dBm]}=10\log_{10}\frac{P}{1\text{ mW}}=P_{[dBW]}+30$$`],
    ['Tabelka do nauczenia', { tab: [['dB', 'Moc', 'Napięcie'], ['3', '2 razy', '1,41 raza'], ['6', '4 razy', '2 razy'], ['10', '10 razy', '3,16 raza'], ['20', '100 razy', '10 razy'], ['−3', 'połowa', '0,71']] }, { p: r`17 dBm $=20-3$ dBm, czyli $100:2=50$ mW.` }],
    ['Jednostki', { l: ['dB: stosunek dwóch wartości.', 'dBm, dBW: konkretna moc.', 'dB(µV): konkretne napięcie.', 'dBi, dBd: zysk anteny. dBi = dBd + 2,15.', 'dBc: poziom względem nośnej.'] }],
    ['Szum i zakłócenie', { tab: [['', 'Szum N', 'Zakłócenie I'], ['Skąd', 'ciepło, atmosfera, kosmos', 'inne urządzenie lub nadajnik'], ['Czy da się usunąć', 'nie, tylko ograniczyć', 'często tak: filtr, inny kanał']] }, r`Szum termiczny ma rozkład Gaussa i moc $N=kTB$. Jakość odbioru to $\frac C{N+I}$.`],
    ['Pasma i emisje', { l: ['Pasmo niezbędne: wystarcza do przesłania informacji.', 'Pasmo zajmowane: zawiera 99% mocy.', 'Emisja pozapasmowa: tuż obok kanału, skutek modulacji.', 'Promieniowanie uboczne: harmoniczne (2f, 3f), intermodulacja.'] }],
    ['Kompatybilność', 'Wewnętrzna: elementy jednego systemu sobie nie przeszkadzają, np. telefony tej samej sieci. Zewnętrzna: różne systemy działają obok siebie, np. Bluetooth i kuchenka mikrofalowa.'],
    ['Anteny', { tab: [['Zysk', 'Zakres'], ['mały', 'poniżej 10 dBi'], ['średni', '10–25 dBi'], ['duży', 'powyżej 25 dBi']] }, 'Według kierunku: dookólne (rozsiewcze), sektorowe i kierunkowe. Antena nie tworzy energii, tylko ją skupia.'] ] },

{ t: 'Kable miedziane i linia długa', zr: 'Wykład 6a', d: 'tel-media',
  naj: ['Impedancja: zależność prądu i napięcia przy prądzie zmiennym.', r`Skrętka komputerowa: $100\pm15\ \Omega$. Kabel współosiowy: 50 lub $75\ \Omega$.`, 'S-FTP ma folię i siatkę.', r`Fala nie odbija się, gdy obciążenie jest równe $Z_c$.`],
  s: [
    ['Skrętki', { tab: [['Nazwa', 'Ekran'], ['UTP', 'brak'], ['FTP', 'wspólna folia'], ['STP', 'wspólny oplot (siatka)'], ['S-FTP', 'folia i oplot'], ['S-STP', 'folia na każdej parze i wspólny oplot']] }, { l: ['Skręcenie zmniejsza zakłócenia: obie żyły łapią je tak samo, a odbiornik bierze różnicę.', 'Skrętka czteroparowa: do 100 m, w najnowszych kategoriach do 40 Gb/s (na krótszych odcinkach).', 'To linia symetryczna: obie żyły są równorzędne.'] }],
    ['Kabel współosiowy', 'Od środka: żyła, izolator, ekran, płaszcz. 50 omów: anteny, pomiary, dawny Ethernet. 75 omów: telewizja. To linia niesymetryczna.'],
    ['Transmisja po sieci energetycznej (PLC)', 'Dane biegną zwykłymi przewodami 230 V. Zaletą są gotowe kable, wadą duże zakłócenia.', { u: 'W notatkach przy PLC jest 60 Hz. W Polsce i Europie sieć ma 50 Hz, a 60 Hz jest np. w USA.' }],
    ['Kiedy kabel jest linią długą', r`Gdy jego długość jest porównywalna z długością fali $\lambda=\frac vf$, umownie od $\frac\lambda4$. Wtedy napięcie w różnych miejscach kabla jest w tej samej chwili inne.`, { svg: S.LINIA }, { tab: [['Parametr', 'Położenie', 'Straty?'], [r`$R_0$ [Ω/m]`, 'podłużny', 'tak'], [r`$L_0$ [H/m]`, 'podłużny', 'nie'], [r`$G_0$ [S/m]`, 'poprzeczny', 'tak'], [r`$C_0$ [F/m]`, 'poprzeczny', 'nie']] }],
    ['Impedancja falowa i odbicie', r`$$Z_c=\sqrt{\frac{R_0+j\omega L_0}{G_0+j\omega C_0}}$$ Bez strat zostaje $Z_c=\sqrt{\frac{L_0}{C_0}}$. Współczynnik odbicia na końcu: $$\Gamma=\frac{Z_2-Z_c}{Z_2+Z_c}$$`, { l: [r`$Z_2=Z_c$: brak odbicia (dopasowanie).`, r`Koniec otwarty: $\Gamma=1$. Zwarcie: $\Gamma=-1$.`, r`Parametry wtórne: tłumienie $\alpha$, przesunięcie fazy $\beta$ i $Z_c$. Razem $\gamma=\alpha+j\beta$.`] }] ] },

{ t: 'Światłowody', zr: 'Wykład 6b', d: 'tel-media',
  naj: ['Rdzeń ma większy współczynnik załamania niż płaszcz.', 'Zakres 850–1700 nm. Okna: 850, 1310, 1550 nm.', r`Jeden mod, gdy $V<2{,}405$.`, 'Tłumienie osłabia impuls, dyspersja go rozmywa.'],
  s: [
    ['Jak światło zostaje w środku', { svg: S.WLOKNO }, r`Promień padający na granicę pod kątem większym niż graniczny odbija się w całości: $\sin\theta_g=\frac{n_2}{n_1}$. Współczynnik załamania to $n=\frac cv$.`],
    ['Jakie światło włókno przyjmie', r`Apertura numeryczna to sinus największego kąta wprowadzenia światła: $$NA=\sin\theta_0=\sqrt{n_1^2-n_2^2}$$`],
    ['Jednomodowy i wielomodowy', { tab: [['', 'Jednomodowy', 'Wielomodowy'], ['Rdzeń', '8–10 µm', '50 lub 62,5 µm'], ['Drogi światła', 'jedna', 'wiele'], ['Dyspersja modowa', 'nie ma', 'jest'], ['Zasięg', 'dziesiątki kilometrów i więcej', 'setki metrów do kilku kilometrów'], ['Fala', '1310 i 1550 nm', '850 i 1310 nm']] }, r`O liczbie modów decyduje $V=\frac{2\pi a}\lambda NA$, gdzie $a$ to promień rdzenia.`, { u: 'W notatkach jest, że jednomodowym płynie „jedna informacja naraz”. To nieprawda: płynie jeden mod, czyli jedna droga światła. Dzięki WDM takie włókno niesie naraz dziesiątki kanałów.' }],
    ['Co psuje sygnał', { l: ['Tłumienie: absorpcja, rozpraszanie, mikrozgięcia i makrozgięcia. Najmniejsze przy 1550 nm, ok. 0,2 dB/km.', 'Dyspersja modowa: różne drogi, różny czas. Tylko w wielomodowych.', 'Dyspersja chromatyczna (materiałowa i falowodowa): różne długości fali biegną z różną prędkością.', 'Dyspersja polaryzacyjna: dwie polaryzacje, dwa czasy.'] }],
    ['Zalety i wady', { tab: [['Zalety', 'Wady'], ['małe tłumienie, ogromne pasmo', 'droższe łączenie i sprzęt'], ['odporność na zakłócenia', 'wrażliwość na zgięcia'], ['trudny podsłuch, mała waga', 'nie zasili urządzenia']] }, { u: 'Notatki mówią, że światłowód jest tańszy od miedzi. Dotyczy to długich odcinków i samego włókna. Złącza i urządzenia bywają droższe.' }],
    ['Budowa kabla', 'Ścisła tuba: osłona przylega do włókna, dobra w budynkach. Luźna tuba: włókno ma luz, więc temperatura go nie naciąga. Dobra na zewnątrz. Popularne złącza: LC, SC, ST.'] ] },

{ t: 'Fale radiowe i budżet łącza', zr: 'Wykład 7', d: 'tel-media',
  naj: [r`$\lambda_{[m]}=\frac{300}{f_{[MHz]}}$ w powietrzu.`, 'W dielektryku fala jest krótsza, ale częstotliwość zostaje.', 'Budżet łącza: moc, plus zyski, minus straty.', 'Dwa razy dalej to 6 dB mniej.'],
  s: [
    ['Fala w różnych ośrodkach', r`Ośrodek opisują: przenikalność elektryczna $\varepsilon$, magnetyczna $\mu$ i przewodność $\sigma$. W dielektryku: $$\lambda=\frac{\lambda_0}{\sqrt{\varepsilon_r}}$$`, { u: r`W notatkach stała $\varepsilon_0$ ma zły wykładnik. Poprawnie: $\varepsilon_0\approx8{,}854\cdot10^{-12}$ F/m.` }],
    ['Co dzieje się po drodze', { tab: [['Zjawisko', 'Kiedy'], ['odbicie', 'duża gładka powierzchnia: ściana, ziemia, woda'], ['dyfrakcja (ugięcie)', 'krawędź przeszkody, np. dachu'], ['rozpraszanie', 'małe lub chropowate obiekty: liście, krople'], ['tłumienie deszczu', 'głównie powyżej 10 GHz']] }],
    ['Budżet łącza', r`$$EIRP=P_n-A_n+G_n$$ $$P_o=EIRP-L+G_o-A_o$$ Tłumienie wolnej przestrzeni: $$L=32{,}45+20\log_{10}f_{[MHz]}+20\log_{10}d_{[km]}$$`, { k: ['Moc nadajnika zapisz w dBm.', 'Odejmij kabel, dodaj zysk anteny. Masz EIRP.', 'Odejmij tłumienie trasy.', 'Dodaj zysk anteny odbiorczej, odejmij jej kabel.', 'Porównaj z czułością odbiornika. Różnica to zapas.'] }, { p: 'Nadajnik 30 dBm, kabel 1 dB, antena 15 dBi: EIRP = 30 − 1 + 15 = 44 dBm.' }],
    ['Dopasowanie anteny', 'Antena dobrze dopasowana odbija mało mocy, np. 4%. Reszta zostaje wypromieniowana.'] ] },

{ t: 'Sieci komputerowe: OSI i TCP/IP', zr: 'Wykład 8', d: 'tel-sieci',
  naj: ['OSI od dołu: fizyczna, łącza danych, sieci, transportowa, sesji, prezentacji, aplikacji.', 'Segment, pakiet, ramka, bity.', 'MAC 48 bitów, IPv4 32 bity, IPv6 128 bitów.', 'TCP: SYN, SYN-ACK, ACK.'],
  s: [
    ['Warstwy', { tab: [['OSI', 'TCP/IP', 'Dane', 'Przykłady'], ['7 aplikacji', 'aplikacji', 'dane', 'HTTP, FTP, DNS'], ['6 prezentacji', 'aplikacji', 'dane', 'JPEG, ASCII'], ['5 sesji', 'aplikacji', 'dane', 'NetBIOS, RPC'], ['4 transportowa', 'transportowa', 'segment', 'TCP, UDP'], ['3 sieci', 'internet', 'pakiet', 'IP, ICMP'], ['2 łącza danych', 'dostępu do sieci', 'ramka', 'Ethernet, Wi-Fi'], ['1 fizyczna', 'dostępu do sieci', 'bity', 'kable, fale']] }],
    ['Enkapsulacja', 'Przy wysyłaniu każda warstwa dokłada swój nagłówek. Odbiornik zdejmuje je od końca. Jak list w kopercie włożonej do paczki.'],
    ['Adresy', { tab: [['', 'MAC', 'IP'], ['Warstwa', '2', '3'], ['Kto nadaje', 'producent karty', 'sieć (np. DHCP)'], ['Działa w', 'sieci lokalnej', 'całym internecie'], ['Urządzenie', 'przełącznik', 'router']] }, r`IPv4: ok. 4,3 miliarda adresów. IPv6: ok. $3{,}4\cdot10^{38}$.`],
    ['Podsieci', { k: [r`Policz bity na urządzenia: $32-\text{prefiks}$.`, r`Adresów jest $2^{\text{bity}}$, a dla urządzeń o 2 mniej.`, 'Znajdź blok, w którym leży adres.', 'Pierwszy adres bloku to sieć, ostatni to rozgłoszeniowy.'] }, { p: r`192.168.1.40/28: blok ma 16 adresów, czyli 32–47. Sieć .32, rozgłoszeniowy .47, urządzenia .33–.46.` }],
    ['TCP i UDP', { tab: [['TCP', 'UDP'], ['zestawia połączenie', 'wysyła od razu'], ['potwierdza i powtarza', 'nie gwarantuje dostarczenia'], ['strony, poczta, pliki', 'rozmowy, gry, transmisje na żywo']] }],
    ['Protokoły aplikacji', { tab: [['Protokół', 'Do czego'], ['DNS', 'nazwa na adres IP'], ['DHCP, BOOTP', 'nadawanie adresów'], ['HTTP', 'strony'], ['FTP, TFTP', 'pliki'], ['SMTP', 'wysyłanie poczty'], ['POP, IMAP', 'odbiór poczty'], ['TELNET', 'zdalna konsola, bez szyfrowania']] }] ] },

{ t: 'Sieć telefoniczna, ISDN i xDSL', zr: 'Wykład 9a', d: 'tel-dostep',
  naj: ['BRA = 2B + D (D: 16 kb/s). PRA = 30B + D (D: 64 kb/s).', 'B to dane, D to sygnalizacja.', 'ADSL i VDSL są asymetryczne. IDSL, HDSL i SDSL symetryczne.', 'Splitter oddziela głos od danych.'],
  s: [
    ['PSTN', 'To zwykła sieć telefoniczna z komutacją łączy: na czas rozmowy dostajesz stałą drogę. Centrale porozumiewają się systemem sygnalizacji SS7, który biegnie osobno od rozmów.'],
    ['ISDN', { tab: [['Dostęp', 'Kanały', 'Razem'], ['podstawowy BRA', '2 × 64 + 16', '144 kb/s'], ['pierwotny PRA', '30 × 64 + 64', '1984 kb/s']] }, 'TE to terminal (np. telefon), NT zakończenie sieci, TR rezystor dopasowujący na końcu szyny. Na szynie może być do 8 terminali.'],
    ['Usługi dodatkowe', { tab: [['Skrót', 'Co robi'], ['CLIP / CLIR', 'pokazuje / ukrywa numer dzwoniącego'], ['COLP / COLR', 'to samo dla numeru, z którym Cię połączono'], ['CFU, CFB, CFNR', 'przekierowanie: zawsze, gdy zajęte, gdy brak odpowiedzi'], ['CW, HOLD', 'połączenie oczekujące, zawieszenie'], ['3PTY', 'rozmowa trzech osób'], ['CCBS', 'oddzwoni, gdy zajęty numer się zwolni'], ['MCID', 'zapis złośliwego połączenia'], ['MSN, CUG', 'kilka numerów na linii, zamknięta grupa'], ['AOC', 'informacja o opłacie']] }],
    ['xDSL', { tab: [['Nazwa', 'Szybkość', 'Uwagi'], ['IDSL', '144 kb/s', 'symetryczna'], ['HDSL', '2,048 Mb/s', 'symetryczna, 2–3 pary'], ['SDSL', 'do ok. 2 Mb/s', 'symetryczna, 1 para'], ['ADSL', '8 / 1 Mb/s', 'asymetryczna, do ok. 6 km'], ['ADSL2+', '24 Mb/s', 'do ok. 1,8 km'], ['VDSL', '52 Mb/s', 'krótkie odcinki'], ['VDSL2', 'ponad 100 Mb/s', 'kilkaset metrów']] }, 'Im dalej od centrali, tym wolniej. Po stronie operatora linie zbiera DSLAM.'],
    ['HFC', 'Światłowód do dzielnicy, dalej kabel współosiowy. Tak działa internet z telewizji kablowej.'] ] },

{ t: 'Sieci optyczne: FTTx, WDM, PON', zr: 'Wykład 9b', d: 'tel-dostep',
  naj: ['WDM: wiele długości fali w jednym włóknie.', 'DWDM ma gęstsze kanały niż CWDM.', 'PON nie ma zasilanych urządzeń po drodze.', 'FTTH: do domu, FTTB: do budynku, FTTC: do krawężnika.'],
  s: [
    ['Trzy poziomy sieci', { tab: [['Sieć', 'Kształt', 'Odległość', 'Technika'], ['szkieletowa', 'krata', 'ponad 100 km', 'DWDM, do 100 Gb/s'], ['metropolitalna', 'pierścień lub krata', 'do 100 km', 'CWDM, DWDM, do 10 Gb/s'], ['dostępowa', 'pierścień i gwiazda', 'do 20 km', 'FTTx, PON, HFC, xDSL']] }],
    ['Dokąd dochodzi światłowód', { tab: [['Skrót', 'Koniec światłowodu'], ['FTTEx', 'centrala lokalna'], ['FTTCab', 'szafka kablowa'], ['FTTC', 'krawężnik'], ['FTTB', 'budynek'], ['FTTH', 'mieszkanie']] }, 'Im dalej sięga światłowód, tym krótsza miedź i tym szybsze łącze.'],
    ['Rodzaje WDM', { tab: [['Nazwa', 'Odstęp kanałów'], ['CWDM', 'kilkanaście do kilkudziesięciu nm'], ['DWDM', '1–0,1 nm (ok. 130–13 GHz)'], ['OFDM', '0,1–0,01 nm'], ['UDWDM', 'poniżej 0,01 nm']] }, 'Multiplekser łączy kolory światła, demultiplekser je rozdziela. Wzmacniacz EDFA wzmacnia wszystkie naraz, bez zamiany na prąd.', { u: 'To podział z wykładu. W praktyce i w normach ITU spotkasz trochę inne granice, np. DWDM z siatką 100 lub 50 GHz.' }],
    ['PON i AON', { tab: [['', 'PON', 'AON'], ['Po drodze', 'rozdzielacz bez zasilania', 'przełączniki z zasilaniem'], ['Włókno', 'wspólne dla wielu osób', 'zwykle osobne od przełącznika'], ['Koszt utrzymania', 'mały', 'większy']] }, 'OLT stoi u operatora, ONU u abonenta. W TDM-PON abonenci dzielą się czasem, w WDM-PON długościami fali. Podział na 32 kosztuje ok. 15 dB.'],
    ['Bezpieczeństwo włókna', 'Atak bierny to podsłuch, np. przez zgięcie włókna, z którego wycieka trochę światła. Atak czynny to zakłócanie, np. wpuszczenie silnego światła w pasmo sygnału. Podsłuch zdradza wzrost tłumienia.'] ] },

{ t: 'Sieci komórkowe', zr: 'Wykład 10', d: 'tel-komorkowe',
  naj: ['Stacje: 2G BTS, 3G NB, 4G eNB, 5G gNB.', 'Sterowniki tylko w 2G (BSC) i 3G (RNC).', 'Większy klaster: mniej zakłóceń, ale mniejsza pojemność.', 'VoLTE: głos w pakietach IP, od 4G.'],
  s: [
    ['Generacje', { tab: [['Generacja', 'Start', 'Co wniosła'], ['1G', '1979', 'głos analogowy'], ['2G (GSM)', '1991', 'głos cyfrowy, SMS, roaming'], ['3G (UMTS)', '2001', 'szybsze dane, wideo'], ['4G (LTE)', '2009', 'wszystko w IP, VoLTE, do 1 Gb/s'], ['5G', '2018', 'do 10 Gb/s, plasterkowanie sieci'], ['6G', 'ok. 2028', 'plan: do 1 Tb/s']] }, 'Litery na ekranie: G 2.5, E 2.75, H 3.5, H+ 3.75, LTE 3.9, LTE+ 4G.'],
    ['Budowa', { l: ['UE: Twój telefon z kartą SIM lub eSIM.', 'RAN: sieć dostępu radiowego, czyli stacje bazowe.', 'CN: sieć szkieletowa, czyli sterowanie, bazy i wyjście do internetu.', 'CP przenosi sterowanie, UP dane użytkownika.'] }],
    ['Bazy danych', { tab: [['Baza', 'Co trzyma'], ['HLR', 'stałe dane abonentów (2G, 3G)'], ['VLR', 'abonenci będący teraz na danym obszarze'], ['HSS', 'dane abonentów w 4G'], ['UDR / UDM', 'dane abonentów w 5G'], ['EIR', 'numery urządzeń (IMEI), np. skradzionych']] }],
    ['Klastry', r`Klaster to grupa $K$ komórek, które dzielą między siebie wszystkie kanały. Na mapie klastry się powtarzają.`, { tab: [['', 'Mały klaster', 'Duży klaster'], ['Kanałów w komórce', 'dużo', 'mało'], ['Zakłócenia', 'większe', 'mniejsze']] }, r`$K=i^2+ij+j^2$, a odległość komórek z tą samą częstotliwością to $D=R\sqrt{3K}$.`, { p: '280 kanałów i klaster z 4 komórek: 70 kanałów na komórkę.' }],
    ['5G', { l: ['eMBB: szybki internet.', 'URLLC: małe opóźnienia i niezawodność, np. roboty.', 'mMTC: ogromna liczba czujników.', 'NSA: radio 5G na szkielecie 4G. SA: całe 5G.', 'Plasterek (slice): wirtualna sieć pod jedno zastosowanie.'] }] ] },

{ t: 'Satelity', zr: 'Wykład 11', d: 'tel-radio',
  naj: ['GSO: 35 786 km, nad równikiem, satelita wydaje się nieruchomy.', '„Bent pipe”: przenosi sygnał do pasma łącza w dół, wzmacnia i odsyła.', 'LEO: małe opóźnienie, ale trzeba 50–70 satelitów.'],
  s: [
    ['„Bent pipe”: to pojawia się w pytaniach', { svg: S.RURA }, { k: ['Odbiera sygnał z Ziemi na częstotliwości łącza w górę.', 'Przenosi go do pasma łącza w dół.', 'Wzmacnia.', 'Wysyła na Ziemię.'] }, 'Nie odczytuje bitów, więc wzmacnia też szum. Satelita regeneracyjny odczytuje bity i nadaje je na nowo.'],
    ['Orbity', { tab: [['Orbita', 'Wysokość', 'Okres', 'Cechy'], ['LEO', '500–2000 km', '90–120 min', 'małe opóźnienie, widoczny do ok. 20 min'], ['MEO', '8000–12 000 km', 'ok. 6 h', '10–20 satelitów'], ['GSO', '35 786 km', '24 h', 'nieruchomy, opóźnienie ok. 260 ms'], ['HEO', 'ok. 500 do 50 000 km', '8–24 h', 'eliptyczna, inklinacja 63,4°']] }],
    ['Dlaczego różne orbity', { l: ['GSO: jeden satelita pokrywa ogromny obszar, ale sygnał idzie długo i słabnie. Orbita jest tylko jedna.', 'LEO: blisko, więc szybko i z małą anteną, ale satelita szybko znika za horyzontem.', 'HEO: długo wisi nad obszarami blisko biegunów, gdzie GSO słabo widać.'] }],
    ['Pasy Van Allena', 'To dwa obszary naładowanych cząstek wokół Ziemi. Wewnętrzny: głównie protony. Zewnętrzny: głównie elektrony. Niszczą elektronikę, więc orbity dobiera się tak, żeby ich unikać.'],
    ['System satelitarny', { l: ['Segment kosmiczny: satelity.', 'Segment naziemny: stacje i sterowanie (TTC&C).', 'Terminale: stacjonarne, przenośne, ruchome.', 'Konstelacja biegunowa: Iridium. Walkera: GPS.', 'DVB-S wysyła paczki po 188 bajtów, ATM komórki po 53 bajty.'] }] ] },

{ t: 'Radio i telewizja', zr: 'Wykład 12', d: 'tel-radio',
  naj: ['Sieć rozsiewcza: jeden kierunek, dowolna liczba odbiorników.', 'FM: 88–108 MHz, dźwięk do 15 kHz. Pilot stereo: 19 kHz.', 'DAB+ i DVB-T: cyfrowe, wiele programów w multipleksie.'],
  s: [
    ['Zakresy fal', { tab: [['Nazwa', 'Cecha'], ['długie (LW)', 'bardzo duży zasięg'], ['średnie (MW)', 'odbiór lokalny, w nocy dalszy'], ['krótkie (SW)', 'nawet cały świat, ale zmienna jakość'], ['UKF (FM)', 'bardzo dobry dźwięk, zasięg ok. 100 km']] }, 'AM przenosi dźwięk ok. 300 Hz–3,5 kHz. Stary zakres UKF (OIRT) to 66–73 MHz, obecny (CCIR) 88–108 MHz.'],
    ['Stereo', r`Nadajnik wysyła sumę $M=L+P$ i różnicę $R=L-P$. Odbiornik mono używa tylko sumy. Stereofoniczny liczy: $$L=\frac{M+R}2,\qquad P=\frac{M-R}2$$`, 'Różnica jest przeniesiona na wyższe częstotliwości, a pilot 19 kHz pomaga ją odczytać. Cały złożony sygnał to MPX.', { p: r`$M=1{,}4$, $R=0{,}4$: $L=0{,}9$, $P=0{,}5$.` }],
    ['RDS', 'Dane razem z programem FM: nazwa stacji, tytuł utworu, komunikaty drogowe.'],
    ['Radio cyfrowe', { tab: [['', 'DAB', 'DAB+'], ['Kodowanie dźwięku', 'MPEG-2', 'MPEG-4'], ['Dobre stereo', 'ok. 128 kb/s', 'ok. 64 kb/s'], ['Stacji w multipleksie', 'mniej', 'mniej więcej dwa razy więcej']] }],
    ['Telewizja cyfrowa', 'DVB-T nadaje kilka programów w jednym kanale. Polska przeszła w całości na cyfrową w 2013 roku. Litera „i” (np. 1080i) oznacza przeplot: raz linie parzyste, raz nieparzyste. „p” oznacza całą klatkę naraz.'],
    ['Daty z wykładu', { tab: [['Rok', 'Wydarzenie'], ['1920', 'pierwsza stacja nadająca regularnie, Pittsburgh'], ['1923', 'radiostacja Babice'], ['1999', 'Solec Kujawski, fale długie'], ['2013', 'koniec telewizji analogowej w Polsce']] }] ] },

{ t: 'Sieci bezprzewodowe małego zasięgu i IoT', zr: 'Wykład 13', d: 'tel-radio',
  naj: ['Od najmniejszej: WBAN, WPAN, WLAN, WMAN, WWAN.', 'Bluetooth: 1 urządzenie główne i do 7 podrzędnych.', 'RFID: LF 125 kHz, HF 13,56 MHz, UHF 868 MHz.', 'LPWAN: daleko, wolno, na baterii.'],
  s: [
    ['Podział według zasięgu', { tab: [['Sieć', 'Zasięg', 'Przykład'], ['WBAN', 'ciało', 'czujnik tętna'], ['WPAN', 'kilka–kilkanaście metrów', 'Bluetooth, ZigBee'], ['WLAN', 'budynek', 'Wi-Fi (802.11)'], ['WMAN', 'miasto', 'WiMAX'], ['WWAN', 'kraj', 'sieci komórkowe'], ['LPWAN', 'kilometry, mało danych', 'LoRa, NB-IoT']] }],
    ['RFID', { tab: [['Pasmo', 'Zasięg', 'Użycie'], ['LF 125–134 kHz', 'do ok. 1 m', 'karty wejściowe, zwierzęta'], ['HF 13,56 MHz', 'do ok. 1 m', 'NFC, płatności, bilety'], ['UHF 868 MHz', 'do kilkudziesięciu metrów', 'magazyny']] }, 'Etykieta pasywna nie ma baterii: zasila ją fala czytnika. Aktywna ma baterię i większy zasięg.'],
    ['Bluetooth', 'Pikosieć ma 1 urządzenie główne i najwyżej 7 aktywnych podrzędnych. Kilka pikosieci ze wspólnym urządzeniem tworzy sieć rozproszoną. BLE (od wersji 4.0) zużywa bardzo mało energii.'],
    ['Sieci czujników (WSN)', { l: ['Zdarzeniowe: czujnik nadaje, gdy coś się stanie.', 'Okresowe: nadaje co ustalony czas.', 'Odpytywanie: odpowiada, gdy ktoś zapyta.', 'Mieszane: połączenie powyższych.'] }, 'Najważniejsza jest oszczędność energii, dlatego czujnik prawie cały czas śpi.'] ] },

{ t: 'Ściąga: wzory i liczby', zr: 'Wszystkie wykłady',
  naj: ['Przejrzyj ten rozdział wieczorem przed kolokwium.', 'Zakryj prawą kolumnę i odpowiadaj z pamięci.'],
  s: [
    ['Wzory', { tab: [['Co', 'Wzór'], ['Shannon', r`$C=B\log_2(1+\frac SN)$`], ['Nyquist', r`$C=2B\log_2M$`], ['entropia', r`$H=\sum p_i\log_2\frac1{p_i}$`], ['próbkowanie', r`$f_p\ge2f_g$`], ['PCM', r`$R=f_p\cdot n$`], ['bity na symbol', r`$\log_2M$`], ['kod', r`$d-1$ i $\left\lfloor\frac{d-1}2\right\rfloor$`], ['decybele', r`$10\log\frac{P_2}{P_1}$`], ['szum', r`$N=kTB$`], ['długość fali', r`$\lambda=\frac vf$`], ['odbicie', r`$\frac{Z_2-Z_c}{Z_2+Z_c}$`], ['apertura', r`$\sqrt{n_1^2-n_2^2}$`], ['urządzenia w sieci', r`$2^{32-n}-2$`]] }],
    ['Liczby', { tab: [['Co', 'Ile'], ['kanał telefoniczny', '64 kb/s'], ['E1', '2048 kb/s'], ['BRA, PRA', '144 i 1984 kb/s'], ['skrętka', r`$100\pm15\ \Omega$`], ['kabel współosiowy', r`50 i $75\ \Omega$`], ['światłowód', '850–1700 nm'], ['okna', '850, 1310, 1550 nm'], ['jeden mod', r`$V<2{,}405$`], ['MAC, IPv4, IPv6', '48, 32, 128 bitów'], ['GSO', '35 786 km'], ['FM', '88–108 MHz'], ['pilot stereo', '19 kHz'], ['NFC', '13,56 MHz'], ['pikosieć', '1 + 7']] }],
    ['Pary, które łatwo pomylić', { tab: [['To', 'a to'], ['źródłowe: mniej bitów', 'kanałowe: więcej bitów'], ['modulujący: informacja', 'nośna: fala'], ['FDM: częstotliwość', 'TDM: czas'], ['ARQ: powtórz', 'FEC: popraw'], ['FTP: folia', 'STP: oplot'], ['CLIP: pokaż', 'CLIR: ukryj'], ['MAC: warstwa 2', 'IP: warstwa 3'], ['SMTP: wyślij', 'POP, IMAP: odbierz'], ['OLT: operator', 'ONU: abonent'], ['PON: bez zasilania', 'AON: z zasilaniem']] }] ] }
] });
})();
