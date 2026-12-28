# Jak pomóc

**Znalazłeś błąd w zadaniu?** Pod rozwiązaniem w aplikacji kliknij „Zgłoś błąd w tym zadaniu” albo załóż Issue: treść zadania, co jest źle i jaki wynik jest poprawny. Kodu nie trzeba znać.

**Chcesz zmienić coś samodzielnie:**
1. Zrób fork, a w nim zmiany na osobnej gałęzi.
2. Uruchom `node tools/buduj.mjs` i dodaj do commita zmieniony `sw.js`. Bez tego telefony nie pobiorą nowej wersji.
3. Uruchom testy i otwórz Pull Request.

Podgląd: `python3 -m http.server`, potem http://localhost:8000.

## Gdzie co jest
- `data/`: przedmioty, teoria i zadania. Lista działów jest w `przedmioty.js`.
- `js/app.js`: ekrany. `js/wyrazenia.js`: sprawdzanie wyników. `js/postep.js`: zapis postępu.
- `tools/generuj.py`: tworzy `data/warianty.js`, czyli dodatkowe zadania z algebry i analizy.
- `css/app.css`: wygląd. `android/`: opakowanie do APK. `raporty/`: wyniki testów.

## Zasady dla zadań
- **Tylko własne zadania.** Nie wrzucaj arkuszy, list, slajdów ani zdjęć kolokwiów. Prawa do nich mają prowadzący.
- **Id zadania jest stałe.** Trzyma postęp użytkowników, więc go nie zmieniaj i nie używaj ponownie.
- **Zadanie rachunkowe ma pole `spr`** z obliczeniem w Pythonie (sympy), które potwierdza wynik.
- **W pytaniach ABCD** poprawne odpowiedzi stoją na początku listy. Aplikacja sama je miesza.
- **Kod w C/C++** musi się kompilować bez ostrzeżeń i mieć testy.

Najprościej skopiować podobne zadanie z tego samego działu i je zmienić.

## Lekcje i fiszki
Są w `data/lekcje-mat.js` i `data/lekcje-inf.js`. Każdy dział ma:
- `cz`: części wytłumaczenia, `[tytuł, tekst, kod]` (kod nie jest konieczny),
- `prz`: przykład z krokami. `spr` to obliczenia w sympy, które mają dać zero albo prawdę. `kod` z polem `wy` to cały program i jego wynik, a `kodP` to fragment, którego testy nie uruchamiają,
- `py`: pytanie kontrolne, `[pytanie, odpowiedzi, wyjaśnienie]`. Poprawna odpowiedź stoi pierwsza,
- `f`: fiszki, `[pytanie, odpowiedź]`. **Nowe dopisuj na końcu listy i nie zmieniaj kolejności**, bo numer fiszki trzyma postęp.

## Testy
    pip install sympy antlr4-python3-runtime==4.11
    npm install --no-save playwright && npx playwright install chromium

    python3 tools/weryfikuj.py    # wyniki zadań
    python3 tools/testuj_kod.py   # programy (potrzebne gcc i g++)
    node tools/test_app.cjs       # interfejs

Te same testy uruchamiają się przy każdym Pull Requeście.

## APK
`HASLO=twoje-haslo bash tools/buduj_apk.sh NUMER NAZWA`. Skrypt tworzy własny klucz podpisu, więc taki APK nie zaktualizuje aplikacji od autora. Oficjalne wydania buduje autor.
