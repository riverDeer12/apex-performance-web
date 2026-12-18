# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** production = test
- **Zadnje ažurirano:** 2026-12-18

## Zadnje isporučeno
- 2026-12-18 Naslovnica: traka za kolačiće (Google Analytics tek nakon pristanka), gumb Pošalji upit na dnu ekrana na mobitelu, Lato s vlastitog servera, pregled poveznice (Open Graph) i podaci za Google
- 2026-12-18 Naslovnica: bazna cijena ispod cijene svakog paketa treninga i stranica Cjenici (dnevni CSV cjenici zadnjih 30 dana, poveznica u podnožju); uklonjena polja cjenika iz administracije webshopa
- 2026-12-18 Pristupačnost i tema (Impeccable audit): čitljiva plava u tamnoj temi, oznake polja i gumba s ikonom, zum, jezik stranice, prevedene stranice grešaka, main/h1, lazy slike
- 2026-12-18 Dodan dizajnerski skill Impeccable (.claude/skills/impeccable) za pregled i doradu sučelja
- 2026-12-17 Klijent private coachinga bez kredita i bez nadolazećeg termina vidi samo profil, ostalo je zaključano s porukom da će biti dostupno nakon nadoplate kredita
- 2026-12-16 Klijenti i Treneri: gumb „Ponovno pošalji pristupne podatke” (novi mail s linkom za lozinku kad je stari istekao ili je mail izgubljen)

## Čeka
- Naslovnica: od vlasnika izjave klijenata, okvirna cijena private coachinga, WhatsApp/telefon, adresa i radno vrijeme studija; tekst o kolačićima u pravilima privatnosti.
- Zaključavanje klijenta bez kredita u iOS i Android aplikaciji (sljedeća izdanja); do tada je zaključano samo na webu.
- Pravila suradnje v1.3: API (RulesDocuments 1.3) na test i produkciju, zatim klijenti s Private coachingom ponovno prihvaćaju pravila.
- IBAN za predračune treba upisati u postavke API-ja (Invoices:Iban) na serveru (na vlasniku); bez njega predračun nema IBAN.
- Fiskalizacija (CIS) i online kupnja Membership proizvoda (Stripe) još nisu napravljene; predračun nije fiskalizirani račun.
- Prave izjave klijenata za naslovnu (na vlasniku); primjeri se prikazuju samo na testu.
- Tekst „O treneru” za naslovnu (na vlasniku).
- Pravila privatnosti (treninzi s drugih uređaja) čekaju objavu zajedno s backendom i aplikacijama (na vlasniku).

## Klijent
- Aplikacija je u stvarnoj upotrebi (termini, krediti i prijave klijenata).
- Zadaci i zahtjevi vode se u Todoistu, sekcija Apex Performance.
