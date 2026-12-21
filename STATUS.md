# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** production = test
- **Zadnje ažurirano:** 2026-12-21

## Zadnje isporučeno
- 2026-12-21 Trener kao klijent: mjesečni kalendar svojih treninga (i planiranih), stupac Status u tablici i uvoz treninga iz Excela/CSV-a s predloškom; ispravljeno zamrzavanje stranice Treninzi u kalendaru
- 2026-12-21 Korisnički priručnik: poglavlje 4.6a o kalendaru i uvozu treninga trenera kao klijenta u mobilnim aplikacijama
- 2026-12-20 Naslovnica: uklonjena napomena „Cijene su u eurima; nismo u sustavu PDV-a.” ispod cijena online coachinga
- 2026-12-20 Pristupačnost: dijalog za potvrdu čitač zaslona najavljuje jednom, s naslovom (uklonjen neimenovani omotač)
- 2026-12-20 Naslovnica: gumb „Pišite na WhatsApp” uz obrazac za upit i poveznica u podnožju (razgovor s trenerom, poruka na jeziku stranice)
- 2026-12-20 Pravila privatnosti (hr, en, it, de, HTML i PDF): točka o kolačićima i Google Analyticsu za web stranicu, R.D.D. voditelj obrade za analitiku; vrijedi od 20. 12. 2026.

## Čeka
- Naslovnica: od vlasnika izjave klijenata, okvirna cijena private coachinga, adresa i radno vrijeme studija.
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
