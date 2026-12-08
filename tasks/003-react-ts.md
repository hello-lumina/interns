# Task 003 — React & TypeScript

## Cel

Poznać podstawy TypeScript i nauczyć się poprawnego typowania aplikacji React.

## Zadanie

1. Utwórz branch `feat/003-react-typescript`.
2. W projekcie z Task 002 skonfiguruj TypeScript z włączonym trybem `strict`.
3. Przenieś `App.jsx` do `App.tsx`.
4. Dodaj poprawne typowanie:
   - Modelu `Place` przy użyciu `type` lub `interface`.
   - Stanów React (`useState`).
   - Argumentów funkcji.
   - Eventów formularzy i pól input.
5. Dodaj do modelu miejsca opcjonalne pole `description`.
6. Zdefiniuj typ `PlaceCategory` jako union type: `"nature" | "architecture" | "other"`. Dodaj kategorię do miejsc.
7. Dodaj funkcję wyświetlającą polską nazwę kategorii, wykorzystując `switch` i exhaustive checking.
8. Odczyt danych z `localStorage` potraktuj jako `unknown`. Zaimplementuj type narrowing i walidację danych przed zapisaniem ich w stanie.
9. Nie używaj `any` ani `@ts-ignore`.
10. Zrób commit, push i otwórz Pull Request do `main`.

## Oczekiwany rezultat

- Aplikacja zachowuje wszystkie funkcje z Task 002.
- TypeScript działa w trybie `strict`.
- Kod nie zawiera błędów typowania.
- Dane z `localStorage` są walidowane przed użyciem.
- Kategorie miejsc działają poprawnie.
- Projekt przechodzi `npm run build`.

## Pull Request

W opisie PR odpowiedz:

- Czym różnią się `type` i `interface`?
- Czym różnią się `any` i `unknown`?
- Na czym polega type narrowing?
- Dlaczego dane z `localStorage` wymagają walidacji, mimo że używamy TypeScript?
- Czy korzystałaś z AI? Jeśli tak, w jakim zakresie?

Po otwarciu PR dostaniesz code review.
