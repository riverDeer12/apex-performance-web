# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** production = test
- **Zadnje ažurirano:** 2026-12-23

## Zadnje isporučeno
- 2026-12-23 Naslovnica: lokalni SEO za Rijeku (naslov, opis, podaci za Google, robots.txt i sitemap) i jasnije greške u obrascu za upit, WhatsApp nakon slanja i mjerenje upita u Analyticsu
- 2026-12-23 Manje grešaka s posljedicama: potvrda za Otkaži termin i Generiraj raspored (s porukom kad nema novih termina), stanje treninga Planiran / U tijeku / Odrađen u trenerovoj tablici s Poništi, trening u tijeku obrubljen u kalendaru, ime i uloga u gornjoj traci
- 2026-12-23 Priručnik 6.4a: demo računi za recenzente (korisničko ime s „demo“) odvojeni su od stvarnih klijenata i trenera
- 2026-12-23 Korisnički priručnik: deaktivirani klijent, trener ili korisnik odmah je odjavljen i više se ne može prijaviti
- 2026-12-23 Povijest prijava: status „Promijenjena lozinka” kad je korisnik odjavljen zbog nove lozinke; priručnik opisuje odjavu ostalih uređaja
- 2026-12-21 Trener kao klijent: mjesečni kalendar svojih treninga (i planiranih), stupac Status u tablici i uvoz treninga iz Excela/CSV-a s predloškom; ispravljeno zamrzavanje stranice Treninzi u kalendaru
- 2026-12-21 Korisnički priručnik: poglavlje 4.6a o kalendaru i uvozu treninga trenera kao klijenta u mobilnim aplikacijama

## Čeka
- API paket (u izradi): treninge iz aplikacija pokreće i završava samo trener klijenta, obavijest klijentu samo na zahtjev, potpis tko je trening napravio, pokrenuo i završio, pregled prije generiranja rasporeda (klijent bez kredita preskače se sam); zatim web prikaz.
- Naslovnica: od vlasnika izjave klijenata, okvirna cijena private coachinga i teretane u Rijeci gdje trener radi (smiju li se navesti).
- Google Business profil kao usluga na području Rijeke (bez adrese) i sitemap u Google Search Consoleu (na vlasniku); u Google Analyticsu označiti događaj generate_lead kao ključni.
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
