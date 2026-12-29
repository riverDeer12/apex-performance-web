# Apex Performance – korisnički priručnik (web aplikacija)

Ovaj priručnik opisuje rad u web aplikaciji Apex Performance za tri vrste korisnika: **klijente**, **trenere** i **administratore** studija. Nazivi izbornika i gumba navedeni su **podebljano**, točno onako kako se prikazuju na hrvatskom jeziku.

---

## Sadržaj

1. [Uvod](#1-uvod)
2. [Prijava i račun](#2-prijava-i-račun)
3. [Naslovna stranica](#3-naslovna-stranica)
4. [Za klijente](#4-za-klijente)
5. [Za trenere](#5-za-trenere)
6. [Za administratore](#6-za-administratore)
7. [Česta pitanja i rješavanje problema](#7-česta-pitanja-i-rješavanje-problema)

---

## 1. Uvod

### Što je Apex Performance

Apex Performance je aplikacija fitness studija za online i private coaching. Na jednom mjestu povezuje:

- **klijente** – vide svoje termine, kredite, treninge, napredak, mjerenja i dopisuju se s trenerom,
- **trenere** – vode svoje klijente, termine, rasporede, treninge i preglede,
- **administratore** – upravljaju korisnicima, trenerima, postavkama termina i webshopom.

### Adrese

| Namjena | Adresa |
|---|---|
| Web aplikacija (prava, produkcijska) | https://apex-performance.fit |
| Testna verzija (samo za isprobavanje, podaci nisu stvarni) | https://test.apex-performance.fit |

> Napomena: na testnoj adresi slobodno isprobavajte nove mogućnosti. Sve što se tamo upiše ne utječe na prave klijente ni termine.

> Slike zaslona u ovom priručniku snimljene su na testnoj verziji (svijetla tema, hrvatski jezik). Imena, e-mailovi, telefoni i profilne slike na njima namjerno su zamagljeni. Slike chata, otkazivanja termina, kartice „čeka dodjelu trenera“, prozora Pravila suradnje i trenerova popisa treninga prikazuju izmišljene primjere (Ana Horvat, Marko Kovač).

### Mobilne aplikacije

Apex aplikacija postoji i za mobitele:

- **iPhone** – u trgovini App Store (aplikacija „Apex Performance“),
- **Android** – na Google Playu, trenutačno kao testna verzija (na naslovnoj stranici poveznica **Android · postani tester**).

Klijenti većinom koriste mobilnu aplikaciju (termini, treninzi, chat, puls s mobitela). **Web aplikacija je glavni alat za administraciju** – treneri i administratori ovdje najlakše vode klijente, rasporede, treninge i webshop. Klijenti se na webu također mogu prijaviti i vidjeti svoje podatke.

### Izgled aplikacije

Nakon prijave ekran ima tri dijela:

- **Gornja traka** – logotip (vodi na naslovnu stranicu), izbor jezika, prekidač svijetle/tamne teme, zvono s obavijestima, poveznica na profil (vaše ime i prezime, a uz njega uloga: **Trener**, **Administrator**, **Superadmin** ili **Moji treninzi**) i **Odjava**. Trener prijavljen **Kao klijent (moji treninzi)** ima narančastu oznaku i narančastu crtu ispod gornje trake, a superadmin crvenu oznaku, da se uvijek vidi s kojim računom i u kojem načinu radite.
- **Lijevi izbornik** – stavke ovise o vašoj ulozi (klijent, trener, administrator). Na mobitelu i manjim ekranima izbornik se otvara ikonom s tri crtice (☰).
- **Tablice na mobitelu** – na ekranu užem od 600 px tablice **Treninzi**, **Klijenti**, **Zahtjevi za termine** i zahtjevi za otkazivanje i pridruživanje prikazuju svaki redak kao karticu: naziv i stanje gore, ostali podaci s nazivom polja, a svi gumbi odmah ispod, bez vodoravnog pomicanja. Razvrstavanje po stupcima tada nije dostupno; filtri iznad tablice rade i dalje.
- **Glavni dio** – sadržaj odabrane stranice.

![Izgled aplikacije nakon prijave: gornja traka s jezikom, temom, zvonom, profilom i Odjavom, lijevi izbornik administratora i glavni dio s tablicom Korisničke uloge](images/admin-korisnicke-uloge.webp)

Većina popisa u aplikaciji su tablice s ovim zajedničkim mogućnostima:

- klik na naslov stupca sortira tablicu,
- ikona lijevka u naslovu stupca filtrira podatke, gumb **Očisti** briše sve filtre,
- polje **Pretraži** iznad tablice traži po svim stupcima,
- ispod tablice je straničenje i natpis „Ukupno unosa: …“,
- ikona **i** otvara detalje, **olovka** uređivanje, **kanta** brisanje ili deaktivaciju (uvijek uz potvrdu **Da** / **Ne**).

---

## 2. Prijava i račun

### 2.1 Prijava

1. Otvorite https://apex-performance.fit i kliknite **Prijava** (gore desno), ili idite izravno na stranicu za prijavu.
2. Upišite **Korisničko ime** i **Lozinka**.
3. Po želji označite **Zapamti me** da ostanete prijavljeni dulje vrijeme na tom računalu.
4. Kliknite **Prijava**.

Nakon uspješne prijave otvara se **Nadzorna ploča**.

**Treneri: prijava kao trener ili kao klijent.** Nakon klika na **Prijava** trener dobiva pitanje **Kako se želite prijaviti?**:

- **Kao trener** – uobičajeni rad s klijentima, terminima i treninzima.
- **Kao klijent (moji treninzi)** – trener vidi aplikaciju kao klijent: svoje treninge, napredak i treninge s drugih uređaja. Pri prvoj takvoj prijavi automatski mu se otvara vlastiti klijentski profil na istom računu. Taj profil vide samo on i administratori.
- **Natrag** vraća na obrazac za prijavu.

U profilu trenera vlastiti klijentski profil nalazi se među njegovim klijentima, pa sebi planira i završava treninge kao svakom klijentu. Klijenti nemaju ovaj izbor i odmah su prijavljeni kao klijenti. Mobilne aplikacije imaju isti izbor od izdanja iOS 1.24 i Android 1.52; kalendar i uvoz treninga za trenera kao klijenta imaju web i sljedeće izdanje aplikacija (vidi [4.6a](#46a-trener-kao-klijent-kalendar-i-uvoz-treninga)).

Napomene:

- Korisničko ime je u pravilu vaša e-mail adresa (tako je postavljeno pri otvaranju računa). Možete ga kasnije promijeniti na profilu.
- Ako se pojavi poruka **Sesija je završena** („Prijavljeni ste na drugom uređaju, lozinka je promijenjena ili je vaša sesija ukinuta“), prijavite se ponovno. To se događa kad se prijavite na drugom uređaju, kad na drugom uređaju promijenite lozinku ili kad administrator/trener ukine vašu sesiju.

![Stranica za prijavu s poljima Korisničko ime i Lozinka, kućicom Zapamti me, poveznicom Zaboravljena lozinka? te gumbima Prijava i Registracija](images/prijava.webp)

### 2.2 Prvo postavljanje lozinke

Kad vam studio otvori račun (klijentu, treneru), na e-mail stiže poruka s poveznicom za postavljanje lozinke.

1. Otvorite e-mail i kliknite poveznicu (vrijedi 72 sata).
2. Upišite **Nova lozinka** i **Potvrdi lozinku**.
3. Kliknite **Resetiraj lozinku**.
4. Prijavite se s korisničkim imenom iz e-maila i novom lozinkom.

Ako poveznica istekne ili ste izgubili e-mail, upotrijebite **Zaboravljena lozinka?** (sljedeći odjeljak) ili zamolite trenera ili administratora da vam ponovno pošalje pristupne podatke.

### 2.3 Zaboravljena lozinka

1. Na stranici za prijavu kliknite **Zaboravljena lozinka?**.
2. U prozoru „Molimo unesite svoj email u polje ispod:“ upišite e-mail svog računa.
3. Kliknite **Pošalji**. Pojavit će se poruka da ćete poveznicu za lozinku uskoro primiti.
4. Otvorite e-mail i kliknite poveznicu. **Poveznica vrijedi samo nekoliko minuta (oko 10)**, pa je otvorite odmah.
5. Upišite **Nova lozinka** i **Potvrdi lozinku**, zatim **Resetiraj lozinku**.
6. Prijavite se novom lozinkom. Postavljanjem lozinke odjavljeni ste sa svih uređaja na kojima ste bili prijavljeni.

![Prozor „Molimo unesite svoj email u polje ispod:“ s poljem za e-mail i gumbom Pošalji](images/zaboravljena-lozinka.webp)

> Napomena: iz sigurnosnih razloga aplikacija ne otkriva postoji li račun s upisanim e-mailom. Ako e-mail ne stigne, provjerite mapu neželjene pošte i jeste li upisali isti e-mail koji je naveden na računu.

### 2.4 Registracija novog klijenta („Kreiraj račun“)

Novi klijent može sam otvoriti račun na webu.

1. Na stranici za prijavu kliknite **Registracija**.
2. Upišite **Ime**, **Prezime**, **Email** i **Telefon** (sva polja su obavezna).
3. Kliknite **Registriraj se**.
4. Prikazat će se poruka „Vaše korisničko ime je …“ i uputa da na e-mailu potražite poveznicu za postavljanje lozinke.
5. Postavite lozinku preko poveznice iz e-maila (kao u 2.2) i prijavite se.

![Obrazac za registraciju s poljima Ime, Prezime, Email i Telefon te gumbom Registriraj se](images/registracija.webp)

Što se događa nakon registracije:

- Studio odmah dobiva **e-mail o novoj registraciji** (ime, e-mail i telefon klijenta).
- Samostalno registrirani klijent **još nema trenera**. Dok mu studio ne dodijeli trenera, na **Nadzornoj ploči** vidi karticu **Tvoj račun čeka dodjelu trenera** s porukom da će mu se studio uskoro javiti. Do tada treninzi, termini i poruke nisu dostupni.
- Trenera dodjeljuje administrator (vidi [6.3 Treneri](#63-treneri) i [5.2 Klijenti](#52-klijenti)).

![Nadzorna ploča klijenta s karticom „Tvoj račun čeka dodjelu trenera“ i porukom da treninzi, termini i poruke još nisu dostupni](images/klijent-ceka-trenera.webp)

### 2.5 Profil

Profil otvarate klikom na svoje korisničko ime (ili sliku) u gornjoj traci.

Na stranici **Profil** možete:

- **Promijeniti profilnu sliku** – kliknite **Promijeni sliku** i odaberite JPG, PNG ili WebP sliku do 10 MB (automatski se smanjuje). Sliku uklanjate gumbom **Ukloni**. Slika se prikazuje u popisima klijenata, trenera i u chatu.
- **Urediti osobne podatke** – u kartici **Osobni podaci** promijenite **Email**, **Ime**, **Prezime** i **Broj telefona** (ovisno o ulozi), zatim kliknite **Spremi**. Polje **Korisničko ime** ovdje se samo prikazuje.
- **Promijeniti korisničko ime** – u kartici **Promijeni korisničko ime** upišite novo ime i potvrdite. Novo korisničko ime vrijedi od sljedeće prijave.
- **Promijeniti lozinku** – u kartici **Promijeni lozinku** upišite novu lozinku dvaput i potvrdite. Ostajete prijavljeni na uređaju na kojem ste je promijenili, a na svim ostalima (aplikacija, web i webshop) morate se ponovno prijaviti novom lozinkom.
- **Pogledati Pravila suradnje** – klijenti private coachinga ovdje vide poveznicu na PDF **Pravila suradnje za individualne treninge** i datum kad su ih prihvatili (vidi [4.1](#41-pravila-suradnje)).

![Stranica Profil s profilnom slikom, karticom Osobni podaci te karticama Promijeni korisničko ime i Promijeni lozinku (osobni podaci su zamagljeni)](images/profil.webp)

### 2.6 Jezik

Aplikacija je dostupna na jezicima **Hrvatski**, **English**, **Italiano** i **Deutsch**. Zadani jezik je hrvatski.

1. U gornjoj traci kliknite gumb s oznakom trenutačnog jezika (npr. **HR**). Na stranici za prijavu isti gumb je u gornjem desnom kutu.
2. Odaberite jezik s popisa.

Izbor se pamti u pregledniku i vrijedi i pri sljedećem otvaranju.

### 2.7 Svijetla i tamna tema

Kliknite ikonu **sunca / mjeseca** u gornjoj traci (ili gore desno na stranici za prijavu i na naslovnoj stranici). Tema se mijenja odmah.

U tamnoj temi poveznice i gumbi su svjetlije plave boje, da budu čitljivi na tamnoj podlozi. Stranicu možete povećati i na mobitelu (zum s dva prsta).

### 2.8 Obavijesti (zvono)

Ikona **zvona** u gornjoj traci prikazuje **Obavijesti** – iste obavijesti koje primate u mobilnoj aplikaciji (npr. o terminima i zahtjevima). Broj na zvonu pokazuje nepročitane obavijesti.

- Klik na obavijest otvara povezani sadržaj i označava je pročitanom.
- **Označi sve kao pročitano** – sve obavijesti postaju pročitane.
- **Obriši pročitane** – uklanja pročitane obavijesti s popisa.

### 2.9 Odjava

Kliknite **Odjava** u gornjoj traci (na mobitelu je u izborniku iza ikone s tri točke ⋮).

---

## 3. Naslovna stranica

Javna stranica na adresi https://apex-performance.fit (bez prijave) predstavlja programe studija. Prijavljeni korisnici do nje dolaze i preko izbornika **Početna → Naslovna stranica**.

![Vrh naslovne stranice s naslovom „Trening po mjeri vašeg cilja“, gumbima Online coaching i Private coaching te gumbom Prijava u zaglavlju](images/naslovna.webp)

### 3.1 Dijelovi stranice

- **Zaglavlje** – izbor jezika („Jezik / Language“), prekidač **Tamna tema / Svijetla tema** i gumb **Prijava** (prijavljeni korisnici vide **Otvori aplikaciju**). Na mobitelu su redom: prekidač teme, oznaka jezika s dva slova (npr. **HR**; dodir otvara popis jezika) i ikona korisnika za **Prijavu** (prijavljeni korisnici umjesto nje vide ikonu aplikacije za **Otvori aplikaciju**).
- **Uvod** – „Trening po mjeri vašeg cilja“ i gumbi **Online coaching** i **Private coaching** koji vode izravno na obrazac za upit s već odabranim programom.
- **Programi** („Odaberite kako želite trenirati“):
  - **Online coaching** („Gdje god trenirate“) – plan treninga u Apex aplikaciji, zapis treninga, osobni rekordi i mjere tijela, chat s trenerom, videozapisi vježbi te mobilnosti i fleksibilnosti. Cijene paketa (**Paketi**):
    - 8 treninga – 280 €
    - 10 treninga – 320 €
    - 12 treninga – 360 €
    - Ispod svake cijene piše **Bazna cijena (datum): iznos**.
  - **Private coaching** („Uživo u Rijeci“) – individualni treninzi uživo s trenerom u teretanama u Rijeci, 60 do 75 minuta, broj treninga i raspored po dogovoru. Cijena: **Cijena po dogovoru**.
- **Cjenici** (poveznica u podnožju, adresa `/cjenici`) – cjenici paketa treninga iz zadnjih 30 dana, najnoviji (oznaka **Važeći**) prvi, s vremenom i razlogom objave. **Preuzmi CSV** preuzima cjenik (otvara se u Excelu): paket, šifra, broj treninga, cijena, cijena po treningu, najniža cijena u zadnjih 30 dana i bazna cijena. Novi cjenik objavljuje se svako jutro i pri svakoj promjeni cijene.
- **Kako počinjemo** – tri koraka: Pošaljite upit → Javljamo vam se → Trenirate uz aplikaciju.
- **Iskustva** („Što kažu naši klijenti“) – izjave klijenata. Trenutačno su to samo primjeri označeni „Primjer izjave“ i prikazuju se samo na testnoj verziji.
- **Česta pitanja** („Odgovori prije prvog treninga“) – klik na pitanje otvara odgovor (prethodno iskustvo, razlika online/private, početak, što treba za online coaching, prehrana, promjena i otkazivanje termina).
- **Pošaljite upit** – obrazac za upit (vidi dolje). Uz obrazac je gumb **Pišite na WhatsApp**: otvara razgovor s trenerom u WhatsAppu (na mobitelu u aplikaciji, na računalu WhatsApp Web), s već upisanom porukom „Pozdrav, zanima me trening u Apex Performanceu.“ koju prije slanja možete promijeniti.
- **Apex aplikacija** – poveznice na App Store (iPhone) i Google Play (Android, testna verzija).
- **Podnožje** – poveznice **Pravila privatnosti**, **WhatsApp**, **Cjenici**, **Postavke kolačića** i **Prijava**.

Na mobitelu se, kad se stranica pomakne ispod uvoda, na dnu ekrana pojavi gumb **Pošalji upit** koji vodi na obrazac (skriva se dok je obrazac na ekranu).

**Kolačići:** pri prvom posjetu na dnu stranice pojavi se traka **Kolačići** s gumbima **Prihvati** i **Odbij**. Analitika (Google Analytics) uključuje se samo nakon **Prihvati**; kolačići nužni za rad stranice uvijek su uključeni. Odluku možete promijeniti poveznicom **Postavke kolačića** u podnožju naslovnice.

### 3.2 Slanje upita (za posjetitelje)

1. Kliknite **Pošalji upit** kod željenog programa (ili gumb programa na vrhu stranice).
2. Pod **Program** odaberite **Online coaching** ili **Private coaching** (ispod piše da su to treninzi uživo u teretanama u Rijeci).
3. Upišite **Ime i prezime**, **E-mail**, po želji **Telefon (nije obavezno)** i **Poruka** (cilj, iskustvo, kada vam odgovaraju treninzi).
4. Označite **Pristajem da se moji podaci koriste za odgovor na ovaj upit.** (poveznica vodi na **Pravila privatnosti**).
5. Kliknite **Pošalji upit**. Ako nešto nedostaje, ispod tog polja piše što treba ispraviti (npr. „Upišite ispravnu e-mail adresu…“ ili „Za slanje upita označite pristanak.“), a kursor se premjesti na prvo takvo polje. Upit se ne šalje dok sve nije ispravno.
6. Pojavit će se **Upit je poslan**. Ako vam se žuri, gumb **Pišite na WhatsApp** otvara razgovor s trenerom. Za novi upit kliknite **Pošalji novi upit**.

Napomene:

- Upit stiže **e-mailom u studio**; studio odgovara na e-mail koji je posjetitelj upisao.
- Ako se pojavi „Poslano je previše upita…“, pokušajte ponovno za sat vremena (zaštita od zloupotrebe).

![Obrazac „Pošaljite upit“ s odabranim programom Private coaching, poljima za ime, e-mail, telefon i poruku te kućicom privole](images/naslovna-upit.webp)

---

## 4. Za klijente

Kao klijent u lijevom izborniku vidite: **Početna** (Nadzorna ploča, Naslovna stranica), **Chat → Poruke**, **Zahtjevi**, **Treninzi** (Treninzi, Napredak), **Tjelesna mjerenja** i **Vježbe**.

### 4.1 Pravila suradnje

Klijenti **private coachinga** pri prvoj prijavi (i kad studio objavi novu verziju) vide prozor **Pravila suradnje**.

1. Kliknite **Pravila suradnje za individualne treninge** (otvara se PDF) i pročitajte ih.
2. Označite „Pročitao/la sam i prihvaćam Pravila suradnje za individualne treninge, verzija …“.
3. Ako je klijent maloljetan, označite **Prihvaćam kao roditelj ili skrbnik maloljetnog klijenta**, upišite **Ime i prezime roditelja ili skrbnika** i po želji označite odobrenje samostalnog dolaska i odlaska (od 14. do 18. godine).
4. Kliknite **Prihvaćam**.

Bez prihvaćanja nije moguće nastaviti rad u aplikaciji (možete se samo odjaviti gumbom **Odjava**). Prihvaćena pravila kasnije su vidljiva na **Profilu**.

![Prozor Pravila suradnje s poveznicom na PDF verzije 1.2, potvrdnim okvirima za prihvaćanje i za roditelja ili skrbnika te gumbima Odjava i Prihvaćam](images/pravila-suradnje.webp)

### 4.1a Potrošen paket – aplikacija zaključana

Klijent **private coachinga** koji je potrošio sve kredite i nema nijedan odobreni termin koji tek dolazi vidi samo svoj **Profil**. Umjesto ostalih stranica prikazuje se poruka **Tvoj paket je potrošen**: „Svi treninzi iz tvog paketa su iskorišteni. Ostatak aplikacije bit će ponovno dostupan nakon nadoplate kredita. Do tada možeš pregledati i urediti svoj profil.“ i gumb **Moj profil**. U lijevom izborniku ostaju samo **Profil** i **Naslovna stranica**.

Kad trener ili administrator klijentu nadoplati kredite (poglavlje 6.2), sve je ponovno dostupno nakon sljedećeg otvaranja ili osvježavanja stranice. Klijenti online coachinga i membershipa ne koriste kredite i nikad nisu zaključani. Mobilne aplikacije zaključavanje dobivaju u sljedećim izdanjima.

### 4.2 Nadzorna ploča

**Gdje:** **Početna → Nadzorna ploča** (otvara se odmah nakon prijave).

Na ploči klijent vidi:

- **Status kredita** – „Imate N preostalih termina.“ (zelena kartica) ili „Nemate preostalih termina. Kontaktirajte svog trenera za dopunu termina.“ (crvena kartica). Jedan termin troši jedan kredit.
- **Moj cilj i plan** – što je trener zapisao: **Cilj**, **Aktualni blok (ovaj mjesec)**, **Fokus** i **Sljedeća procjena** (s datumom). Dok trener ništa ne upiše, stoji poruka da će se plan uskoro pojaviti.
- Gumb **Novi termin** – rezervacija termina (vidi 4.3).
- **Tjedni raspored termina** – kalendar tekućeg tjedna po danima (ponedjeljak–nedjelja). Vaši termini prikazuju vrijeme, vrstu termina i trenera; termini drugih klijenata kod vašeg trenera prikazani su samo kao **Zauzeto**. Današnji dan je istaknut.
- **Zahtjevi na čekanju** – vaši poslani zahtjevi koji još čekaju odgovor trenera.
- **Mjesečni review** – trenerovi mjesečni osvrti na vaš napredak, po mjesecima.

Ako vam još nije dodijeljen trener, umjesto kredita vidite karticu **Tvoj račun čeka dodjelu trenera**.

![Nadzorna ploča klijenta: zelena kartica Status kredita, Moj cilj i plan, gumb Novi termin, Tjedni raspored termina, Zahtjevi na čekanju i Mjesečni review](images/klijent-nadzorna-ploca.webp)

### 4.3 Rezervacija termina

**Gdje:** **Nadzorna ploča → Novi termin**.

1. Kliknite **Novi termin**. Otvara se prozor **Dodaj novi termin**.
2. Pod **Treneri** odaberite svog trenera.
3. Pod **Dan** odaberite datum. Termin se može rezervirati **najranije za sutra**; nedjelje nisu dostupne.
4. Pod **Vremenski termin** odaberite jedan od slobodnih termina trenera za taj dan.
5. Pod **Vrsta** odaberite vrstu termina.
6. Kliknite **Spremi**.

![Prozor Dodaj novi termin s poljima Treneri, Dan, Vremenski termin i Vrsta te gumbom Spremi](images/klijent-novi-termin.webp)

Što se događa dalje:

- Ako je odabrani vremenski termin slobodan, nastaje **novi termin sa statusom „Na čekanju“** – čeka da ga trener odobri. Vidjet ćete ga pod **Zahtjevi → Zahtjevi za termine**. Kad ga trener odobri, pojavljuje se u kalendaru i troši jedan kredit.
- Ako je termin već zauzet (u njemu trenira drugi klijent), automatski se šalje **zahtjev za pridruživanje** – poruka „Zahtjev za pridruživanje je uspješno kreiran. Uskoro ćete dobiti odgovor trenera.“ Pratite ga pod **Zahtjevi → Zahtjevi za pridruživanje**.
- Za rezervaciju morate imati barem jedan kredit.

### 4.4 Otkazivanje termina

Klijent ne otkazuje termin izravno, nego šalje **zahtjev za otkazivanje** treneru.

1. Na **Nadzornoj ploči**, u **Tjednom rasporedu termina**, pronađite odobreni budući termin.
2. Kliknite **Otkaži** na tom terminu.
3. U prozoru napišite objašnjenje („Molimo napišite svoje objašnjenje ovdje...“) – polje je obavezno.
4. Kliknite **Spremi**.

![Tjedni raspored termina s odobrenim terminom u srijedu i gumbom Otkaži (izmišljeni primjer)](images/klijent-otkazi-termin.webp)

![Prozor Kreiraj zahtjev za otkazivanje s upisanim objašnjenjem i gumbom Spremi](images/klijent-zahtjev-otkazivanje.webp)

Kad trener odobri otkazivanje, termin dobiva status **Otkazan** i kredit vam se vraća. Status pratite pod **Zahtjevi → Zahtjevi za otkazivanje**.

> Napomena: pravila otkazivanja (rokovi) dogovaraju se sa studijem i navedena su u Pravilima suradnje.

### 4.5 Zahtjevi

**Gdje:** izbornik **Zahtjevi**:

- **Zahtjevi za termine** – vaši novi termini koji još čekaju odobrenje (stupci Vrijeme, Trener, Vrsta; status „Na čekanju“).
- **Zahtjevi za otkazivanje** – poslani zahtjevi za otkazivanje.
- **Zahtjevi za pridruživanje** – poslani zahtjevi za pridruživanje zauzetom terminu.

U tablicama vidite **Status zahtjeva** (**Na čekanju**, **U obradi**, **Odobren**, **Odbijen**, **Otkazan**), vrijeme slanja, komentar i povezani termin. Gumb **Termin** prikazuje detalje termina, a gumb **Zahtjev** detalje zahtjeva.

![Klijentova tablica Zahtjevi za otkazivanje sa statusom, vremenom slanja, komentarom te gumbima Termin i Zahtjev (komentari su zamagljeni)](images/klijent-zahtjevi-otkazivanje.webp)

### 4.6 Treninzi

**Gdje:** **Treninzi → Treninzi**.

Ovdje su vaši **odrađeni** treninzi koje je trener upisao (planirani treninzi postaju vidljivi tek kad se označe kao odrađeni). Tablica prikazuje datum, naziv, broj vježbi i puls ako je zabilježen.

- Klik na ikonu detalja otvara trening: vježbe, serije (ponavljanja, težina, trajanje ili udaljenost), superserije i drop setove, napomenu trenera, **Vrijeme treninga** i **Puls** (najniži / prosjek / najviši).
- Puls se šalje iz mobilne aplikacije (Apple Health ili Health Connect) nakon treninga. Ako ga nema, stoji „Još nije poslan…“.

![Klijentov popis treninga sa stupcima Datum, Naziv, Vježbe i Puls te ikonom za detalje](images/klijent-treninzi.webp)

### 4.6a Trener kao klijent: kalendar i uvoz treninga

**Gdje:** prijava **Kao klijent (moji treninzi)**, pa **Treninzi**: na webu odmah, u mobilnoj aplikaciji (iPhone i Android) od sljedećeg izdanja (nakon iOS 1.24 i Android 1.52).

**Na webu:** iznad popisa treninga su gumb **Uvezi treninge** i izbor prikaza **Kalendar** / **Tablica**. Kalendar se otvara prvi; klik na dan ispod kalendara prikazuje treninge tog dana sa statusom (Odrađen, U tijeku, Planiran) i gumbom za detalj. **Tablica** je uobičajeni popis treninga sa stupcem **Stanje** i filtrom **Sva stanja**. Uvoz se otvara u prozoru s istim koracima kao u aplikaciji (predložak, odabir datoteke, rezultat uvoza).

Trener koji vodi i vlastite treninge vidi u svom klijentskom profilu više od običnog klijenta:

- **Planirani treninzi** – uz treninge u tijeku i odrađene treninge vidi i one koje je tek isplanirao.
- **Kalendar** – filtar koji se otvara prvi. Mjesečni prikaz kao u kalendaru na iPhoneu: tjedan počinje ponedjeljkom, današnji dan je u crvenom krugu, a u svakom danu piše do dva treninga (i „+n“ ako ih ima više).
  - Plavo su odrađeni treninzi i treninzi u tijeku, narančasto planirani, zeleno aktivnosti s drugih uređaja. Na webu je trening u tijeku samo obrubljen plavom crtom s točkom ispred naziva, a odrađeni je ispunjen.
  - Strelice ili povlačenje prstom mijenjaju mjesec, **Danas** vraća na današnji dan.
  - Dodir na dan ispod kalendara prikazuje treninge tog dana; dodir na trening otvara njegov detalj.

**Uvoz treninga iz Excela ili CSV-a**

1. U aplikaciji u filtru **Kalendar** dodirnite **Uvezi treninge** (na webu kliknite **Uvezi treninge** iznad popisa).
2. Prvi put dodirnite **Preuzmi predložak** i spremite Excel datoteku. Predložak ima tri lista: **Treninzi** (stupci s primjerima), **Upute** i **Vježbe** (nazivi svih vježbi iz biblioteke).
3. Ispunite predložak u Numbersu ili Excelu.
4. Dodirnite **Odaberi datoteku** i odaberite ispunjenu datoteku (.xlsx ili .csv).

Pravila predloška:

| Stupac | Obavezno | Opis |
|---|---|---|
| Datum | da | npr. 21.12.2026. |
| Vrijeme | ne | početak treninga; bez vremena trening je u 12:00 |
| Trening | da | naziv treninga |
| Vježba | da | naziv vježbe točno kao u listu **Vježbe** |
| Ponavljanja, Težina (kg), Trajanje (s ili min:s), Udaljenost (km) | ne | vrijednosti serije |
| Napomena | ne | napomena treninga |

- Jedan redak je jedna serija. Redci s istim datumom i nazivom treninga čine jedan trening; uzastopni redci iste vježbe su njezine serije.
- Treninzi s datumom prije današnjeg uvoze se kao odrađeni, a ostali kao planirani.
- Ako trening ima redak s greškom ili nepoznatu vježbu, cijeli trening se preskače. Nakon uvoza aplikacija prikaže koliko je treninga uvezeno, koliko nije te za svaki problem redak i razlog.
- Trening istog naziva na isti dan koji već postoji ne uvozi se ponovno, pa istu datoteku možete uvesti više puta bez dupliciranja.
- **Numbers** datoteku najprije izvezite: u Numbersu **Dijeli → Izvezi → Excel** (ili CSV), pa uvezite tu datoteku.

### 4.7 Napredak

**Gdje:** **Treninzi → Napredak**.

Grafovi vašeg napretka za odabrano razdoblje (**4 tjedna**, **3 mjeseca**, **6 mjeseci**, **1 godina**):

- **Napredak snage** – prosječna promjena procijenjenog maksimuma (1RM) po vježbi,
- **Najveća težina** – za odabranu vježbu (izbor pod **Vježba**),
- **Ukupno ponavljanja po treningu** i **Prosječno ponavljanja po seriji**,
- **Treninga tjedno** (s prosjekom),
- **Raspodjela po mišićnim skupinama** (noge, leđa, prsa, ramena, ruke, trup, ostalo),
- **Puls na treninzima** – prosjek i raspon po treningu.

Ako u razdoblju nema odrađenih treninga, stoji „U ovom razdoblju nema odrađenih treninga.“; za graf su potrebna barem dva podatka.

![Stranica Napredak s izborom razdoblja (4 tjedna, 3 mjeseca, 6 mjeseci, 1 godina) i grafovima Napredak snage, Najveća težina, Treninga tjedno i Raspodjela po mišićnim skupinama (snimljeno u prikazu trenera; klijent vidi iste grafove bez izbora klijenta)](images/napredak.webp)

### 4.8 Tjelesna mjerenja

**Gdje:** **Tjelesna mjerenja → Tjelesna mjerenja**.

Popis mjerenja koja je upisao trener: **Vrijeme mjerenja**, **Težina**, **Ramena**, **Prsa**, **Nadlaktica**, **Struk**, **Bedro**, **Listovi**, **Stražnjica**. Iznad tablice je graf **Napredak u težini** sa zadnjom težinom, promjenom od prvog mjerenja i brojem mjerenja (graf se prikazuje od dva mjerenja nadalje). Klijent mjerenja samo pregledava.

Mjera koja nije upisana (npr. gluteus, koji nije obavezan) u tablici se prikazuje kao „—“.

### 4.9 Vježbe

**Gdje:** **Vježbe → Vježbe**.

Knjižnica vježbi studija s nazivom, opisom, vrstom, primarnim i sekundarnim mišićima te videom. Kliknite **Pogledaj** za video vježbe. Zvjezdicom vježbu dodajete u **Favorite** (ako je ta mogućnost dostupna), a filter **Favoriti** prikazuje samo njih.

### 4.10 Chat s trenerom

**Gdje:** **Chat → Poruke** (broj pored stavke pokazuje nepročitane poruke).

1. Lijevo je popis **Razgovori**. Za prvi razgovor kliknite **Novi razgovor**, pod **Odaberi trenera** odaberite trenera i kliknite **Započni razgovor**.
2. Odaberite razgovor, upišite poruku u polje „Napiši poruku...“ i kliknite **Pošalji**.
3. Ikonom za sliku (**Pošalji sliku**) šaljete fotografiju (do 10 MB).
4. Starije poruke učitavate gumbom **Učitaj starije poruke**. Kod vlastitih poruka vidite **Poslano** / **Pročitano**.

Dodatne mogućnosti (gumb **Opcije** u zaglavlju razgovora):

- **Blokiraj chat** – nitko od vas neće moći slati poruke dok ne odblokirate chat; poruke ostaju spremljene. Vraćate ga s **Odblokiraj chat**.
- **Prijavi razgovor** – po želji upišite razlog i kliknite **Prijavi**. Administrator dobiva vaš razlog i zadnjih 50 poruka razgovora.

Napomene:

- Poruke se spremaju šifrirane.
- Ako trener isključi chat, vidjet ćete „Trener je isključio ovaj chat, nove poruke se ne mogu slati.“
- Trener vam u chatu može poslati vježbu s videom – kliknite **Pogledaj video**.

![Stranica Poruke: lijevo popis razgovora s gumbom Novi razgovor, desno poruke s trenerom grupirane po danu i polje Napiši poruku (izmišljeni primjer)](images/chat.webp)

---

## 5. Za trenere

Trener u izborniku vidi: **Početna**, **Chat**, **Termini** (Povijest termina, Ponavljajući termini – prema dozvolama), **Zahtjevi**, **Treninzi** (Treninzi, Napredak, Predlošci treninga, Osobni rekordi), **Tjelesna mjerenja**, **Klijenti** (Klijenti, FMS), **Vremenski termini**, **Korisnici → Sesije**, **Vježbe** (Vježbe, Vrste vježbi) i **Računi** (Predračuni).

### 5.1 Nadzorna ploča – Pregled dana

**Gdje:** **Početna → Nadzorna ploča**.

Na vrhu je **Pregled dana** s današnjim datumom i pločicama koje vode na pripadne kartice:

- **Današnji termini** – broj današnjih termina i koliko ih je preostalo. Kartica prikazuje vremensku crtu s klijentima, oznakama **Sada** i **Sljedeći**; poveznica **Svi** vodi na povijest termina.
- **Zahtjevi na čekanju** – zbroj zahtjeva koji čekaju vas („Čeka vas“ / „Ništa ne čeka“), razdvojeno na **Zahtjevi za termine**, **Zahtjevi za otkazivanje** i **Zahtjevi za pridruživanje** (klik vodi na pripadnu stranicu).
- **Krediti pri kraju** – klijenti s 1 kreditom ili manje.
- **Neaktivni klijenti** – klijenti bez treninga dulje od odabranog broja dana (7, 14, 30 ili 60).
- **Mjesečni pregledi** – koliko je reviewa za tekući mjesec napisano, rok (zadnji dan mjeseca), preostali dani i popis klijenata kojima review još nedostaje. Pločica je istaknuta kad je do roka 7 dana ili manje.

Ispod pregleda su:

- **Generiraj raspored za idući tjedan** – vidi 5.6.
- **Novi termin** – brzo dodavanje termina (vidi 5.4).
- **Tjedni raspored termina** – kalendar tjedna s vašim terminima (vrijeme, vrsta, klijenti). Na budućem odobrenom terminu gumb **Otkaži** otvara pitanje **Otkazati termin?** s danom, vremenom i klijentima. Tek **Otkaži termin** otkazuje termin (svakom klijentu vraća se kredit i dobiva obavijest); **Odustani** ostavlja termin. Ako otkazivanje ne uspije, pojavi se poruka **Termin nije otkazan**.
- **Zahtjevi na čekanju** – tablica s gumbima **Odobri** i **Odbij**.

![Nadzorna ploča trenera: Pregled dana s pločicama, kartice Današnji termini, Zahtjevi na čekanju, Krediti pri kraju, Neaktivni klijenti i Mjesečni pregledi te Tjedni raspored termina (imena klijenata su zamagljena)](images/trener-nadzorna-ploca.webp)

### 5.2 Klijenti

**Gdje:** **Klijenti → Klijenti**.

Tablica klijenata sa stupcima **Ime**, **Plan** (Private coaching, Online coaching, Membership plan), **Krediti**, **Zadnje povećanje kredita** i **Status**. Filter **Svi planovi** prikazuje klijente samo jednog plana. Kod klijenata private coachinga oznaka **Pravila** / **Pravila nisu prihvaćena** pokazuje jesu li prihvatili Pravila suradnje (prelazak mišem prikazuje verziju i datum).

**Dodavanje klijenta:**

1. Kliknite **Novi klijent**.
2. Upišite **Ime**, **Prezime**, **Email**, **Broj telefona**, **Krediti** i odaberite **Plan**.
3. (Administrator dodatno bira **Treneri**; trenerov novi klijent automatski je njegov.)
4. Kliknite **Spremi**.

Klijent dobiva e-mail s poveznicom za postavljanje lozinke (vrijedi 72 sata); korisničko ime mu je e-mail.

**Dopuna kredita:** kliknite **olovku** kod klijenta, promijenite **Krediti** i kliknite **Spremi**. Datum se bilježi u **Zadnje povećanje kredita**.

**Ostale radnje u retku:**

- **i** – detalji klijenta,
- **zastavica** – **Cilj i plan** klijenta (vidi 5.3),
- **knjiga** – **Mjesečni review** (vidi 5.3),
- **olovka** – uređivanje podataka,
- **omotnica** – **Ponovno pošalji pristupne podatke**: klijent dobiva novi e-mail s poveznicom za postavljanje lozinke (vrijedi 72 sata), npr. kad je prva poveznica istekla ili je e-mail izgubljen. Nakon potvrde **Pošalji** prikazuje se poruka da se mail šalje. Dosadašnja lozinka vrijedi dok je klijent ne promijeni,
- **kanta** – deaktivacija klijenta (uz potvrdu). Deaktivirani klijent odmah je odjavljen sa svih uređaja i više se ne može prijaviti u aplikaciju, na web ni u webshop. Deaktivacija se u aplikaciji ne može poništiti.

> Napomena: demo klijenti (račun s „demo“ u korisničkom imenu, za recenzente App Storea i Google Playa) ne prikazuju se u popisu klijenata ni u odabiru klijenta za trening ili termin i ne mogu se odabrati. Vidi 6.4a.

![Tablica Klijenti s gumbom Novi klijent, filtrom planova, stupcima Ime, Plan s oznakom „Pravila nisu prihvaćena“, Krediti i Status te gumbima radnji (imena su zamagljena)](images/trener-klijenti.webp)

### 5.3 Cilj i plan te mjesečni review

**Cilj i plan** (ikona zastavice kod klijenta):

1. Ispunite **Cilj**, **Aktualni blok (ovaj mjesec)**, **Fokus**, **Sljedeća procjena** i **Datum sljedeće procjene**.
2. Po želji označite **Pošalji obavijest klijentu**.
3. Kliknite **Spremi**. Klijent to vidi na svojoj nadzornoj ploči kao **Moj cilj i plan**.

**Mjesečni review** (ikona knjige kod klijenta):

1. Odaberite **Mjesec** i **Godina**.
2. U polje („Kako je prošao klijentov mjesec?“, do 4000 znakova) upišite osvrt. Ako review za taj mjesec već postoji, otvara se za uređivanje.
3. Po želji označite **Pošalji obavijest klijentu** i kliknite **Spremi**.
4. Ispod su **Napisani reviewi** – olovkom ih uređujete, kantom brišete.

Trener piše review na kraju svakog mjeseca; napredak pisanja pratite na **Pregledu dana** (pločica **Mjesečni pregledi**).

### 5.4 Termini

**Povijest termina** (**Termini → Povijest termina**) – tablica svih termina s **Vrijeme početka**, **Vrijeme završetka**, **Klijenti**, **Vrsta** i **Status**. Gumb **Novi termin** dodaje termin.

**Dodavanje termina (trener):**

1. Kliknite **Novi termin** (na nadzornoj ploči ili u povijesti termina).
2. Odaberite **Dan** (od danas nadalje, bez nedjelje).
3. Odaberite **Vremenski termin**, **Vrsta** i jednog ili više klijenata pod **Klijenti**.
4. Kliknite **Spremi**.

Termin koji kreira trener odmah je **odobren**, a svakom klijentu skida se jedan kredit. Klijent bez kredita ne može se dodati. Ako u tom vremenskom terminu već postoji termin, novi klijenti se dodaju u postojeći (bez dvostrukog naplaćivanja).

![Povijest termina s gumbom Novi termin i stupcima Vrijeme početka, Vrijeme završetka, Klijenti, Vrsta i Status (imena su zamagljena)](images/trener-povijest-termina.webp)

### 5.5 Zahtjevi klijenata

**Gdje:** izbornik **Zahtjevi**.

- **Zahtjevi za termine** – termini koje su klijenti rezervirali i čekaju odobrenje. **Odobri** potvrđuje termin (skida se kredit), **Odbij** ga odbija.
- **Zahtjevi za otkazivanje** – **Odobri** otkazuje termin i vraća kredit klijentima; **Odbij** ostavlja termin.
- **Zahtjevi za pridruživanje** – **Odobri** dodaje klijenta u postojeći termin (skida se kredit); **Odbij** odbija zahtjev.

**Odobri** i **Odbij** (ovdje i u **Zahtjevima na čekanju** na nadzornoj ploči) prvo otvaraju potvrdu s klijentom, vremenom termina i onim što se događa (npr. **Odobriti zahtjev?** – „Otkazuje se cijeli termin, za sve klijente u njemu, i svakome se vraća kredit ako mu je bio skinut.”). Fokus je na **Odustani**, pa Enter ne potvrđuje. Dok zahtjev traje, gumbi su onemogućeni; ako ne uspije, pojavi se poruka (npr. **Zahtjev nije odobren**) i popis se osvježi.

Gumbi **Termin** i **Zahtjev** otvaraju detalje, a stupac **Komentar** prikazuje objašnjenje klijenta. Klijenti o odluci dobivaju obavijest/e-mail.

> Napomena: odluka o zahtjevu za otkazivanje ili pridruživanje je konačna. Odbijeni zahtjev za pridruživanje ne može se naknadno odobriti (klijent šalje novi zahtjev), a isti zahtjev za pridruživanje odobren dvaput upiše klijenta samo jednom. Odobreni zahtjev (termin je već otkazan i kredit vraćen) više se ne može odbiti, a zahtjev koji je u međuvremenu riješio netko drugi (npr. drugi trener ili ista stranica otvorena u drugoj kartici) ne mijenja se ponovno. U tom slučaju klik na **Odobri** ili **Odbij** ne mijenja ništa, a aplikacija javi **Zahtjev nije odobren** odnosno **Zahtjev nije odbijen** s objašnjenjem **Ovaj zapis je već promijenjen.** – osvježite stranicu da vidite stvarni status zahtjeva.

![Tablica Zahtjevi za otkazivanje sa statusima Odobren i Odbijen te gumbima Termin i Zahtjev; gumbi Odobri i Odbij prikazuju se samo kod zahtjeva na čekanju (pošiljatelji i komentari su zamagljeni)](images/trener-zahtjevi-otkazivanje.webp)

### 5.6 Vremenski termini

**Gdje:** **Vremenski termini → Vremenski termini**.

Vremenski termini su vaši stalni „prozori“ u tjednu (npr. utorak 17:00–18:15) u kojima klijenti mogu rezervirati termin.

**Dodavanje:**

1. Kliknite **Novi vremenski termin**.
2. Odaberite **Dan**, **Vrijeme početka** i **Vrijeme završetka**.
3. Kliknite **Spremi**.

**Aktivnost:** ikonom **oka** u retku termin uključujete ili isključujete (**Aktivno** / **Neaktivno**), uz potvrdu. Neaktivni termini se ne nude pri rezervaciji. Termine ne brišete, nego ih deaktivirate.

![Popis vremenskih termina s gumbom Novi vremenski termin i stupcima vrijeme, Dan i Status](images/trener-vremenski-termini.webp)

### 5.7 Ponavljajući termini i tjedni raspored

**Gdje:** **Termini → Ponavljajući termini**.

Ponavljajući (fiksni) termini su klijenti koji svaki tjedan dolaze u isto vrijeme. Iz njih se generira raspored za idući tjedan.

Prikaz se bira između **Kalendar** (po danima u tjednu; „Nema fiksnih termina“ za prazne dane) i **Tablica** (Vrijeme, Klijenti, Vrsta, Status).

**Dodavanje ponavljajućeg termina:**

1. Kliknite **Novi ponavljajući termin**.
2. Odaberite **Vremenski termin**, **Vrsta** i **Klijenti**.
3. Kliknite **Spremi**.

Uređivanje: klik na termin u kalendaru ili olovka u tablici. Gumb za aktivnost u tablici uključuje/isključuje ponavljajući termin (**Aktivno** / **Neaktivno**).

**Generiranje rasporeda za idući tjedan:**

1. Na **Nadzornoj ploči** kliknite **Generiraj raspored za idući tjedan**.
2. Otvara se pregled **Generirati raspored za idući tjedan?**: svaki termin sljedećih sedam dana s danom, vremenom, vrstom i klijentima, broj termina i koliko se kredita skida. Klijenti bez kredita navedeni su pod **Bez kredita, preskače se**, a termin u čije vrijeme već postoji drugi termin s **Ne radi se**. Neaktivni ponavljajući termini se ne generiraju.
3. Kliknite **Generiraj termine (N)** (**Odustani** ne radi ništa). Aplikacija stvara upravo termine iz pregleda i javlja „Napravljeno termina: N.“ Ako nema nijednog termina za izradu, gumb je isključen, a ako ih u međuvremenu nije napravljen nijedan, javlja **Nema novih termina**.
4. Svakom klijentu skida se jedan kredit po terminu; klijenti dobivaju obavijest i podsjetnik.

> Napomena: raspored se ne generira sam – kliknite gumb jednom tjedno. Prije toga provjerite kredite klijenata (pločica **Krediti pri kraju**), jer klijent bez kredita ne može dobiti termin.

![Ponavljajući termini u prikazu Kalendar: stupci od ponedjeljka do nedjelje s fiksnim terminima, gumb Novi ponavljajući termin i prekidač Kalendar / Tablica (imena su zamagljena)](images/trener-ponavljajuci-termini.webp)

### 5.8 Treninzi

**Gdje:** **Treninzi → Treninzi**.

Tablica treninga s **Datum**, **Klijent**, **Naziv**, **Vježbe**, **Puls** i **Stanje**. Stanje je jedno od tri: **Planiran** (narančasto, ikona kalendara), **U tijeku** s trajanjem, npr. „U tijeku · 23 min“ (plavo, ikona štoperice) i **Odrađen** (zeleno, kvačica). Izbornik **Sva stanja** prikazuje samo treninge jednog stanja.

**Novi trening:**

1. Kliknite **Novi trening**.
2. Odaberite **Klijent**, **Datum** i upišite **Naziv** (npr. „Gornji dio tijela A“) te po želji **Napomena**.
3. Po želji pod **Iz predloška** odaberite predložak – vježbe se popunjavaju iz njega (postojeće vježbe se zamjenjuju, uz potvrdu).
4. Kliknite **Dodaj vježbu**, pod **Vježba** potražite vježbu. Ako je nema, odaberite **Dodajte novu vježbu „…“** – vježba se odmah dodaje u knjižnicu (opis i video uredite kasnije u **Vježbe**).
5. Za svaku vježbu unesite serije: **Ponavljanja** i **Težina (kg)**; za vježbe na vrijeme **Trajanje** (npr. 45 ili 1:30); za vježbe na udaljenost **Udaljenost (m)** i trajanje (pace se računa sam).
6. Korisne opcije:
   - **Dodaj seriju** / **Ukloni seriju**,
   - **Drop set** – ista vježba odmah nakon serije s manjom težinom,
   - **Dodaj superseriju** – sljedeća vježba radi se u superseriji s prethodnom,
   - **Prošli put** / **Preuzmi ove serije** – prikaz i preuzimanje serija s klijentovog prošlog treninga te vježbe,
   - strelice mijenjaju redoslijed vježbi.
7. Označite **Odrađen** ako je trening već odrađen; po želji **Pošalji obavijest klijentu**.
8. Kliknite **Spremi**.

**Promjena stanja** (gumb u retku, ovisno o stanju; klijent vidi trening tek kad je odrađen ili u tijeku):

- **Označi kao odrađen** (kvačica, kod planiranog treninga) – odmah, a na dnu se 8 sekundi prikazuje poruka s gumbom **Poništi** koji vraća trening u planirane.
- **Završi trening** (kod treninga u tijeku) – pita **Završiti trening koji traje?**; vrijeme završetka je sada. Kod treninga iz sesije završava samo taj trening, ostali u sesiji nastavljaju. Ako je trening počeo prije više od 6 sati, označava se odrađenim bez vremena završetka. I ovdje se pojavi **Poništi**.
- **Vrati u planirane** (strelica, kod odrađenog treninga) – bez vremena i pulsa odmah, uz **Poništi**. Ako trening ima vrijeme ili puls, aplikacija prvo pita **Vratiti u planirane?**, jer se vrijeme i puls brišu i ne mogu se vratiti.

**Ostale radnje u retku:** detalji, uređivanje, **Kopiraj trening** (novi trening s istim vježbama), **Spremi kao predložak** i brisanje.

**Krediti pri spremanju treninga:** novi trening klijentu private coachinga sam skida **1 kredit** – nakon upisa treninga više ne treba ručno smanjivati kredite na profilu klijenta. Uz poruku o spremanju pojavi se poruka **Krediti**:

- „Klijentu je skinut 1 kredit (ostalo: N).“
- „Kredit nije skinut: klijent je tog dana imao odobren termin.“ – kredit je skinut pri odobravanju termina, pa se trening istog dana ne naplaćuje još jednom.
- „Kredit nije skinut: tog dana je već skinut za drugi trening.“ – najviše jedan kredit po klijentu na dan.
- „Klijent nema kredita: trening je spremljen, kredit nije skinut.“ (upozorenje) – krediti nikad ne idu u minus; nadoplatite kredite (poglavlje 5.2).

Brisanje treninga koji je skinuo kredit vraća taj kredit („Klijentu je vraćen 1 kredit.“). Izmjena postojećeg treninga (i datuma) ne mijenja kredite. Klijenti online coachinga i membershipa te trener kao klijent nemaju kredite pa se kod njih ništa ne skida, kao ni kod uvoza treninga iz datoteke i treninga s drugih uređaja. Termin koji se odobri tek nakon upisanog treninga istog dana naplaćuje se zasebno. Treninzi spremljeni prije 29. 12. 2026. nisu skidali kredit, pa ih brisanje ne vraća. Mobilne aplikacije poruku o kreditu prikazuju od sljedećih izdanja, a kredit skida i trening spremljen iz njih.

**Potpis treninga:** u detaljima treninga (ikona oka) ispod datuma i klijenta piše tko je trening **Napravio**, **Pokrenuo**, **Završio** i **Označio odrađenim**, s ulogom (npr. „Ivan Horvat (trener)“). Prikazuju se samo koraci koji su se dogodili; treninzi od prije 23. 12. 2026. nemaju potpis za pokretanje, završetak i označavanje. Klijenti vide imena trenera, a administratore studija kao **Studio**. Trening koji nije spremio trener nego administrator ili superadmin u tablici ima crvenu oznaku **Nije spremio trener** – provjerite je li točan.

![Trenerov popis treninga s gumbom Novi trening, filtrom Sva stanja, stupcima Datum, Klijent, Naziv, Vježbe, Puls i Stanje (Planiran, U tijeku, Odrađen) te gumbima radnji i porukom s gumbom Poništi (izmišljeni primjer)](images/trener-treninzi.webp)

![Prozor Dodaj novi trening s izborom predloška, klijenta, datuma i naziva te jednom vježbom sa serijom, gumbima Dodaj superseriju, Drop set, Dodaj seriju i Dodaj vježbu](images/trener-novi-trening.webp)

### 5.9 Predlošci treninga

**Gdje:** **Treninzi → Predlošci treninga**.

Predlošci su gotovi treninzi koje ponovno koristite.

- **Novi predložak** – isti obrazac kao trening, bez klijenta i datuma.
- **Spremi kao predložak** – iz postojećeg treninga (u tablici treninga).
- **Dodijeli klijentima**:
  1. Kod predloška kliknite **Dodijeli klijentima**.
  2. Odaberite **Datum** i **Klijenti**, po želji **Pošalji obavijest klijentu**.
  3. Potvrdite. Svaki klijent dobiva planirani trening iz predloška („Kreirano treninga: N.“). Klijent ga vidi kad se označi kao odrađen.

Predloške može uređivati i brisati njihov autor (stupac **Autor**).

### 5.10 Napredak i osobni rekordi klijenata

- **Treninzi → Napredak** – isti grafovi kao kod klijenta (vidi 4.7), uz izbor klijenta pod **Klijent**.
- **Treninzi → Osobni rekordi** – pod **Odaberite klijenta** izaberite klijenta. Po vježbi se prikazuju **Najveća težina**, **Procijenjeni 1RM**, **Najdulje trajanje**, **Udaljenost / pace** i **Zadnji rekord**; oznaka **Novo** označava nedavni rekord, a **Povijest rekorda** prikazuje sve. Rekordi se računaju automatski iz odrađenih treninga.

### 5.11 Tjelesna mjerenja

**Gdje:** **Tjelesna mjerenja → Tjelesna mjerenja**.

1. Kliknite **Novo tjelesno mjerenje**.
2. Odaberite klijenta i unesite **Težina**, **Ramena**, **Prsa**, **Nadlaktica**, **Struk**, **Bedro**, **Listovi**, **Stražnjica** te **Visina** (visina se unosi samo prvi put, kasnije se preuzima iz prethodnog mjerenja).
3. Po želji **Pošalji obavijest klijentu**, zatim **Spremi**.

Mjerenja možete pregledati, urediti i deaktivirati; graf **Napredak u težini** prikazuje se iznad tablice.

![Tjelesna mjerenja: graf Napredak u težini sa zadnjom težinom, promjenom i brojem mjerenja te tablica mjerenja po klijentima (imena su zamagljena)](images/tjelesna-mjerenja.webp)

### 5.12 FMS (funkcionalni pokretni pregled)

**Gdje:** **Klijenti → FMS**.

1. Kliknite **Novi funkcionalni pokretni pregled**.
2. Odaberite klijenta i unesite ocjene: **Duboki čučanj**, **Korak preko prepreke**, **Iskorak u liniji**, **Pokretljivost ramena**, **Aktivno podizanje ispružene noge**, **Stabilnost trupa - sklek**, **Rotacijska stabilnost**, **X test** i po želji **Opis**.
3. Kliknite **Spremi**.

Pregledi se u tablici mogu otvoriti, urediti i deaktivirati.

### 5.13 Vježbe i vrste vježbi

**Vježbe** (**Vježbe → Vježbe**):

1. Kliknite **Nova vježba**.
2. Upišite **Naziv (hrvatski)** (obavezno, do 60 znakova), **Naziv (engleski)**, **Opis (hrvatski)** (obavezno) i **Opis (engleski)**.
3. Odaberite **Vrste vježbi**, **Primarni mišići** i **Sekundarni mišići** (mišić može biti samo u jednom popisu).
4. Po potrebi označite **Mjeri se trajanje** (npr. plank) ili pod **Udaljenost i pace** odaberite način (min/km, 500 m, km/h).
5. Upišite **YouTube poveznica videa** i po želji **Poveznica sličice** (prazno = sličica s YouTubea).
6. Kliknite **Spremi**.

Uvoz više vježbi odjednom: **Preuzmi predložak za uvoz**, ispunite Excel, zatim **Uvezi iz Excela**. Uvoz se odvija u pozadini, a rezultat (i popis neuspjelih redaka) stiže na e-mail.

**Vrste vježbi** (**Vježbe → Vrste vježbi**) – popis svih vrsta s brojem vježbi. **Nova vrsta** dodaje vrstu, olovka je preimenuje (novi naziv vrijedi na svim vježbama), kanta je briše (vrsta se miče sa svih vježbi, vježbe ostaju).

### 5.14 Chat s klijentima

**Gdje:** **Chat → Poruke**.

Rad je isti kao kod klijenta (vidi 4.10), uz razlike:

- **Novi razgovor** → **Odaberi klijenta** → **Započni razgovor**.
- Prekidač **Chat uključen** – kad ga isključite, klijent ne vidi i ne može koristiti chat; poruke ostaju spremljene. Ako je klijent blokirao chat, ne možete ga uključiti dok ga klijent ne odblokira.
- **Podijeli vježbu** – odaberite vježbu iz knjižnice (**Odaberi vježbu**), po želji dodajte **Napomena (nije obavezno)** i pošaljite; klijent dobiva vježbu s videom.
- **Prijavi razgovor** – dostupno i treneru.

### 5.15 Sesije klijenata

**Gdje:** **Korisnici → Sesije**.

Trener vidi prijave svojih klijenata: **Zadnja prijava**, **Uređaj** (web ili mobilna aplikacija), **Broj prijava**. Klik otvara **Povijest prijava** (vrijeme, IP adresa, „Zapamti me“, status – npr. **Promijenjena lozinka** kad je korisnik odjavljen jer je postavio novu lozinku). Gumb **Ukini sesiju** odjavljuje uređaj korisnika pri sljedećem zahtjevu – korisno npr. kod izgubljenog mobitela.

### 5.16 Predračuni

**Gdje:** **Računi → Predračuni**.

Predračun je ponuda za plaćanje Private ili Online coachinga koju klijentu šaljete kao PDF. **Predračun nije fiskalizirani račun** – to piše i na vrhu stranice („Predračuni nisu fiskalizirani: fiskalizirani račun izdaje se nakon uplate.“). Nakon uplate fiskalizirani račun izdajete izvan aplikacije, u programu e-računi (vidi 6.14); izdavanje fiskaliziranih računa u aplikaciji **još nije dostupno**.

Trener vidi i izrađuje predračune **samo za svoje klijente**.

![Popis predračuna s gumbom Novi predračun, filterima Svi planovi i Svi klijenti te predračunima sa statusom Storniran i Plaćen (klijenti su zamagljeni)](images/trener-predracuni.webp)

**Popis predračuna** – tablica prikazuje **Broj**, **Klijent** (s e-mailom), **Plan**, **Izdan** (s rokom plaćanja), **Ukupno** i status: **Nije poslan**, **Poslan** (uz datum i vrijeme slanja), **Plaćen** ili **Storniran**. Popis sužavate filterima **Svi planovi** i **Svi klijenti**.

Broj predračuna ima oblik *redni broj/poslovni prostor/naplatni uređaj* (npr. 12/PP1/1). Oznaka PP1 razlikuje predračune od fiskaliziranih računa, koji se izdaju u programu e-računi s oznakama 1/1 (vidi 6.14). Redni broj kreće od 1 svake godine, a dodjeljuje se tek pri spremanju. Broj storniranog predračuna ne koristi se ponovno.

**Novi predračun:**

1. Kliknite **Novi predračun**.
2. Odaberite klijenta (**Odaberi klijenta**). **Plan** se postavlja prema planu klijenta; po potrebi ga promijenite (**Private coaching** ili **Online coaching**). Za **Membership plan** stavke se biraju iz gotovih proizvoda (vidi 6.13, „Membership predračun“).
3. Po želji upišite **Adresa klijenta (neobavezno)** i promijenite **Rok plaćanja (dana)** (zadano 8).
4. Pod **Stavke** upišite opis (npr. „Online coaching, siječanj“), **Kol.** i **Cijena**. **Dodaj stavku** dodaje novi red, a kanta (**Ukloni stavku**) ga briše. Iznos svake stavke i **Ukupno** računaju se sami.
5. Po želji upišite **Napomena (neobavezno)** – ispisuje se na PDF-u.
6. Kliknite **Izradi**. Pojavljuje se poruka „Predračun … je izrađen.“

![Prozor Novi predračun s izborom klijenta i plana, adresom, rokom plaćanja, stavkama, napomenom i gumbom Izradi](images/trener-novi-predracun.webp)

Izrađeni predračun klijent još nije dobio – PDF dobiva tek kad ga pošaljete.

**Radnje na predračunu** (gumbi u zadnjem stupcu):

- **Preuzmi PDF** – preuzima predračun kao PDF (s podacima obrta, stavkama, rokom i podacima za plaćanje).
- **Pošalji klijentu** – aplikacija pita „Poslati predračun … kao PDF na *e-mail klijenta*?“. Provjerite adresu i potvrdite; klijent dobiva e-mail s PDF-om u privitku, a status postaje **Poslan**. Ako je predračun već poslan, aplikacija pita želite li ga poslati ponovno. Ako slanje ne uspije, status se ne mijenja – pokušajte ponovno kasnije.
- **Označi plaćenim** – kad klijent uplati. Nakon toga izdajte fiskalizirani račun u e-računima (vidi 6.14).
- **Storniraj** – poništava predračun (npr. pogrešan iznos); njegov broj se više ne koristi. Umjesto njega izradite novi predračun.

Plaćeni predračun više se ne može stornirati ni ponovno označiti plaćenim, a stornirani se ne može poslati ni označiti plaćenim. PDF se može preuzeti uvijek; stornirani PDF ima oznaku **STORNIRANO**.

---

## 6. Za administratore

Administrator studija (super administrator) vidi sve stavke izbornika, uključujući **Administratori**, **Treneri**, **Termini → Vrste termina / Lokacije termina**, **Korisnici**, **Računi → Membership proizvodi** i **Webshop**. Na **Nadzornoj ploči** također vidi **Pregled dana** (vidi 5.1). Neke stavke ovise o dozvolama uloge (vidi 6.5).

### 6.1 Administratori

**Gdje:** **Administratori → Administratori**.

1. Kliknite **Novi administrator**.
2. Odaberite postojeći **Korisnik** (korisnički račun, vidi 6.4) i upišite **Ime** i **Prezime**.
3. Kliknite **Spremi**.

Tablica prikazuje **Ime**, **Kreirano**, **Zadnje promjene** i **Status**; administratore možete pregledati, urediti i deaktivirati.

### 6.2 Klijenti (administrator)

Administrator upravlja klijentima kao trener (vidi 5.2), a pri dodavanju i uređivanju klijenta dodatno bira **Treneri**. Tako se **samostalno registriranom klijentu dodjeljuje trener**:

1. Otvorite **Klijenti → Klijenti** i pronađite novog klijenta (studio je o registraciji dobio e-mail).
2. Kliknite **olovku**.
3. Pod **Treneri** odaberite trenera, po potrebi postavite **Plan** i **Krediti**.
4. Kliknite **Spremi**. Klijentu nestaje kartica „Tvoj račun čeka dodjelu trenera“ i dostupni su mu termini, treninzi i chat.

### 6.3 Treneri

**Gdje:** **Treneri → Treneri**.

1. Kliknite **Novi trener**.
2. Upišite **Ime**, **Prezime**, **Email**, **Broj telefona** i po želji odaberite **Klijenti** koje trener vodi.
3. Kliknite **Spremi**.

Trener dobiva e-mail s poveznicom za postavljanje lozinke (72 sata). Uređivanjem trenera mijenjate i popis njegovih klijenata. **Omotnicom** (**Ponovno pošalji pristupne podatke**, samo kod aktivnih trenera) trener dobiva novi e-mail s poveznicom za postavljanje lozinke (72 sata), npr. kad je prva istekla ili je e-mail izgubljen. Kantom trenera deaktivirate.

![Tablica Treneri s gumbom Novi trener i stupcima Ime, Kreirano, Zadnje promjene i Status (ime je zamagljeno)](images/admin-treneri.webp)

### 6.4 Korisnici

**Gdje:** **Korisnici → Korisnici**.

Svi korisnički računi (klijenti, treneri, administratori) sa stupcima **Korisničko ime**, **Kreirano**, **Zadnje promjene**, **Status**.

1. **Novi korisnik** – upišite **Korisničko ime**, **Email**, **Lozinka**, **Potvrdi lozinku** i odaberite **Uloge**.
2. Kliknite **Spremi**.

Postojećim korisnicima mijenjate podatke i uloge (olovka) ili ih deaktivirate (kanta). Deaktivirani korisnik (i deaktivirani trener na stranici **Treneri**) odmah je odjavljen sa svih uređaja i više se ne može prijaviti. Deaktivacija se u aplikaciji ne može poništiti, a vlastiti račun ne možete deaktivirati.

> Napomena: klijente i trenere najlakše je dodavati preko stranica **Klijenti** i **Treneri** – tada se račun stvara automatski i korisnik dobiva e-mail za lozinku.

### 6.4a Demo računi (recenzenti App Storea i Google Playa)

Za Appleove i Googleove recenzente postoje demo trener i demo klijent. **Demo račun je svaki račun čije korisničko ime sadrži „demo“** (npr. `demo.trener`, `demo.klijent`), bez obzira na velika i mala slova.

Demo računi odvojeni su od stvarnog rada studija, na webu i u mobilnim aplikacijama:

- Treneri i administratori **ne vide** demo klijente u popisima klijenata i **ne mogu ih odabrati** za trening, termin, mjerenje ni ostalo.
- Demo trener vidi i bira **samo** demo klijente, pa recenzent ne može ništa upisati stvarnim klijentima.
- Samo **superadmin** vidi sve klijente, pa i demo, da može upravljati demo računima.
- Demo klijent može se dodijeliti samo demo treneru, a termini i ponavljajući termini ne mogu miješati demo i stvarne račune (spremanje javlja grešku).

**Postavljanje demo računa** (superadmin):

1. Na stranici **Klijenti** napravite klijenta, a na stranici **Treneri** trenera. Korisničko ime im je e-mail, pa upišite e-mail koji sadrži „demo“ (npr. `demo.klijent@…`), ili korisničko ime poslije promijenite na stranici **Korisnici**.
2. Demo klijenta dodijelite demo treneru (uređivanjem trenera ili klijenta).
3. Da bi recenzent mogao isprobati rezervaciju termina, demo treneru dodijelite vremenske termine (vidi 5.6).
4. Podatke za prijavu demo računa upišite u App Store Connect i Google Play Console (podaci za recenziju aplikacije), a ne podatke superadmina.

> Pazite da stvarni klijenti i treneri nemaju „demo“ u korisničkom imenu ni u e-mailu kojim su prijavljeni (npr. adresa tvrtke s „demo“ u nazivu), inače ih aplikacija skriva kao demo račune.

### 6.5 Korisničke uloge i dozvole

**Gdje:** **Korisnici → Korisničke uloge**.

Uloga određuje što korisnik smije raditi.

1. **Nova uloga** – upišite **Ime** i **Opis**.
2. Pod **Dozvole** označite dozvole (npr. pregled termina, ponavljajućih termina, klijenata, mjerenja, FMS-a).
3. Pod **Korisnici** po želji dodajte korisnike s tom ulogom.
4. Kliknite **Spremi**.

> Napomena: mijenjajte dozvole oprezno – o njima ovise stavke izbornika i radnje trenera i klijenata. Promjene vrijede od sljedeće prijave korisnika.

### 6.6 Vrste i lokacije termina

**Vrste termina** (**Termini → Vrste termina**) – npr. individualni trening, procjena. **Nova vrsta termina** → **Ime** → **Spremi**. Olovkom ih uređujete.

**Lokacije termina** (**Termini → Lokacije termina**):

1. Kliknite **Nova lokacija**.
2. Upišite **Ime**, **Adresa**, **Zemljopisna širina** i **Zemljopisna dužina** (u polje širine možete zalijepiti koordinate kopirane iz Google Mapsa, npr. „45.352688, 14.416438“) te po želji **Google Maps poveznica**.
3. Kliknite **Spremi**.

U tablici su poveznice **Otvori u Google Mapsu** i **Navigacija**.

### 6.7 Ponavljajući termini i vremenski termini (administrator)

Administrator na stranicama **Ponavljajući termini** i **Vremenski termini** radi isto što i trener (5.6 i 5.7), ali u obrascu dodatno bira trenera (**Trener** / **Treneri**). U kalendaru ponavljajućih termina prikazuje se i ime trenera.

U popisu **Vremenski termini** administrator vidi sve termine studija. Status **Aktivno** znači da termin nudi barem jedan trener, a **Neaktivno** da ga nijedan trener ne nudi. Aktivnost uključuje i isključuje svaki trener za sebe, pa administrator u tom popisu nema gumb s ikonom oka.

### 6.8 Sesije i tokeni uređaja

- **Korisnici → Sesije** – prijave svih korisnika (kao u 5.15), s mogućnošću **Ukini sesiju**.
- **Korisnici → Tokeni uređaja** – mobilni uređaji registrirani za obavijesti: korisnik, **Platforma**, **Verzija aplikacije**, **Broj builda**, **Verzija OS-a**, **Model uređaja**. Korisno kad klijent ne prima obavijesti na mobitel.

### 6.9 Pozadinski poslovi

**Gdje:** **Korisnici → Pozadinski poslovi**.

Otvara u novoj kartici preglednika nadzornu ploču pozadinskih poslova (slanje e-mailova, obavijesti, podsjetnika, uvoz vježbi). Ovdje se vidi je li neki posao zapeo ili nije uspio. Ako preglednik blokira novu karticu, dopustite skočne prozore za aplikaciju.

### 6.10 Povijest promjena

**Gdje:** **Korisnici → Povijest promjena** (samo super administrator).

Zapis svih promjena podataka: **Vrijeme**, **Korisnik** (ili **Sustav**), **Radnja** (**Kreirano**, **Izmijenjeno**, **Obrisano**, **Vraćeno**), **Stavka** (klijent, termin, trening…) i **Promijenjena polja** sa starom i novom vrijednošću.

- Filtri: **Svi korisnici**, **Sve stavke**, **Sve radnje**, **Razdoblje** i pretraživanje po nazivu ili vrijednosti.
- **Prikaži cijelu povijest ove stavke** – sve promjene jednog zapisa.

Korisno kad treba utvrditi tko je i kada promijenio npr. kredite klijenta.

### 6.11 Zapisnici

**Gdje:** **Korisnici → Zapisnici**.

Tehnički zapisi rada poslužitelja, namijenjeni rješavanju grešaka. Odaberite dan (**Odaberite dan**) i razinu (**Greške**, **Greške i upozorenja**, **Zahtjevi**, **Sve**). **Greške po uzroku** grupiraju iste greške (prva i zadnja pojava). Klik na zapis otvara detalje, a **Kopiraj** kopira ih za slanje podršci.

### 6.12 Webshop

Webshop (shop.apex-performance.fit) vodi se iz izbornika **Webshop**, vidljivog samo administratorima.

![Popis proizvoda u webshopu s gumbom Novi proizvod, tražilicom te stupcima Ime, Kategorija, Cijena, Zaliha i U shopu](images/admin-webshop-proizvodi.webp)

#### Proizvodi

**Gdje:** **Webshop → Proizvodi**.

1. Kliknite **Novi proizvod**.
2. Upišite naziv, **Kategorija** (npr. Majice), **Cijena**, **Opis**, po želji **Adresa u shopu** (prazno = iz naziva) i **Redoslijed**.
3. Odaberite **Za** (Sve (oprema), Žene, Muškarci, Unisex).
4. Pod **Veličine i boje** kliknite **Dodaj** za svaku kombinaciju (**Veličina**, **Boja**, **Zaliha**). Proizvod bez veličina i boja ima jedan red s praznim poljima.
5. Upišite **Ključne riječi** po skupinama (Materijal, Kolekcija, Aktivnost, Sezona, Ostale ključne riječi) – kupci po njima filtriraju shop.
6. Pod **Uklapa se s** odaberite povezane proizvode.
7. Označite **Prikaži u shopu** i kliknite **Spremi**.
8. Nakon spremanja dodajte **Slike** (JPEG, PNG ili WebP do 5 MB; prva slika je glavna, strelicama mijenjate redoslijed).

Stupac **U shopu** pokazuje je li proizvod **Prikazan** ili **Skriven**. **Obriši** uklanja proizvod iz shopa (postojeće narudžbe ga zadržavaju).

#### Narudžbe

**Gdje:** **Webshop → Narudžbe**.

Tablica: **Broj**, **Datum**, **Kupac**, **Komada**, **Ukupno**, **Status** (**Nije plaćeno**, **Za slanje**, **Poslano**, **Otkazano**, **Vraćen novac**). Neplaćene narudžbe prikazujete s **Prikaži neplaćene**, a **Osvježi** ponovno učitava popis.

Obrada narudžbe:

1. Otvorite narudžbu – vide se stavke, dostava (**BoxNow paketomat**, pošiljka), promo kod i popust.
2. Nakon slanja paketa kliknite **Poslano** (pogreška se ispravlja s **Još nije poslano**).
3. **Otkaži narudžbu** vraća komade na zalihu; **novac kupcu vraćate ručno u Stripeu**.

Upozorenja na narudžbi:

- **Upozorenje na prijevaru** – ne šaljite narudžbu, vratite novac u Stripeu.
- **Spor** – kupac je osporio plaćanje; dokaze predajte u Stripeu prije roka.
- „Zaliha je bila manja od naručenog, provjeri prije slanja.“

#### Skladište

**Gdje:** **Webshop → Skladište**.

Pregled zalihe po proizvodu i veličini/boji: **Komada na zalihi**, **Vrijednost zalihe (prodajne cijene)**, **Niska zaliha (3 ili manje)**, **Prodano (30 dana)**. Filter **Samo niska zaliha**.

Ispod zalihe, sa satom, piše koliko je komada **u plaćanju**: rezervirani su za kupce koji upravo plaćaju (najviše oko sat vremena) i shop ih ne nudi drugima. Kad kupac plati, postaju prodaja; kad odustane ili plaćanje istekne, vraćaju se u ponudu.

- **Primka** – upis pristigle robe (broj komada, napomena npr. broj računa dobavljača).
- **olovka** (**Promjena zalihe**) – **Korekcija** (upis prebrojanog stanja) ili **Otpis**.
- **Povijest** – sve promjene zalihe (početna zaliha, primka, korekcija, otpis, prodaja, povrat).

Kad se doda zaliha rasprodanom artiklu, svi s liste čekanja dobivaju jedan e-mail.

#### Promo kodovi

**Gdje:** **Webshop → Promo kodovi**.

1. Kliknite **Novi promo kod**.
2. Upišite **Promo kod** (slova, brojke, - i _, 3–40 znakova) i po želji **Napomena (samo za vas)**.
3. Odaberite **Vrsta popusta** (**Postotak** ili **Iznos u EUR**) i upišite **Popust** (iznos vrijedi po komadu).
4. Pod **Proizvodi** odaberite proizvode (prazno = svi proizvodi).
5. Postavite **Vrijedi od**, **Vrijedi do** i **Najviše korištenja** (prazno = bez ograničenja), označite **Aktivan**.
6. Kliknite **Spremi**.

Status koda: **Aktivan**, **Neaktivan**, **Još ne vrijedi**, **Istekao**, **Iskorišten**. Kupac kod upisuje u košarici.

#### Statistika

**Gdje:** **Webshop → Statistika**.

Za odabrano razdoblje: **Pregledi stranica**, **Pregledi proizvoda**, **Pregledi košarice**, **Plaćene narudžbe** (i na 100 pregleda proizvoda), **Promet**, graf **Pregledi po danu**, tablica proizvoda (pregledi, u košaricu, favoriti, prodano; klik na stupac sortira) i **Lista čekanja** rasprodanih artikala. Pregledi se broje bez kolačića i bez podataka o posjetiteljima.

#### Postavke shopa

**Gdje:** **Webshop → Postavke shopa**.

- **Popust za klijente** – postotak za klijente studija prijavljene u shop računom iz aplikacije (0 = isključeno; ne zbraja se s promo kodom, vrijedi veći).
- **Dostava BoxNow** i **Besplatna dostava od** – cijena dostave i iznos od kojeg je dostava besplatna.
- **E-mail za narudžbe** – prima nove narudžbe, BoxNow naljepnice i upozorenja o plaćanjima.

Prazna polja koriste zadanu vrijednost prikazanu sivo. Kliknite **Spremi**.

![Postavke shopa s poljima Dostava BoxNow, Besplatna dostava od, Popust za klijente i E-mail za narudžbe te gumbom Spremi](images/admin-postavke-shopa.webp)

### 6.13 Predračuni i Membership proizvodi

#### Predračuni (administrator)

**Gdje:** **Računi → Predračuni**.

Administrator radi s predračunima kao trener (vidi 5.16), ali vidi i izrađuje predračune **za sve klijente**. Samo administrator uređuje Membership proizvode (vidi dolje); predračun za **Membership plan** iz njih može izraditi i trener za svoje klijente.

#### Membership proizvodi

**Gdje:** **Računi → Membership proizvodi** (vidljivo samo administratorima).

Membership proizvodi su gotovi planovi treninga i/ili prehrane koje će Membership klijenti kupovati kao online proizvod. Za sada ih administrator samo priprema i naplaćuje predračunom; **online kupnja (plaćanje karticom) još nije dostupna**.

Tablica prikazuje **Ime**, **Sadržaj** (**Plan treninga**, **Plan prehrane**), **Trajanje**, **Cijena** i status **U prodaji** ili **Nije u prodaji**.

![Popis Membership proizvoda s gumbom Novi proizvod i testnim proizvodom „TEST 8-tjedni plan“ sa statusom U prodaji](images/admin-membership-proizvodi.webp)

**Novi proizvod:**

1. Kliknite **Novi proizvod**.
2. Upišite **Ime**, po želji **Opis**, te **Cijena**.
3. Po želji upišite **Trajanje u tjednima** (prazno = **Neograničeno**).
4. Označite kućicu **Plan treninga**, **Plan prehrane** ili obje – proizvod mora imati barem jedno.
5. Ostavite označeno **U prodaji** i kliknite **Spremi**.

![Prozor Novi proizvod s poljima Ime, Opis, Cijena i Trajanje u tjednima te kućicama Plan treninga, Plan prehrane i U prodaji](images/admin-novi-membership-proizvod.webp)

**Uređivanje** – olovka (**Uredi proizvod**) otvara isti obrazac. Proizvod koji više ne prodajete ne brišete, nego mu isključite **U prodaji**; tada ga više nema u izboru za nove predračune, a postojeći predračuni ostaju nepromijenjeni. Promjena cijene vrijedi samo za nove predračune.

**Membership predračun:**

1. U **Računi → Predračuni** kliknite **Novi predračun** i odaberite klijenta.
2. Pod **Plan** odaberite **Membership plan**.
3. U svakoj stavci odaberite proizvod (**Odaberi Membership proizvod**) i po potrebi **Kol.**. Naziv i cijena stavke preuzimaju se iz proizvoda i ne mogu se mijenjati („Membership se naplaćuje kao gotov proizvod, s njegovim nazivom i cijenom.“). U izboru su samo proizvodi koji su **U prodaji**.
4. Kliknite **Izradi**. Dalje se predračun šalje, označava plaćenim i stornira kao i ostali (vidi 5.16).

### 6.14 Fiskalizirani račun u e-računima

Aplikacija Apex ne fiskalizira račune. Nakon uplate fiskalizirani račun izdaje se u programu **e-računi** (e-racuni.hr), u web pregledniku. U njemu se vodi i brojač fiskaliziranih računa. Ovo poglavlje opisuje osnovni postupak; nazivi izbornika i gumba navedeni su prema uputama e-računa i mogu se razlikovati ako e-računi promijene sučelje. Detaljne upute su u pomoći programa (help.e-racuni.com).

Fiskalizirani računi imaju oznake **poslovni prostor 1, naplatni uređaj 1** (npr. 5/1/1), a predračuni u Apexu oznaku **PP1** (npr. 12/PP1/1, vidi 5.16). Dva niza brojeva su odvojena i ne miješaju se.

#### Jednokratno postavljanje

Prije prvog fiskaliziranog računa u e-računima jednom postavite:

1. **Certifikat za fiskalizaciju** (FINA ili Certilia): **Postavke | Postavke tvrtke | Procesi i integracija | Certifikati za fiskalizaciju** → **Dodaj novi dig. cerfitikat**, odaberite datoteku certifikata i kliknite **Prenesi datoteku**. Certifikat mora imati status **aktivan**.
2. **Poslovni prostor**: **Postavke | Postavke tvrtke | Šifrarnici tvrtke | Poslovne jedinice** → **Dodaj novu poslovnu jedinicu**. **Oznaka poslovnog prostora** mora biti ista kao u internom aktu i u ePorezni, dakle **1**. Upišite adresu i radno vrijeme, postavite **Status PJ** na **fiskalno registrirana (verificirana)** i kliknite **U redu**.
3. **Brojač računa i naplatni uređaj**: **Postavke | Postavke tvrtke | Opće postavke | Postavke brojača** → **Novi brojač**. Za **Vrsta dokumenta** odaberite račun, za **Poslovna jedinica** poslovni prostor 1, a u **Formula za ispis broja** formulu s naplatnim uređajem **1** (broj se tada ispisuje kao *redni broj/1/1*). Spremite s **U redu**.
4. **Način plaćanja**: u **Postavke | Postavke tvrtke | Načini plaćanja** uključite **transakcijski račun**. Od 1. 1. 2026. fiskaliziraju se i računi koje klijent plaća uplatom na račun.
5. **Napomena o PDV-u**: obrt koji nije u sustavu PDV-a mora na računu imati napomenu da PDV nije obračunat (prema čl. 90. Zakona o PDV-u). Unesite je u **Postavke | Postavke tvrtke | Završni tekstovi za dokumente** → **Novi završni tekst** i označite **je preuzeti tekst**, da se sama dodaje na svaki račun. Točan tekst napomene provjerite s knjigovođom.

#### Izdavanje računa nakon uplate

1. U Apexu provjerite da je klijent platio i predračun označite plaćenim (**Označi plaćenim**, vidi 5.16).
2. U e-računima otvorite **Prodaja | Računi** i kliknite **Novi račun**.
3. Odaberite kupca u polju **kliknite ovdje za brzi izbor kupca**. Novog klijenta dodajte s **Novi unos** → **Krajnji potrošač** (ime, prezime i adresa iz predračuna).
4. Kliknite **Izmijeni** i u zaglavlju provjerite **Mjesto** i **Datum računa**, a za **Način plaćanja** odaberite **transakcijski račun**. U tekst na dnu dokumenta (**Upišite tekst, koji će se ispisati na dnu dokumenta**) po želji upišite broj plaćenog predračuna, npr. „Plaćeno po predračunu 12/PP1/1“.
5. Kliknite **Dodaj stavku** i prepišite stavke iz predračuna: opis (npr. „Online coaching, siječanj“), **Količina** i **Cijena**. Potvrdite s **U redu**. Ukupni iznos mora biti jednak iznosu predračuna.
6. Kliknite **Spremi**.
7. Kliknite **Izdaj račun**. Program tada fiskalizira račun: dobiva **JIR** i **ZKI**, koji se zajedno s QR kodom sami ispisuju na računu. Bez JIR-a račun nije fiskaliziran.
8. Izdani račun pošaljite klijentu e-poštom izravno iz e-računa ili ga preuzmite kao PDF i pošaljite sami.

Isti račun ne izdajte dvaput: predračun je jedan, a fiskalizirani račun izdaje se jednom, nakon uplate.

#### Pogreška na izdanom računu

Izdani fiskalizirani račun ne smije se brisati ni mijenjati. Pogreška se ispravlja novim dokumentom koji poništava izvorni račun (storno ili knjižno odobrenje: **Izdane OK odobrenja-pregled i pretraživanje** → **Nova OK odobrenja**), a zatim se po potrebi izdaje novi, ispravan račun. Kod prvog ispravka postupak provjerite u pomoći e-računa ili s knjigovođom.

---

## 7. Česta pitanja i rješavanje problema

**Ne mogu se prijaviti.**
Provjerite korisničko ime (u pravilu e-mail) i lozinku. Ako ste lozinku zaboravili, upotrijebite **Zaboravljena lozinka?** (poglavlje 2.3).

**Nije stigao e-mail za lozinku.**
Provjerite neželjenu poštu i jeste li upisali e-mail s kojim je račun otvoren. Poveznica za zaboravljenu lozinku vrijedi samo oko 10 minuta, a poveznica za prvo postavljanje 72 sata – zatražite novu ako je istekla.

**Odjavilo me je samo od sebe.**
Prijavili ste se na drugom uređaju, promijenjena vam je lozinka ili je sesija ukinuta. Prijavite se ponovno. Ako lozinku niste mijenjali vi, odmah postavite novu preko **Zaboravljena lozinka?** (poglavlje 2.3).

**Registrirao/la sam se, ali ne mogu rezervirati termin ni pisati treneru.**
Račun čeka dodjelu trenera. Studio je dobio obavijest i javit će vam se; nakon dodjele sve postaje dostupno.

**Vidim samo profil i poruku „Tvoj paket je potrošen“.**
Iskorišteni su svi treninzi iz paketa. Javite se treneru ili studiju za nadoplatu kredita; nakon nadoplate osvježite stranicu i sve je ponovno dostupno (poglavlje 4.1a).

**Ne mogu rezervirati termin.**
Za rezervaciju je potreban barem jedan kredit, a termin se rezervira najranije za sutra (nedjeljom nema termina). Ako nema ponuđenih vremenskih termina, trener za taj dan nema slobodnih termina – javite se treneru.

**Kako otkazati termin?**
Klijent šalje **Otkaži** → zahtjev za otkazivanje s objašnjenjem; trener ga odobrava. Kredit se vraća nakon odobrenja.

**Ne vidim trening koji mi je trener zadao.**
Klijent vidi trening tek kad ga trener označi kao **Odrađen**.

**Nema pulsa uz trening.**
Puls se šalje s mobitela (Apple Health ili Health Connect) nakon treninga, iz mobilne aplikacije.

**Ne primam obavijesti na mobitel.**
Provjerite jesu li obavijesti za Apex aplikaciju dopuštene u postavkama mobitela. Administrator može provjeriti uređaj pod **Korisnici → Tokeni uređaja**. Obavijesti se vide i na webu pod ikonom zvona.

**Generirao/la sam raspored, a neki klijent nema termin.**
Provjerite ima li klijent kredita i je li njegov ponavljajući termin aktivan. Klijent bez kredita se preskače, a ostali klijenti istog ponavljajućeg termina dobivaju termin. Klijent s jednim kreditom u dva ponavljajuća termina dobiva samo prvi. Raspored e-mailom dobivaju samo klijenti koji su dobili termin.

**Stranica izgleda staro nakon nadogradnje.**
Osvježite stranicu (Ctrl+F5 / Cmd+Shift+R) ili očistite predmemoriju preglednika.

**Kako klijentu izdati fiskalizirani račun?**
Aplikacija za sada izdaje samo **predračune** (poglavlje 5.16), koji nisu fiskalizirani. Nakon uplate označite predračun plaćenim i fiskalizirani račun izdajte u programu e-računi (poglavlje 6.14). Fiskalizacija u aplikaciji još nije dostupna.

**Kome se obratiti?**
Klijenti se obraćaju svom treneru (chat) ili studiju; treneri i administratori tehničke greške prijavljuju uz opis koraka i, po mogućnosti, detalje iz **Korisnici → Zapisnici** (gumb **Kopiraj**).
