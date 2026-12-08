# Task 004 — Automated Testing

## Cel

Poznać podstawy automatycznego testowania aplikacji React przy użyciu Playwright. Przećwiczyć pisanie testów, asercji i debugowanie nieudanych testów.

## Zadanie

1. Utwórz branch `feat/004-automated-testing`.
2. W projekcie z poprzednich zadań zainstaluj i skonfiguruj Playwright.
3. Przygotuj testy E2E obejmujące:
   - Dodawanie nowego miejsca.
   - Usuwanie miejsca.
   - Oznaczanie miejsca jako ulubione.
   - Wyszukiwanie i filtrowanie miejsc.
   - Zapisywanie i odczytywanie danych z `localStorage`.
   - Walidację pustego formularza.
4. Zadbaj o niezależność testów — każdy powinien działać bez względu na kolejność uruchamiania.
5. Używaj lokatorów Playwright, np. `getByRole`, `getByLabel`, zamiast opierać testy wyłącznie na klasach CSS.
6. Skonfiguruj uruchamianie testów w przeglądarce Chromium.
7. Dodaj do README instrukcję uruchamiania testów.
8. Zrób commit, push i otwórz Pull Request do `main`.

## Oczekiwany rezultat

- Wszystkie scenariusze są pokryte automatycznymi testami.
- Testy można uruchomić jednym poleceniem.
- Testy działają niezależnie od siebie.
- Nie wymagają ręcznego przygotowywania danych.
- Testy przechodzą bez błędów.

## Pull Request

W opisie PR odpowiedz:

- Czym różnią się testy E2E od unit testów?
- Czym jest asercja?
- Dlaczego testy powinny być niezależne?
- Jak debugowałaś nieudane testy?
- Czy korzystałaś z AI? Jeśli tak, w jakim zakresie?

Po otwarciu PR dostaniesz code review.
