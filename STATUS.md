# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** test ispred production (dorada UI-ja, krug 1, čeka provjeru vlasnika na testu)
- **Zadnje ažurirano:** 2026-12-28

## Zadnje isporučeno
- 2026-12-28 Pristupačnost: gumbi gornje trake 44×44 px i na 320 px, najmanji tekst 12 px, jači kontrast sivog teksta, oznake na poljima Pretraži
- 2026-12-28 Odobri i Odbij (termini i zahtjevi, i na nadzornoj ploči) prvo pitaju s klijentom, vremenom i posljedicom; greška se prikazuje
- 2026-12-27 Naslovnica na mobitelu: tema, jezik s dva slova (HR) pa ikona za prijavu, odnosno za Otvori aplikaciju
- 2026-12-26 Mobitel: tablice Treninzi, Klijenti i Zahtjevi su kartice (naziv, stanje i gumbi odmah vidljivi, bez vodoravnog pomicanja)
- 2026-12-25 Naslovnica: „osobni trener” umjesto „personalni trener” u naslovu, opisu i podacima za Google
- 2026-12-23 Generiraj raspored: pregled termina sljedećih 7 dana (klijenti, preskočeni bez kredita, zauzeti termini, broj kredita) prije potvrde

## Čeka
- Dorada UI-ja, krug 2 i 3: tablice s vodoravnim pomicanjem i tipkovnica, tablice s podacima, dijalozi, pogled trenera i klijenta (na Claudeu).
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
