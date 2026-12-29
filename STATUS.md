# Status projekta

> Ovu datoteku ažurira Claude Code na kraju svake sesije (pravila su u `CLAUDE.md`). Iz nje se puni dashboard svih projekata.

- **Projekt:** Apex Performance – web (Angular)
- **Klijent:** Apex Performance (fitness studio)
- **Status:** Aktivan
- **Verzija:** production 29. 12. 2026.; test ima i poruku o kreditu pri spremanju treninga
- **Zadnje ažurirano:** 2026-12-29

## Zadnje isporučeno
- 2026-12-29 Spremanje treninga javlja kredit klijenta (skinut 1, ostalo N; nije skinut zbog termina ili drugog treninga tog dana; klijent nema kredita), brisanje javlja vraćen kredit; priručnik 5.8 (na testu)
- 2026-12-29 Greška 1306 „Klijent nema dovoljno kredita.” prevedena (hr/en/it/de); priručnik: odluka o zahtjevu za pridruživanje je konačna
- 2026-12-29 Priručnik: odluka o zahtjevu za otkazivanje je konačna (odobreni se više ne može odbiti) i što aplikacija tada javi
- 2026-12-28 Tamna tema: kartica Status kredita i redak klijenta bez kredita čitljivi (bili svijetli s bijelim tekstom), inicijali u avataru jačeg kontrasta
- 2026-12-28 Gumbi u boji (npr. Odbij, Odobri) tamnije nijanse radi čitljivosti; polje za količinu u webshopu s gumbima −/+ sa strane; vidljiv fokus u formi upita na naslovnici
- 2026-12-28 Forme i dijalozi čitljivi čitaču ekrana (oznake polja, Zatvori, ikonski gumbi); E-mail kod klijenta i trenera fokusira pravo polje; oznake statusa jačeg kontrasta; prazna mjera „—“ umjesto „nullcm“

## Čeka
- Kredit pri spremanju treninga: web na testu, API na testu; produkcija uz odobrenje vlasnika (API deploy primjenjuje migraciju).
- Dorada UI-ja (web): dijalozi Detalji nisu pregledani (treba testni račun ili pregled vlasnika); provjera čitačem ekrana i samo tipkovnicom (na vlasniku); mobilne aplikacije sljedeće, u zasebnoj sesiji.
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
