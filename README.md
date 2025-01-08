# Drone GPS Position Calculator

Tento projekt vypočítává GPS pozici dronu v konkrétním čase během jeho letové dráhy. Výpočet je založen na počátečních a koncových GPS souřadnicích, celkové délce trasy a celkovém čase letu.

## Jak to funguje

1. **HTML Formulář**: Uživatel zadá počáteční a koncové GPS souřadnice, délku trasy, celkový čas letu a čas zájmu do HTML formuláře.

2. **Odeslání formuláře**: Po odeslání formuláře je spuštěna JavaScriptová funkce `submit`, která zabrání výchozímu chování odeslání formuláře.

3. **Parsování vstupů**: Skript parsuje vstupní hodnoty z formulářových polí a převádí je na čísla s plovoucí desetinnou čárkou.

4. **Validace**: Skript zkontroluje, zda čas zájmu není větší než celkový čas nebo zda jsou GPS souřadnice platné. Pokud některá validace selže, zobrazí se upozornění a skript ukončí provádění.

5. **Výpočet GPS pozice**:
    - **Výpočet vzdálenosti**: Funkce `calculateDistance` vypočítá vzdálenost mezi počátečními a koncovými souřadnicemi pomocí parametrických rovnic.
    - **Výpočet pozice**: Funkce `calculateGpsPosition` vypočítá GPS pozici v čase zájmu na základě počátečních a koncových souřadnic, celkového času a času zájmu.

6. **Výpočet finálních souřadnic**:
   - **Výpočet kolmého vektoru**: Funkce `calculateFinalPositionAfterTurn` vypočítá směrový vektor a převede ho na kolmý.
   - Pomocí kolmého vektoru funkce počítá nové geografické souřadnice po posunutí o danou vzdálenost v kolmém směru k původnímu směru.

6. **Formátování souřadnic**: Funkce `formatCoordinates` formátuje vypočítané GPS souřadnice do čitelného formátu s indikátory směru (N, S, E, W).

7. **Zobrazení výsledku**: Formátované GPS souřadnice jsou zobrazeny v divu `result` s animací fade-in.

## Soubory

- `index.html`: Obsahuje HTML formulář pro zadání uživatele.
- `main.js`: Obsahuje JavaScriptovou logiku pro zpracování odeslání formuláře, validaci a výpočet GPS pozice.
- `style.css`: Obsahuje CSS pro stylování zobrazení výsledku.

## Příklad použití

1. Otevřete `index.html` ve webovém prohlížeči.
2. Vyplňte formulář počátečními a koncovými GPS souřadnicemi, délkou trasy, celkovým časem a časem zájmu.
3. Klikněte na tlačítko "Calculate".
4. Vypočítané GPS souřadnice v čase zájmu budou zobrazeny pod formulářem.