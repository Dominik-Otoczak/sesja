// Zbiór zadań rachunkowych z telekomunikacji. Każde zadanie z działów trafia do dokładnie jednej grupy (pilnuje tego tools/test_app.cjs).
(() => {
const r = String.raw, G = (t, o, m, z) => ({ t, o, m, z: z.split(' ').map(k => 'tel-' + k) });
BAZA.zbior = Object.assign(BAZA.zbior || {}, { tel: [
  G('Entropia i redundancja', 'Ile informacji niesie źródło', [r`Informacja z symbolu: $\log_2\frac1p$ bitów.`, r`Entropia: $H=\sum p_i\log_2\frac1{p_i}$.`, r`Redundancja: $1-\frac H{\text{bity na symbol}}$.`], 'pod-35 pod-30 pod-31'),
  G('Pojemność kanału: Nyquist i Shannon', 'Jak szybko da się przesyłać', [r`Bez szumu: $C=2B\log_2M$.`, r`Z szumem: $C=B\log_2(1+\frac SN)$.`, r`Jeśli $\frac SN$ jest w dB, najpierw zamień: $10^{dB/10}$.`], 'pod-32 pod-36 pod-33 pod-34'),
  G('Próbkowanie i przepływność PCM', 'Częstotliwość próbkowania, aliasing, rozmiar pliku', [r`$f_p\ge2f_g$.`, r`Bity na próbkę: $n=\log_2(\text{liczba poziomów})$, w górę do całkowitej.`, r`$R=f_p\cdot n\cdot\text{kanały}$. Bajty to bity podzielone przez 8.`], 'syg-30 syg-34 syg-36 syg-31 syg-35'),
  G('Kwantowanie', 'Krok, błąd i jakość', [r`Krok: $q=\frac{\text{zakres}}{2^n}$, błąd najwyżej $\frac q2$.`, r`Jakość: $6{,}02n+1{,}76$ dB.`], 'syg-32 syg-33 syg-37'),
  G('Modulacje cyfrowe: symbole i bity', 'Bod, bit na sekundę, liczba stanów', [r`Bity na symbol: $\log_2M$.`, 'Szybkość bitowa = symbole na sekundę razy bity na symbol.', 'Dane użytkownika = wszystkie bity razy sprawność kodu.'], 'mod-30 mod-35 mod-31'),
  G('Zwielokrotnianie FDM i TDM', 'Pasmo i ramki', ['FDM: dodaj pasma kanałów i przerwy. Przerw jest o jedną mniej.', 'TDM: policz bity w ramce i pomnóż przez liczbę ramek na sekundę.', 'AM zajmuje dwa razy szersze pasmo niż dźwięk.'], 'mod-32 mod-36 mod-33 dos-31 dos-30'),
  G('Kody: nadmiar i odległość', 'Sprawność, wykrywanie i poprawianie', [r`Kod $(n,k)$: bitów kontrolnych $n-k$, sprawność $\frac kn$.`, r`Wykrywa $d-1$, poprawia $\left\lfloor\frac{d-1}2\right\rfloor$ błędów.`], 'kod-30 kod-36 kod-31 kod-32 kod-37'),
  G('Parzystość, CRC i powtarzanie', 'Wykrywanie błędów krok po kroku', ['Parzystość: policz jedynki.', 'CRC: dopisz zera i dziel, używając XOR.', 'Powtarzanie: błąd, gdy przekłamana jest większość.'], 'kod-33 kod-34 kod-35'),
  G('Decybele i moc', 'dB, dBm, dBW, napięcia', ['Moc: 10 log. Napięcie: 20 log.', r`$P_{[dBm]}=P_{[dBW]}+30$.`, 'Wzmocnienia dodaj, tłumienia odejmij.'], 'tor-30 tor-31 tor-32 tor-37 tor-33'),
  G('Szum i zakłócenia', 'Wzór kTB, C/N i C/(N+I)', [r`$N=kTB$.`, 'Stosunek w dB to różnica poziomów.', 'Szum i zakłócenie dodawaj w miliwatach, nie w dB.'], 'tor-34 tor-35 tor-36'),
  G('Długość fali i linia długa', 'Fala w powietrzu, kablu i dielektryku', [r`$\lambda=\frac vf$, w powietrzu $\frac{300}{f_{[MHz]}}$ m.`, r`W dielektryku podziel przez $\sqrt{\varepsilon_r}$.`, r`Linia długa: od ok. $\frac\lambda4$.`], 'mod-34 med-39 med-30 rad-32'),
  G('Impedancja i odbicie', 'Dopasowanie kabla', [r`$Z_c=\sqrt{\frac{L_0}{C_0}}$.`, r`$\Gamma=\frac{Z_2-Z_c}{Z_2+Z_c}$, odbita moc to $\Gamma^2$.`], 'med-31 med-32'),
  G('Światłowody', 'Apertura, liczba modów, opóźnienie, budżet', [r`$NA=\sqrt{n_1^2-n_2^2}$.`, r`$V=\frac{2\pi a}\lambda NA$, jeden mod dla $V<2{,}405$.`, r`Budżet: zsumuj straty włókna, spawów i złączy.`], 'med-35 med-40 med-33 med-34 med-36'),
  G('Łącze radiowe i satelitarne', 'EIRP, tłumienie trasy, moc odebrana, orbity', [r`$EIRP=P_n-A+G$.`, r`$L=32{,}45+20\log f_{[MHz]}+20\log d_{[km]}$.`, 'Od EIRP odejmij tłumienie trasy, dodaj zysk anteny odbiorczej, odejmij jej kabel.'], 'med-37 med-38 rad-30 rad-33'),
  G('Adresy IPv4', 'Prefiksy, maski, liczba urządzeń', [r`Adresów jest $2^{32-n}$, dla urządzeń o 2 mniej.`, 'Znajdź blok, w którym leży adres.', 'Pierwszy adres bloku to sieć, ostatni to rozgłoszeniowy.'], 'sie-30 sie-35 sie-31 sie-34'),
  G('Czas przesyłania i narzut', 'Bity, bajty i nagłówki', ['1 bajt to 8 bitów.', r`$t=\frac{\text{bity}}{\text{szybkość}}$.`], 'sie-33 dos-32 kom-33 rad-35 sie-32'),
  G('Sieci optyczne: WDM i PON', 'Kanały, odstępy i podział mocy', ['Pomnóż liczbę kanałów przez wartość jednego.', r`Podział na $N$ odbiorców: $10\log_{10}N$ dB.`, r`$\Delta\lambda\approx\frac{\lambda^2}c\Delta f$.`], 'dos-33 dos-34 dos-35'),
  G('Sieci komórkowe: klastry', 'Kanały i powtarzanie częstotliwości', [r`Kanały w komórce: $\frac{\text{wszystkie}}K$.`, r`$K=i^2+ij+j^2$, $D=R\sqrt{3K}$.`], 'kom-30 kom-32 kom-31'),
  G('Radio i telewizja', 'Stereo i multipleks', [r`$L=\frac{M+R}2$, $P=\frac{M-R}2$.`, 'Programy w multipleksie: całość podzielona przez jeden program.'], 'rad-31 rad-34') ] });
})();
