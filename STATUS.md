# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** production = test
- **Zadnje ažurirano:** 2026-12-11

## Zadnje isporučeno
- 2026-12-11 Prijava u HttpOnly kolačiću umjesto tokena u localStorageu (zaštita od krađe tokena kroz XSS); svi se jednom moraju ponovno prijaviti
- 2026-12-11 Potvrda maila više ne prijavljuje posjetitelja tokenom iz poveznice (zaštita od login CSRF-a); nakon potvrde ide se na prijavu
- 2026-12-11 Radnje koje mijenjaju podatke (odobri, odbij, otkaži, pridruži, raspored, aktivnost) idu POST-om, ne GET-om
- 2026-12-10 Webshop skladište: broj komada u plaćanju (rezervacija zalihe); otkazivanje poslane narudžbe više ne tvrdi da se komadi vraćaju na zalihu
- 2026-12-10 Poruke grešaka API-ja na hrvatskom, engleskom, talijanskom i njemačkom; lozinka najmanje 8 znakova
- 2026-12-10 Naslovna stranica na produkciji: online i private coaching s cijenama, upit na e-mail, česta pitanja, animacije, tamna tema

## Čeka
- Prave izjave klijenata za naslovnu (na vlasniku); primjeri se prikazuju samo na testu.
- Tekst „O treneru” za naslovnu (na vlasniku).
- Pravila privatnosti (treninzi s drugih uređaja) čekaju objavu zajedno s backendom i aplikacijama (na vlasniku).

## Klijent
- Aplikacija je u stvarnoj upotrebi (termini, krediti i prijave klijenata).
- Zadaci i zahtjevi vode se u Todoistu, sekcija Apex Performance.
