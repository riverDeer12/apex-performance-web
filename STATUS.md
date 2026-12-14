# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** production = test
- **Zadnje ažurirano:** 2026-12-14

## Zadnje isporučeno
- 2026-12-14 Statusi (Aktivno/Neaktivno, Odobren…) i dani u tjednu prikazuju se na odabranom jeziku umjesto na engleskom
- 2026-12-14 Trener pri prijavi bira „Kao trener” ili „Kao klijent (moji treninzi)”; čeka API, test i deploy
- 2026-12-14 Membership proizvodi: test da klik na tekst uz kućicu (plan treninga, prehrane, u prodaji) označava kućicu; iz priručnika maknuta netočna napomena
- 2026-12-14 Korisnički priručnik: 28 snimki zaslona s testa za glavne tokove klijenta, trenera i administratora (osobni podaci zamagljeni)
- 2026-12-13 Radni tijek: prije svakog rada uvijek se povlači zadnji `production`
- 2026-12-13 Korisnički priručnik: poglavlja o predračunima (5.16) i Membership proizvodima (6.13)
- 2026-12-11 Predračuni za Private i Online coaching (PDF, ručno slanje klijentu e-mailom, plaćeno/storno) i Membership proizvodi (gotovi planovi treninga i prehrane) kao priprema za online prodaju

## Čeka
- Izbor profila pri prijavi trenera: objaviti zajedno s API-jem (prijava s `profile`), na vlasniku.
- Priručniku fale slike: kartica „čeka dodjelu trenera“, prozor Pravila suradnje, chat i dijalog otkazivanja (treba testni klijent s takvim stanjem; chat se ne snima zbog privatnosti).
- IBAN za predračune treba upisati u postavke API-ja (Invoices:Iban) na serveru (na vlasniku); bez njega predračun nema IBAN.
- Fiskalizacija (CIS) i online kupnja Membership proizvoda (Stripe) još nisu napravljene; predračun nije fiskalizirani račun.
- Prave izjave klijenata za naslovnu (na vlasniku); primjeri se prikazuju samo na testu.
- Tekst „O treneru” za naslovnu (na vlasniku).
- Pravila privatnosti (treninzi s drugih uređaja) čekaju objavu zajedno s backendom i aplikacijama (na vlasniku).

## Klijent
- Aplikacija je u stvarnoj upotrebi (termini, krediti i prijave klijenata).
- Zadaci i zahtjevi vode se u Todoistu, sekcija Apex Performance.
