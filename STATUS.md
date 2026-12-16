# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** production = test
- **Zadnje ažurirano:** 2026-12-16

## Zadnje isporučeno
- 2026-12-16 Klijenti i Treneri: gumb „Ponovno pošalji pristupne podatke” (novi mail s linkom za lozinku kad je stari istekao ili je mail izgubljen)
- 2026-12-16 Radni tijek: svaka izmjena odmah ide na test pa na produkciju, bez skupljanja
- 2026-12-16 Radni tijek: grane koje su već mergane u production brišu se same (lokalno i na GitHubu)
- 2026-12-16 Paket od 10 treninga 320 € (bilo 300 €) na naslovnoj; Pravila suradnje v1.3 (PDF hr, en, it, de), vrijede kad API prijeđe na v1.3
- 2026-12-14 Korisnički priručnik: poglavlje 6.14 o izdavanju fiskaliziranog računa u e-računima nakon uplate predračuna
- 2026-12-14 Korisnički priručnik: preostalih 5 slika (čeka dodjelu trenera, Pravila suradnje, otkazivanje termina, chat) s izmišljenim primjerima, bez promjene podataka

## Čeka
- Pravila suradnje v1.3: API (RulesDocuments 1.3) na test i produkciju, zatim klijenti s Private coachingom ponovno prihvaćaju pravila.
- Izbor profila pri prijavi trenera: objaviti zajedno s API-jem (prijava s `profile`), na vlasniku.
- IBAN za predračune treba upisati u postavke API-ja (Invoices:Iban) na serveru (na vlasniku); bez njega predračun nema IBAN.
- Fiskalizacija (CIS) i online kupnja Membership proizvoda (Stripe) još nisu napravljene; predračun nije fiskalizirani račun.
- Prave izjave klijenata za naslovnu (na vlasniku); primjeri se prikazuju samo na testu.
- Tekst „O treneru” za naslovnu (na vlasniku).
- Pravila privatnosti (treninzi s drugih uređaja) čekaju objavu zajedno s backendom i aplikacijama (na vlasniku).

## Klijent
- Aplikacija je u stvarnoj upotrebi (termini, krediti i prijave klijenata).
- Zadaci i zahtjevi vode se u Todoistu, sekcija Apex Performance.
