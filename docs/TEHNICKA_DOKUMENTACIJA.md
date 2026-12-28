# Apex Performance – web (Angular): tehnička dokumentacija

Dokument opisuje web frontend aplikacije Apex Performance (repozitorij `apex-performance-web`).
Sve tvrdnje temelje se na kodu u repozitoriju; identifikatori, putanje i rute navedeni su točno kako
stoje u kodu. Pravila rada s granama i deployem nalaze se i u `CLAUDE.md` u korijenu repozitorija.

---

## Sadržaj

1. [Pregled](#1-pregled)
2. [Struktura projekta](#2-struktura-projekta)
3. [Usmjeravanje i zaštita](#3-usmjeravanje-i-zaštita)
4. [Izgled (layout)](#4-izgled-layout)
5. [Moduli (features)](#5-moduli-features)
6. [Naslovna stranica](#6-naslovna-stranica-featureslanding)
7. [Internacionalizacija](#7-internacionalizacija)
8. [Okruženja i build](#8-okruženja-i-build)
9. [Deploy](#9-deploy)
10. [Dokumenti](#10-dokumenti)
11. [Testovi](#11-testovi)
12. [Poznata ograničenja i nalazi](#12-poznata-ograničenja-i-nalazi)

---

## 1. Pregled

Apex Performance je aplikacija za fitness coaching. Web frontend je jedna Angular aplikacija koja
sadrži dva dijela:

- **Javna naslovna stranica** na korijenu domene (`/`): online i private coaching, cijene paketa,
  česta pitanja, forma za upit i poveznice na mobilne aplikacije.
- **Aplikacija za administratore, trenere i klijente** pod `/admin/...` (nakon prijave na
  `/authentication/login`): termini, zahtjevi, treninzi, vježbe, tjelesna mjerenja, chat,
  korisnici, webshop administracija itd. Što korisnik vidi ovisi o ulozi i dozvolama iz JWT tokena.

| Okruženje | Frontend | API |
|---|---|---|
| Produkcija | https://apex-performance.fit | https://apex-performance.fit/api |
| Test | https://test.apex-performance.fit | https://test.apex-performance.fit/api |

### Tehnološki stog

Verzije su iz `package.json` (raspon) i instaliranih paketa u `node_modules` (stvarna verzija).

| Paket | `package.json` | Instalirano | Namjena |
|---|---|---|---|
| `@angular/*` (core, router, forms, animations…) | `^19.0.0` | 19.0.5 | Framework (standalone komponente, signali) |
| `@angular/cli`, `@angular-devkit/build-angular` | `^19.0.6` | 19.0.6 | Build (`application` builder), dev server, Karma |
| `typescript` | `~5.6.2` | 5.6.3 | |
| `primeng` | `^19.0.5` | 19.0.5 | UI komponente (tablice, dijalozi, toast, menu…) |
| `@primeng/themes` | `^19.0.5` | 19.0.5 | Tema `Lara` |
| `primeicons` | `^7.0.0` | | Ikone (`pi pi-…`) |
| `tailwindcss` | `^3.4.17` | 3.4.17 | Utility CSS |
| `tailwindcss-primeui` | `^0.3.2` | | Tailwind plugin za PrimeUI tokene |
| `@microsoft/signalr` | `^8.0.7` | 8.0.7 | Chat u stvarnom vremenu (`/hubs/chat`) |
| `chart.js` | `4.4.2` | 4.4.2 | Grafovi (napredak treninga, težina) |
| `jwt-decode` | `^4.0.0` | 4.0.0 | Čitanje JWT tokena (uloge, dozvole, istek) |
| `quill` | `^2.0.3` | 2.0.3 | Rich-text editor |
| `rxjs` | `~7.8.0` | 7.8.1 | |
| `zone.js` | `~0.15.0` | | |
| `karma` / `jasmine-core` | `~6.4.0` / `~5.4.0` | 6.4.4 / 5.4.0 | Testovi |
| `eslint`, `prettier` | `^9.14.0`, `^3.0.0` | | Lint i formatiranje (`npm run format`) |

`@angular/cdk` nije izravna ovisnost, ali je instaliran kao ovisnost PrimeNG-a i koristi ga
`LoaderService` (`@angular/cdk/overlay`).

### Pokretanje aplikacije

`src/main.ts` poziva `bootstrapApplication(AppComponent, appConfig)`.

- `src/app.config.ts`:
  - `provideRouter(appRoutes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation())`
  - `provideHttpClient(withFetch(), withInterceptors([DefaultInterceptor]))`
  - `provideAnimationsAsync()`
  - `providePrimeNG({ theme: { preset: Lara, options: { darkModeSelector: '.app-dark' } } })`
- `src/app.component.ts` (`app-root`): globalni `<p-confirmdialog>` i `<p-toast>` (oba `top-center`),
  `<router-outlet>`, traku za kolačiće `<app-cookie-consent>`, te pokreće `VersionCheckService`.
  `<p-confirmdialog>` nosi direktivu `ConfirmDialogA11yDirective` (`src/app/core`): PrimeNG stavlja
  `role="alertdialog"` i na omotač `<p-dialog>` (bez naziva, u stranici i dok je dijalog zatvoren), pa ga
  direktiva miče; čitač zaslona najavljuje samo pravi prozor, imenovan naslovom (`aria-labelledby`).
- **Kolačići i Google Analytics:** `index.html` definira `window.apexLoadAnalytics()`, koji tek tada
  učitava `gtag.js` (G-SG4V1CW8PK). Poziva se pri učitavanju samo ako je u `localStorage`
  `cookie-consent` = `accepted`, inače ga poziva `CookieConsentService.accept()` (gumb **Prihvati** na
  traci `CookieConsentComponent`, `src/app/core`). **Odbij** sprema `rejected` i briše `_ga*` kolačiće;
  **Postavke kolačića** u podnožju naslovnice (`reopen()`) ponovno prikazuje traku.
- **Fontovi:** Lato (400, 400 italic, 700; latin i latin-ext) i Michroma poslužuju se iz `assets/fonts`
  (OFL), bez vanjskog servisa; Lato 400 latin se preloada.
- **Pregled poveznice i Google (lokalni SEO):** `index.html` ima naslov i opis s „Osobni trener Rijeka“,
  `canonical`, Open Graph i Twitter oznake (slika `assets/images/landing/og-apex-performance.jpg`, 1200×630) i
  JSON-LD `Organization` s `areaServed` (Rijeka, Hrvatska) i dvije usluge u `makesOffer` (Private coaching u
  Rijeci, Online coaching u Hrvatskoj). Apex nema vlastiti studio (trener radi u teretanama u Rijeci), pa nema
  `LocalBusiness`/`ExerciseGym` s adresom; Google Business profil otvara se kao usluga na području, bez adrese.
- **robots.txt i sitemap:** `src/seo/production/` (`robots.txt` sa `Sitemap:` i `Disallow` za `/admin` i
  `/authentication`, `sitemap.xml` s `/` i `/cjenici`) kopira se u korijen samo u konfiguraciji `production`
  (`angular.json`, `assets`); `development` i `test` dobivaju `src/seo/test/robots.txt` s `Disallow: /`, da
  test.apex-performance.fit ne ulazi u tražilice. Nova javna ruta dodaje se i u `sitemap.xml`.
- `src/app/core/version-check.service.ts`: svakih 5 minuta dohvaća `/version.json?t=<timestamp>`
  (`cache: "no-store"`); ako se verzija promijenila u odnosu na onu pri učitavanju, radi
  `window.location.reload()`. Datoteku `version.json` piše deploy workflow (vidi [Deploy](#9-deploy)).

---

## 2. Struktura projekta

```
apex-performance-web/
├── .github/workflows/        GitHub Actions: deploy-test.yml, deploy-production.yml
├── .angular/, dist/          build izlaz – PRATI SE u gitu (vidi poglavlje 8)
├── docs/                     dokumentacija (ova datoteka)
├── tools/documents/          izvori pravnih dokumenata + skripte za HTML/PDF
├── src/
│   ├── main.ts, app.component.ts, app.config.ts, app.routes.ts
│   ├── index.html
│   ├── styles.scss           globalni stilovi (uvozi tailwind.css, layout.scss, primeicons, theme-overrides.scss)
│   ├── tailwind.css, theme-overrides.scss
│   ├── environments/         environment.ts, .development.ts, .test.ts, .production.ts
│   ├── assets/
│   │   ├── documents/        PDF/HTML pravila i pravila privatnosti
│   │   ├── images/           logotipi (svijetli/tamni), landing/trener.jpg, email/
│   │   ├── icons/            favicon, manifest, ikone mišićnih skupina
│   │   ├── layout/           SCSS layouta (topbar, menu, footer, responsive…)
│   │   ├── templates/        workouts-import-template.xlsx
│   │   ├── fonts/, video/, demo/
│   └── app/
│       ├── constants/        roles.ts, permissions.ts, error-codes.ts, client-plans.ts,
│       │                     business-statuses.ts, dialog-form-config.ts, dialog-info-config.ts
│       ├── core/             version-check.service.ts
│       ├── enums/            action-type.ts, day-of-week.ts, entity-type.ts, redirect-type.ts
│       ├── features/         moduli po domeni (poglavlje 5)
│       ├── guards/           admin.guard.ts, access.guard.ts
│       ├── i18n/             translation.service.ts, translate.pipe.ts, translations*.ts
│       ├── interceptors/     default.interceptor.ts
│       ├── layout/           component/ (AdminLayout, topbar, menu, sidebar…), service/layout.service.ts
│       └── shared/           zajedničke komponente, servisi, modeli, DTO-ovi, extensions
├── angular.json, package.json, tsconfig*.json, tailwind.config.js, eslint.config.js
├── STATUS.md, CLAUDE.md
├── production-pipeline.yml, test-pipeline.yml, test-pipelines.yml   (stari Azure DevOps pipelinei)
└── vercel.json               (rewrite svih putanja na /index.html)
```

### Konvencije unutar feature mape

Većina modula ima isti raspored:

```
features/<modul>/
├── <modul>.component.{ts,html,scss}   glavna (lista/tablica) komponenta
├── <modul>.routes.ts                  lazy rute (loadChildren)
├── components/<x>-form/               forma za kreiranje/uređivanje (otvara se u DynamicDialog)
├── models/                            TypeScript sučelja/klase
└── services/<x>.service.ts            HTTP pozivi prema API-ju (environment.apiUrl + "/…")
```

Komponente su standalone; `angular.json` schematics postavlja `standalone: true`, `style: scss` i
`skipTests: true` za komponente, servise i klase.

### `shared/`

| Putanja | Sadržaj |
|---|---|
| `shared/components/dialog-form` | Generički dijalog s formom (koristi se iz više modula; npr. ugrađuje `app-client-goal-form`) |
| `shared/components/dialog-info` | Dijalog za prikaz detalja |
| `shared/components/key-value-display` | Prikaz parova ključ–vrijednost |
| `shared/components/loader` | Overlay za učitavanje (otvara ga `LoaderService`) |
| `shared/components/user-avatar` | Avatar korisnika + `UserPictureService` (slike se dohvaćaju kao blob s API-ja) |
| `shared/components/not-found`, `forbidden`, `error` | Stranice za `/not-found`, `/forbidden`, `/error` |
| `shared/services/helper.service.ts` | `redirectUserAfterSubmit(...)`, `getDataStatus()` / `triggerDataRefresh()` (osvježavanje lista nakon spremanja) |
| `shared/services/dialog-helper.service.ts` | Zatvaranje dijaloga po ID-u |
| `shared/services/loader.service.ts` | Otvara/zatvara CDK overlay s loaderom |
| `shared/services/validation.service.ts` | Pomoć za validaciju reaktivnih formi (`hasErrors`, klasa `ng-invalid ng-dirty`) |
| `shared/models/` | `DefaultPostRequest`, `DefaultUpdateRequest` |
| `shared/data-transfer-objects/` | `AppointmentsStatus`, `CatalogData` |
| `shared/extensions/date-extensions.ts` | Pomoćne funkcije za datume |

### `constants/` i `enums/`

- `roles.ts` – `Roles.SuperAdmin`, `Roles.Administrator`, `Roles.Coach`, `Roles.Client`.
- `permissions.ts` – nazivi dozvola (`CanGet…`, `CanCreate…`, `CanUpdate…`, `CanDelete…`) za
  Administrators, Appointments, AppointmentRequests, AppointmentTypes, BodyMeasurements, Clients,
  Coaches, FunctionalMovementScreens, Logs (`CanGetLogs`), RecurringAppointments, Roles, TimeSlots, Users.
- `error-codes.ts` – `API_ERROR_CODES` (API vraća numeričke kodove, npr. `1102` = pogrešno
  korisničko ime/lozinka, `1003` = nova lozinka kraća od 8 znakova, `1500` = previše pokušaja) i
  `getErrorMessage(error)` koja čita `error.error.errors.generalErrors[0]` i prevodi kod kroz
  `TranslationService` (ključevi `errors.<kod>` i `errors.unexpected` u `translations*.ts`, na sva
  četiri jezika; hrvatski s „Vi”). Nepoznat tekst prikazuje kakav je. `errorCodeMessage(kod)` prevodi
  jedan kod (uvoz vježbi). `MIN_PASSWORD_LENGTH` (8) koriste obrasci za lozinku (`minlength`).
- `client-plans.ts` – `PrivateCoaching`, `OnlineCoaching`, `Membership`.
- `business-statuses.ts` – `Approved`, `Declined`, `Canceled`, `InProgress`, `Pending`.
- `dialog-form-config.ts` / `dialog-info-config.ts` – zajednička `DynamicDialogConfig` konfiguracija.
- `enums/` – `ActionType` (Create/Update/Delete), `DayOfWeek`, `EntityType`, `RedirectType`
  (Page/CloseDialog/NoRedirect).

---

## 3. Usmjeravanje i zaštita

### 3.1 Tablica ruta

Korijenske rute su u `src/app.routes.ts`. Moduli pod `/admin` učitavaju se lijeno (`loadChildren`
/ `loadComponent`). `title` i `section` u `data` su ključevi prijevoda koje koristi `AppPageHeader`.

**Javne rute**

| Putanja | Komponenta | Guard |
|---|---|---|
| `/` | `LandingComponent` (`features/landing`) | – |
| `/cjenici` | `PriceListsComponent` (`features/price-lists`, lazy) – cjenici paketa treninga zadnjih 30 dana (`GET api/price-lists/trainings`) | – |
| `/authentication/login` | `LoginComponent` | – |
| `/authentication/registration` | `RegistrationComponent` | – |
| `/authentication/reset-password` | `ResetPasswordComponent` (čita `?token=`) | – |
| `/authentication/mail-confirmation` | `MailConfirmationComponent` (čita `?token=`) | – |
| `/not-found` | `NotFound` | – |
| `/forbidden` | `Forbidden` | – |
| `/error` | `Error` | – |
| `**` | preusmjerenje na `/not-found` | – |

**Aplikacija – `/admin` (komponenta `AdminLayout`, `canActivate: [AdminGuard]`)**

Stupac „`data.roles`" su uloge koje `roleGuard` propušta (vidi 3.2); „–" znači svaki prijavljeni korisnik.

| Putanja | Komponenta | `data.roles` |
|---|---|---|
| `/admin/dashboard` | `DashboardComponent` | – |
| `/admin/administrators` | `AdministratorsComponent` | SuperAdmin |
| `/admin/appointments` | `AppointmentsComponent` | – |
| `/admin/appointments/appointment-types` | `AppointmentTypesComponent` | – |
| `/admin/appointments/appointment-locations` | `AppointmentLocationsComponent` | SuperAdmin |
| `/admin/appointments/appointment-requests` | `PendingAppointmentsComponent` | – |
| `/admin/appointments/cancelation-requests` | `AppointmentRequestsComponent` (`requestType: "CancelationRequest"`) | – |
| `/admin/appointments/join-requests` | `AppointmentRequestsComponent` (`requestType: "JoinRequest"`) | – |
| `/admin/appointments/recurring-appointments` | `RecurringAppointmentsComponent` | – |
| `/admin/body-measurements` | `BodyMeasurementsComponent` | – |
| `/admin/chat` | `ChatComponent` | Coach, Client |
| `/admin/trainings` | `TrainingsComponent` | – |
| `/admin/trainings/progress` | `TrainingProgressComponent` | – |
| `/admin/trainings/templates` | `TrainingTemplatesComponent` | SuperAdmin, Administrator, Coach |
| `/admin/trainings/records` | `PersonalRecordsComponent` | – |
| `/admin/clients` | `ClientsComponent` | SuperAdmin, Administrator, Coach |
| `/admin/clients/functional-movement-screens` | `FunctionalMovementScreensComponent` | – |
| `/admin/coaches` | `CoachesComponent` | SuperAdmin, Administrator |
| `/admin/profile` | `ProfileComponent` (`loadComponent`) | – |
| `/admin/shop` | preusmjerenje na `products` | – |
| `/admin/shop/products` | `ShopProductsComponent` | SuperAdmin, Administrator |
| `/admin/shop/orders` | `ShopOrdersComponent` | SuperAdmin, Administrator |
| `/admin/shop/stock` | `ShopStockComponent` | SuperAdmin, Administrator |
| `/admin/shop/promo-codes` | `ShopPromoCodesComponent` | SuperAdmin, Administrator |
| `/admin/shop/stats` | `ShopStatsComponent` | SuperAdmin, Administrator |
| `/admin/shop/settings` | `ShopSettingsComponent` | SuperAdmin, Administrator |
| `/admin/time-slots` | `TimeSlotsComponent` | SuperAdmin, Administrator, Coach |
| `/admin/users` | `UsersComponent` | SuperAdmin |
| `/admin/users/device-tokens` | `DeviceTokensComponent` (`features/device-tokens`) | SuperAdmin, Administrator |
| `/admin/users/sessions` | `UserSessionsComponent` (`features/user-sessions`) | SuperAdmin, Coach |
| `/admin/users/roles` | `RolesComponent` (`features/roles`) | SuperAdmin |
| `/admin/users/audit-log` | `AuditLogsComponent` (`features/audit-logs`; komentar: samo super admin, API povijest vraća samo njemu) | SuperAdmin |
| `/admin/users/logs` | `LogsComponent` | SuperAdmin |
| `/admin/workouts` | `WorkoutsComponent` | – |
| `/admin/workouts/types` | `WorkoutTypesComponent` | – |

### 3.2 Guardovi

**`AdminGuard`** (`guards/admin.guard.ts`) – jedini guard vezan na rute (na `/admin`). Provjerava samo
je li korisnik prijavljen (`AuthenticationService.isUserLogged()`); ako nije, preusmjerava na
`/authentication/login`. Ne provjerava ulogu ni dozvole.

**`roleGuard`** (`guards/role.guard.ts`, funkcijski guard) – na rutama s `data.roles` propušta samo
korisnika koji ima jednu od tih uloga iz JWT-a, ostale preusmjerava na `/forbidden`. Uloge su iste
kao `Roles(...)` na API endpointu s kojeg ekran čita podatke, pa ekran ne otvara nitko kome bi API
ionako vratio 403. Rute bez `data.roles` otvorene su svakom prijavljenom korisniku (API tada sam
filtrira podatke po korisniku). Dozvole (`permissions`) se na rutama ne koriste: API provjerava
uloge, a dozvole po ulozi su u bazi. Test `guards/role.guard.spec.ts` provjerava da svaka ruta s
`data.roles` ima i `roleGuard`. Nova ruta: dodaj `canActivate: [roleGuard]` i
`data: { roles: [...] }` s ulogama s API-ja.

Vidljivost u izborniku (`app.menu.ts`) je zasebna i može biti uža od dopuštenog.

### 3.3 Uloge i dozvole iz JWT-a (`AuthenticationService`)

`features/authentication/services/authentication.service.ts`. Prijava je u HttpOnly kolačiću
`__Host-apex_session` koji postavlja API (JavaScript ga ne vidi, preglednik ga sam šalje na `/api`
jer je API na istom originu). Web nakon prijave sprema samo claimove tokena, bez potpisa
(`saveSession`, `localStorage['session']` = `header.payload.`), i dekodira ih pomoću `jwt-decode` u
`AuthResponse` (`exp`, `nameid`, `name`, `role`, `permissions`, `nbf`, `iat`). Time se ne može
prijaviti. Stari ključ `localStorage['token']` briše se pri pokretanju.

| Metoda | Ponašanje |
|---|---|
| `isUserLogged()` | `token.exp >= sada` (bez tokena → `false`) |
| `getLoggedUserRoles()` | claim `role` kao niz (podržava i jednu vrijednost i niz) |
| `getLoggedUserPermissions()` | claim `permissions` |
| `checkPermission(p)` | `permissions.includes(p)` |
| `validateUserRole(role?)` | `true` ako je korisnik `SuperAdmin`, inače `roles.includes(role)`. Poziv bez argumenta je dakle provjera „samo super admin". |
| `getUserRole()` | svodi uloge na jednu: `Administrator` ili `SuperAdmin` → `Administrator`; zatim `Client`; zatim `Coach`; zadano `Client` |
| `getLoggedUserUsername()` | claim `name` |
| `validateToken(t)` | provjera isteka tokena iz URL-a (reset lozinke, potvrda maila) |
| `saveSession(t)` / `clearSession()` | sprema claimove tokena bez potpisa / briše ih |
| `logOut(url)` | `POST /authentication/logout` (ako je prijavljen; API briše kolačić), briše sesiju, navigira na `url` |

HTTP pozivi servisa: `POST /authentication/login`, `POST /users/register`,
`POST /authentication/forgot-password`, `POST /authentication/mail-confirmation`,
`POST /authentication/change-username`, `POST /authentication/logout`.

Tokovi:

- **Login** – ako je korisnik već prijavljen, preusmjerava na `/admin/dashboard`. Nakon uspjeha
  sprema sesiju (`saveSession`) i ide na `admin/dashboard`. Ako je u `sessionStorage` zapisano `sessionEnded=1`,
  prikazuje poruku da je sesija završila (npr. prijava na drugom uređaju ili opoziv).
  Ako odgovor ima `profiles` s više od jednog profila (trener: `["Coach","Client"]`), umjesto preusmjeravanja
  prikazuje izbor profila (`profileChoice`). „Kao trener” (isti profil kao `profile` iz odgovora) završava prijavu
  prvim odgovorom; „Kao klijent” ponavlja `POST /authentication/login` s `profile: "Client"` (API tada vraća token
  samo s ulogom `Client`, nova sesija zamjenjuje prvu). „Natrag” odjavljuje prvu sesiju (`logOut`) i vraća obrazac.
  Prijevodi: `login.chooseProfile`, `login.profileCoach`, `login.profileClient`, `login.chooseProfileBack`.
- **Reset lozinke / potvrda maila** – token iz `?token=` se provjeri (`validateToken`) i šalje se
  samo uz taj jedan zahtjev kao `Authorization: Bearer` (header ima prednost pred kolačićem); nikad se
  ne sprema. Nevaljan token → `/authentication/login`. Nakon potvrde maila korisnik se prijavljuje sam.

### 3.4 Interceptor (`interceptors/default.interceptor.ts`)

Jedan funkcijski interceptor, `DefaultInterceptor`:

1. **Loader** – za svaki zahtjev otvara overlay (`LoaderService.open()`) i drži ga najmanje
   `MIN_OVERLAY_MS = 500` ms. Zahtjevi u pozadini to preskaču postavljanjem
   `HttpContextToken` `SKIP_LOADER` na `true` (chat, obavijesti).
2. **Autorizacija** – ne dodaje header: preglednik sam šalje kolačić sesije. Zahtjev koji nosi vlastiti
   `Authorization` (link token) ostaje takav, a njegove greške ne diraju sesiju niti navigiraju.
3. **Greške**:
   - `401` – ako je korisnik bio prijavljen i zahtjev nije `/authentication/logout`, zapisuje
     `sessionStorage['sessionEnded'] = '1'`; briše sesiju (`clearSession`) i navigira na `authentication/login`.
   - `403` – navigira na `forbidden`.
   - `500` – navigira na `error`.
   - Greška se uvijek prosljeđuje dalje (`throwError`) da je komponenta može prikazati
     (obično preko `getErrorMessage`).

---

## 4. Izgled (layout)

### 4.1 `AdminLayout` (`layout/component/admin-layout.component.ts`)

Okvir za sve rute pod `/admin`:

```
.layout-wrapper
├── app-topbar
├── app-sidebar            (sadrži app-menu)
├── .layout-main-container
│   ├── .layout-main
│   │   ├── app-page-header
│   │   └── router-outlet
│   └── app-footer         ("Apex Performance by RDD")
├── .layout-mask
└── app-rules-acceptance-dialog
```

- CSS klase wrappera ovise o `LayoutService` (`layout-static`, `layout-overlay`,
  `layout-static-inactive`, `layout-overlay-active`, `layout-mobile-active`).
- Klik izvan sidebara i svaka navigacija (`NavigationEnd`) zatvaraju mobilni/overlay izbornik;
  dok je mobilni izbornik otvoren, `body` dobiva `blocked-scroll`.
- **`AppPageHeader`** iz najdublje rute čita `data.title` i `data.section` (ključevi prijevoda),
  prikazuje naslov i sekciju (sekcija se skriva ako je jednaka naslovu) i postavlja
  `document.title` na `"<naslov> | Apex Performance"`. Reagira na promjenu jezika.
- **`RulesAcceptanceDialogComponent`** – vidi [rules](#rules) u poglavlju 5.
- **Zaključan klijent** (`ClientLockService`, `features/clients/services/client-lock.service.ts`):
  `AdminLayout` pri svakom stvaranju (svaka prijava) zove `load()`, koji za ulogu Client čita
  `isLocked` iz `GET /clients/current-client` (individualni treninzi, nema kredita ni odobrenog
  termina koji dolazi; pravilo je u API-ju, `ClientLock`). Dok je `locked()` true, na svim rutama
  osim `/admin/profile` umjesto `app-page-header` i `router-outlet` stoji kartica
  `clientLock.title` / `clientLock.text` s gumbom na profil, a `AppMenu` gradi izbornik samo s
  Profilom i Naslovnom stranicom. Greška ili stariji API (bez `isLocked`) ostavljaju aplikaciju otvorenom.

### 4.2 Izbornik (`layout/component/app.menu.ts`)

Model izbornika gradi se u `buildMenu()` i ponovno se gradi (kroz `effect`) kad se promijeni jezik
ili broj nepročitanih chat poruka. Za trenere i klijente `AppMenu` pri inicijalizaciji pokreće
`ChatService.start()` (SignalR), a u `ngOnDestroy` (odjava) ga zaustavlja.

Oznake u tablici: **SA** = `SuperAdmin` (`validateUserRole()` bez argumenta), **Admin** =
`getUserRole() === Administrator` (Administrator ili SuperAdmin), **Coach**, **Client**.

| Grupa (hr) | Stavka | Ruta / akcija | Vidljivo |
|---|---|---|---|
| Početna | Nadzorna ploča | `/admin/dashboard` | svi |
| | Naslovna stranica | `/` | svi |
| Chat | Poruke (badge s brojem nepročitanih, „99+") | `/admin/chat` | Coach, Client |
| Administratori | Administratori | `/admin/administrators` | SA |
| Termini (grupa skrivena za Client) | Povijest termina | `/admin/appointments` | dozvola `CanGetAppointments` |
| | Vrste termina | `/admin/appointments/appointment-types` | SA |
| | Lokacije termina | `/admin/appointments/appointment-locations` | SA |
| | Ponavljajući termini | `/admin/appointments/recurring-appointments` | dozvola `CanGetRecurringAppointments` |
| Zahtjevi | Zahtjevi za termine / za otkazivanje / za pridruživanje | `/admin/appointments/appointment-requests`, `…/cancelation-requests`, `…/join-requests` | svi (API vraća samo ono što korisnik smije vidjeti) |
| Treninzi | Treninzi, Napredak | `/admin/trainings`, `/admin/trainings/progress` | svi |
| | Predlošci treninga, Osobni rekordi | `/admin/trainings/templates`, `/admin/trainings/records` | Admin, Coach |
| Tjelesna mjerenja | Tjelesna mjerenja | `/admin/body-measurements` | dozvola `CanGetBodyMeasurements` ili Client (ili SA) |
| Klijenti | Klijenti, FMS | `/admin/clients`, `/admin/clients/functional-movement-screens` | Coach ili SA |
| Treneri | Treneri | `/admin/coaches` | SA |
| Vremenski termini | Vremenski termini | `/admin/time-slots` | Coach ili SA |
| Korisnici (grupa: SA ili Coach) | Sesije | `/admin/users/sessions` | SA, Coach (trener vidi sesije svojih klijenata) |
| | Tokeni uređaja | `/admin/users/device-tokens` | SA |
| | Korisnici | `/admin/users` | SA |
| | Korisničke uloge | `/admin/users/roles` | SA |
| | Pozadinski poslovi | `openJobsDashboard()` – vidi niže | SA |
| | Povijest promjena | `/admin/users/audit-log` | SA |
| | Zapisnici | `/admin/users/logs` | SA |
| Vježbe | Vježbe | `/admin/workouts` | svi |
| | Vrste vježbi | `/admin/workouts/types` | Admin, Coach |
| Webshop | Narudžbe, Proizvodi, Skladište, Promo kodovi, Statistika, Postavke shopa | `/admin/shop/…` | Admin |

**Pozadinski poslovi**: otvara prazan prozor odmah (da ga preglednik ne blokira kao popup), zatim
dohvaća `GET /background-jobs/dashboard-token` i preusmjerava prozor na
`<origin API-ja>/jobs?token=<token>`.

### 4.3 Topbar (`layout/component/app.topbar.ts`)

- Gumb za otvaranje/zatvaranje izbornika (`layoutService.onMenuToggle()`).
- Logo (svijetla/tamna varijanta prema temi) s poveznicom na `/`.
- `AppConfigurator` (paleta) je u predlošku, ali skriven (klasa `hidden`, pa ne zauzima mjesto u traci).
- `app-language-switcher variant="topbar"` – gumb s kodom jezika (HR/EN/IT/DE) i popup izbornik sa
  svim jezicima (kvačica uz trenutni).
- Prekidač svijetle/tamne teme (ikona `pi-sun` / `pi-moon`).
- `app-notifications-bell` – izvan sklopivog dijela, pa je vidljivo i na mobitelu.
- Poveznica na `/admin/profile` sa slikom profila (`ProfileService.pictureUrl()`) ili ikonom, imenom i
  prezimenom iz profila (`displayName`, bez njih korisničko ime) i oznakom uloge (`roleTag`, element
  `<small class="topbar-role">`, jer tema skriva `span` u `.layout-topbar-action`): Trener, Administrator,
  Superadmin (crveno) ili Moji treninzi (trener kao klijent, narančasto, uz klasu `topbar-client-mode`
  koja crta narančastu crtu ispod trake). Stilovi su u `src/styles.scss`.
- Odjava: čisti `ProfileService` i `UserPictureService`, zatim `logOut("/authentication/login")`.
- Veličine gumba (`src/assets/layout/_topbar.scss`): `.layout-topbar-action` je kvadrat (`min-width` = visina,
  2.5rem); do 991 px gumbi trake su 44×44 px s razmakom 0.25rem, do 575 px logo je širok 4.5rem i
  bočni razmak 1rem, a do 359 px gumbi su 40×40 px, da sve stane u jedan red i na 320 px.

### 4.4 Tema (`layout/service/layout.service.ts`)

- Početna konfiguracija: `preset: "Lara"`, `primary: "sky"`, `menuMode: "static"`,
  `darkTheme: localStorage.getItem("theme") === "dark"`.
- Tamna tema = klasa **`app-dark`** na `document.documentElement`. Isti selektor koriste PrimeNG
  (`darkModeSelector: '.app-dark'` u `app.config.ts`) i Tailwind
  (`darkMode: ['selector', '[class="app-dark"]']` u `tailwind.config.js`).
- Spremljena tema primjenjuje se već u konstruktoru servisa; promjene se primjenjuju kroz `effect`
  nad signalom `layoutConfig`, uz View Transitions API (`document.startViewTransition`) ako ga
  preglednik podržava.
- **`localStorage['theme']`**: topbar prije prebacivanja upisuje `"dark"`, a
  `LayoutService.toggleDarkMode()` pri gašenju tamne teme upisuje `"light"`. Naslovna stranica upisuje
  izravno `"dark"`/`"light"`. Rezultat je da se zadnji izbor pamti.
- Izbornik: na desktopu (`window.innerWidth > 991`) prebacuje `staticMenuDesktopInactive`, na
  mobitelu `staticMenuMobileActive`.
- Javne stranice (login, registracija, reset lozinke, not-found, forbidden, error) koriste
  `AppFloatingConfigurator` (plutajući prekidač teme/jezika).
- Brand plava `#0034c4` postavljena je u `src/theme-overrides.scss`. U tamnoj temi (`:root.app-dark`)
  primarna boja je svjetlija `#6d91ff` s tamnim tekstom na ispunjenim gumbima, jer je `#0034c4` na
  tamnoj podlozi oko 2:1 (WCAG AA traži 4,5:1).

### 4.4a Pristupačnost (pravila za nove ekrane)

- Gumb samo s ikonom uvijek dobiva ime: `[ariaLabel]="'a11y.edit' | translate"` (ključevi `a11y.*`:
  details, edit, delete, close, approve, decline, toggleActive, expand, move…, darkMode, colors, menu,
  moreActions), a obični `<button>` `[attr.aria-label]`.
- `p-password`, `p-checkbox`, `p-datepicker` i `p-inputnumber` dobivaju `inputId`, a `<label for>` pokazuje na njega
  (ne na `id` komponente; `id` s istom vrijednošću na omotaču se ne ponavlja).
- `p-select` i `p-multiselect` (fokusira se `span` s `role="combobox"`, pa `<label for>` ne radi): oznaka dobiva
  `id="<polje>-label"`, a komponenta `ariaLabelledBy="<polje>-label"`.
- Ugrađeni `<p-dialog>` dobiva `[closeAriaLabel]="'a11y.close' | translate"`; PrimeNG inače ostavlja gumb za
  zatvaranje bez imena (ne čita globalni prijevod).
- Ikonski gumb s `pTooltip` dobiva i `[ariaLabel]` s istim ključem; tooltip čitač ekrana ne čita.
- Oznake (`p-tag`) u svijetloj temi imaju pozadinu u 700 nijansi (`styles.scss`), jer je bijeli tekst na 500 nijansama
  2,3–3,8:1.
- Gumbi u boji (success, info, warn, help, danger) u svijetloj temi: ispunjeni imaju pozadinu u 700 nijansi (hover 800,
  aktivno 900), a obrubljeni i tekstualni tekst u 700 nijansi (`--p-button-*` u `styles.scss`). Larine 500 nijanse su
  2,3–4:1 na bijelom. Tamna tema ostaje Larina.
- `p-inputnumber` sa `showButtons` koristi `buttonLayout="horizontal"`: složeni gumbi bili su visoki 17 px.
- Naslovna: polja forme upita imaju `:focus-visible` obrub od 2 px (`landing.component.scss`).
- Boje pozadine ne pišu se u `[style]` u predlošku, nego kao klasa s varijantom za tamnu temu
  (`:host-context(.app-dark)`): npr. kartice statusa na klijentovoj nadzornoj ploči (`dashboard.component.scss`)
  i redak klijenta bez kredita (`clients.component.scss`). Svijetla boja uz bijeli tekst tamne teme bila je oko 2:1.
- Svaka stranica ima `<main>` i jedan `h1` (na stranicama prijave vizualno skriven, `sr-only`).
- Zum je dopušten (`index.html` bez `maximum-scale`/`user-scalable=no`); da se iOS ne bi zumirao na
  fokus, polja na mobitelu imaju 16px (`styles.scss`).
- `TranslationService` postavlja `<html lang>` na odabrani jezik.
- Stranice grešaka (`not-found`, `error`, `forbidden`) su prevedene (`error.*`) i vode na `/`.
- Slike ispod prvog ekrana imaju `loading="lazy"`.
- Najmanji tekst je 12 px. Root font je 14 px, pa je to `0.857rem` (ne `0.75rem` = 10,5 px ni `text-xs`);
  `<small>` je globalno `max(12px, 0.8em)`.
- Kvačice su 24×24 px (`--p-checkbox-width/height` pod `html:root` u `styles.scss`, jer PrimeNG svoj `:root`
  ubacuje nakon našeg CSS-a).
- Prigušeni tekst u svijetloj temi je `surface-600` (`--p-text-muted-color`, `--p-button-outlined-secondary-color`
  i `--p-button-text-secondary-color` u `styles.scss`), jer je Larin `surface-500` 4,3:1 na pozadini stranice.
  Za manje važan tekst koristi `var(--text-color-secondary)`, ne `opacity` (0.5 spušta kontrast na ~2,6:1).
- Tekst u statusnim bojama: tamnija nijansa (narančasta 800, crvena 700; u tamnoj temi 400), jer su 500
  nijanse ispod 4,5:1 na bijelom.
- Polje za pretragu iznad tablice ima `[attr.aria-label]` i `placeholder` s ključem `common.search`.
- Poveznica koja izgleda kao gumb je `<a routerLink class="p-button p-button-link">`, ne `<p-button routerLink>`
  (tada je omotač `p-button` drugi, nevidljivi tab stop).
- Zaglavlje tablice (`#caption`) koristi Tailwind `flex-col … sm:flex-row` (`flex-column` je PrimeFlex klasa
  koje u projektu nema, pa se zaglavlje na mobitelu nije slagalo u stupac).

### 4.5 Ostalo u `layout/`

- `app.sidebar.ts` – omotač za `app-menu`.
- `app.menuitem.ts` – rekurzivna stavka izbornika (PrimeNG `MenuItem`).
- `public-menu/` – `PublicMenuComponent` (Menubar s ključevima `publicMenu.*`); u trenutnom kodu ga
  ne koristi nijedan predložak.

---

## 5. Moduli (features)

Sve putanje API-ja su relativne na `environment.apiUrl` (npr. `https://apex-performance.fit/api`).

### administrators
Popis i uređivanje administratora (samo SA u izborniku).
- Komponente: `AdministratorsComponent`, `AdministratorFormComponent`.
- `AdministratorService`: `GET /administrators`, `GET /administrators/{id}`, `POST /administrators/`,
  `PUT /administrators/{id}`, `DELETE /administrators/{id}`.

### appointments
Termini i sve vezano uz njih; podmape su zasebne cjeline.
- `AppointmentsComponent` (povijest termina), `AppointmentFormComponent`
  (novi termin; koristi i nadzorna ploča).
- `AppointmentService`: `GET /appointments` (status termina prijavljenog korisnika),
  `GET /appointments/occupied`, `GET /appointments/all`, `POST /appointments/`,
  `GET /appointments/approve/{id}`, `GET /appointments/decline/{id}`, `GET /appointments/cancel/{id}`.
- **appointment-types** – `AppointmentTypesComponent`, `AppointmentTypeFormComponent`;
  `GET /appointment-types`, `GET /appointment-types/{id}`, `POST /appointment-types/coaches`,
  `POST /appointment-types/`, `PUT /appointment-types/{id}`, `DELETE /appointment-types/{id}`.
- **appointment-locations** – `AppointmentLocationsComponent`, `AppointmentLocationFormComponent`;
  `GET|POST /appointment-locations`, `PUT|DELETE /appointment-locations/{id}`.
- **appointment-requests** – `AppointmentRequestsComponent` (otkazivanja i pridruživanja, prema
  `data.requestType`), `AppointmentsRequestsListComponent`, `CancelationRequestFormComponent`;
  `GET /appointment-requests`, `GET /appointment-requests/pending`,
  `POST /appointment-requests/cancelation/{appointmentId}`, `GET /appointment-requests/approve/{id}`,
  `GET /appointment-requests/decline/{id}`, `GET /appointment-requests/join/{appointmentId}`.
- **pending-appointments** – `PendingAppointmentsComponent`: termini koje su kreirali klijenti i čekaju
  odobrenje (ruta `appointment-requests`).
- **recurring-appointments** – `RecurringAppointmentsComponent`, `RecurringAppointmentFormComponent`;
  `GET /recurring-appointments`, `GET /recurring-appointments/{id}/activity`,
  `POST /recurring-appointments/`, `PUT /recurring-appointments/{id}`,
  `POST /recurring-appointments/generate-next-week` (201 ili 204). Model koristi `status: boolean` (true = aktivan).

### audit-logs
`AuditLogsComponent` – povijest promjena za super admina (tko je što kreirao, promijenio, obrisao ili
vratio, sa starim i novim vrijednostima). `AuditLogService`: `GET /audit-logs` (s query parametrima).

### authentication
Vidi 3.3. Komponente: `LoginComponent`, `RegistrationComponent`, `ResetPasswordComponent`,
`ResetPasswordFormComponent`, `MailConfirmationComponent`, `EmailFormComponent` (zaboravljena lozinka,
otvara se iz logina u dijalogu), `ChangeUsernameFormComponent`.

### body-measurements
Tjelesna mjerenja klijenata.
- `BodyMeasurementsComponent`, `BodyMeasurementFormComponent`, `WeightProgressChartComponent`
  (linijski graf težine kroz vrijeme, zadnja težina i promjena od prvog mjerenja; Chart.js).
- `BodyMeasurementService`: `GET /body-measurements`, `POST /body-measurements/`,
  `PUT|DELETE /body-measurements/{id}`.

### chat
Chat trenera i njegovih klijenata. Trener bira klijente s kojima chata i može chat isključiti;
klijent vidi samo uključene razgovore.
- `ChatComponent`, `ChatService`.
- REST (svi pozivi sa `SKIP_LOADER`): `GET /chat/conversations`, `GET /chat/contacts`,
  `POST /chat/conversations/start` (`{ coachId }`), `POST /chat/conversations` (`{ clientId, isEnabled }`),
  `GET|POST /chat/conversations/{id}/messages`, `POST /chat/conversations/{id}/images`,
  `POST /chat/conversations/{id}/block`, `POST /chat/conversations/{id}/report`,
  `GET /chat/conversations/{id}/attachments/{attachmentId}`, `POST /chat/conversations/{id}/read`,
  `GET /chat/unread-count`.
- SignalR: hub `environment.apiUrl + "/hubs/chat"`, prijava kroz kolačić sesije (isti origin, preglednik
  ga šalje sam), `withCredentials: false`, automatski reconnect. Događaji:
  `MessageReceived`, `MessagesRead`, `ConversationUpdated`; nakon reconnecta osvježava broj
  nepročitanih. Poruke se šalju i učitavaju preko REST-a, hub samo gura događaje.
- `unreadCount` je signal koji prikazuje izbornik.

### client-goals
Cilj i plan klijenta koje piše trener (jedan po klijentu).
- `ClientGoalCardComponent` (na nadzornoj ploči klijenta), `ClientGoalFormComponent` (ugrađen u
  `shared/components/dialog-form`).
- `ClientGoalService`: `GET /client-goals/{clientId}`, `GET /client-goals/my`, `PUT /client-goals/{clientId}`.

### clients
- `ClientsComponent`, `ClientFormComponent`; u popisu se koristi i `MonthlyReviewsManagerComponent`
  te prihvaćanja pravila (`RulesService.getAcceptances`).
- `ClientService`: `GET /clients`, `GET /clients/coach/{coachId}`, `POST /clients/coaches`,
  `GET /clients/current-client`, `POST /clients/`, `PUT|DELETE /clients/{id}`,
  `POST /clients/{id}/send-credentials` (`sendCredentials`, gumb s omotnicom: ponovno slanje pristupnih podataka).
- `ClientLockService` – zaključavanje klijenta s potrošenim paketom (`isLocked`), vidi 4.1.
- **functional-movement-screens** – `FunctionalMovementScreensComponent`,
  `FunctionalMovementScreenFormComponent`; `GET /functional-movement-screens`,
  `POST /functional-movement-screens/`, `PUT|DELETE /functional-movement-screens/{id}`.

### coaches
- `CoachesComponent`, `CoachFormComponent`.
- `CoachService`: `GET /coaches/all`, `GET /coaches/{id}`, `GET /coaches/client`, `POST /coaches/`,
  `PUT|DELETE /coaches/{id}`, `GET /coaches/current-coach` (preko `getCurrentCoachId()`),
  `POST /coaches/{id}/send-credentials` (`sendCredentials`, gumb s omotnicom samo za aktivne trenere).

### dashboard
`DashboardComponent` (`/admin/dashboard`), sadržaj ovisi o ulozi:
- Coach/Administrator: `TodayOverviewComponent` – ključni brojevi, današnji termini kao timeline,
  zahtjevi na čekanju, klijenti s malo kredita, neaktivni klijenti i mjesečni pregledi
  (`GET /dashboard/today`, izravno preko `HttpClient`).
- Client: kartica „čeka trenera" ili stanje kredita (preko `GET /clients/current-client`),
  `app-client-goal-card`, `app-monthly-reviews-list`.
- Coach: gumb za generiranje rasporeda (ponavljajući termini za sljedeći tjedan) – prvo pregled
  (`GET /recurring-appointments/next-week/preview`, `models/next-week-preview.ts`) u `p-dialog` s terminima,
  klijentima bez kredita i zauzetim terminima, zatim `POST /recurring-appointments/generate-next-week` s
  `observe: "response"`: 201 = termini napravljeni, 204 = nijedan (poruka „Nema novih termina“).
  Greške se prikazuju toastom (`getErrorMessage`).
- `AppointmentsCalendarComponent`: osoblje na „Otkaži“ dobiva potvrdu s danom, vremenom i klijentima
  (`defaultFocus: "reject"`); gumb je onemogućen dok traje `cancelAppointment`, a neuspjeh se prikazuje
  i osvježava raspored. Klijent i dalje šalje zahtjev za otkazivanje.
- Svi: gumb „novi termin", `AppointmentsCalendarComponent` (odobreni i zauzeti termini) i popis
  zahtjeva na čekanju (`GET /appointments`, `GET /appointments/occupied`,
  `GET /appointment-requests/pending`).

### device-tokens
`DeviceTokensComponent` – FCM tokeni uređaja (SA). `DeviceTokenService`: `GET /fcm-tokens`.

### landing
Javna naslovna stranica – vidi [poglavlje 6](#6-naslovna-stranica-featureslanding).
`components/shop/ShopComponent` je prazna komponenta bez rute.

### monthly-reviews
- `MonthlyReviewsListComponent` – mjesečni pregledi prijavljenog klijenta (najnoviji prvi).
- `MonthlyReviewsManagerComponent` – trenerov pregled i forma za odabrani mjesec.
- `MonthlyReviewService`: `GET /monthly-reviews` (opcionalno `?clientId=`), `PUT /monthly-reviews`,
  `DELETE /monthly-reviews/{id}`.

### notifications
`NotificationsBellComponent` u topbaru: broj nepročitanih se osvježava periodički dok je kartica
vidljiva (`visibilitychange`), popis se učitava pri otvaranju.
`NotificationService` (svi pozivi sa `SKIP_LOADER`): `GET /notifications`,
`POST /notifications/{id}/read`, `POST /notifications/read-all`, `DELETE /notifications/read`,
`GET /notifications/unread-count`.

### profile
`ProfileComponent` (`/admin/profile`) – podaci profila, slika profila, a za klijente i pravila
(`RulesService.getRules`).
`ProfileService`: `GET|PUT /profile`, `PUT|GET|DELETE /profile/picture` (slika se dohvaća kao blob
i prikazuje preko object URL-a).

### roles
`RolesComponent`, `RoleFormComponent` (ruta `/admin/users/roles`).
`RoleService`: `GET /roles`, `GET /permissions`, `GET /roles/{id}`, `POST /roles/`,
`PUT|DELETE /roles/{id}`.

### rules
Pravila suradnje za individualne treninge.
- `RulesAcceptanceDialogComponent` (u `AdminLayout`): samo za ulogu Client; ako je
  `rules.isRequired && !rules.isAccepted`, prikazuje dijalog koji se ne može zatvoriti (jedini izlaz je
  odjava). Za maloljetne klijente prihvaća roditelj/skrbnik (`guardianName`) uz opcionalno odobrenje
  samostalnog dolaska i odlaska (`independentTravelApproved`).
- PDF po jeziku: `rulesDocumentUrl(rules, language)` – `documentUrls[language]`, inače hrvatski
  `documentUrl` (hrvatska verzija je obvezujuća).
- `RulesService`: `GET /rules`, `POST /rules/accept`, `GET /rules/acceptances`.

### shop
Administracija webshopa (izbornik: Admin). Sve pod `environment.apiUrl + "/shop/admin"`:
- `ShopProductsComponent` – proizvodi s varijantama (veličina, boja) i vlastitim stanjem; slike se
  dodaju nakon spremanja. `GET|POST /products`, `PUT|DELETE /products/{id}`,
  `POST|PUT /products/{id}/images`, `DELETE /products/{id}/images/{imageId}`.
- `ShopOrdersComponent` – narudžbe; plaćene idu u BoxNow paketomat i ovdje se označavaju poslanima.
  `GET /orders`, `PUT /orders/{id}/status`.
- `ShopStockComponent` – skladište po varijanti, primke/otpisi/inventura i povijest.
  `GET /stock`, `POST /stock/{variantId}`, `GET /stock/{variantId}/movements`.
- `ShopPromoCodesComponent` – postotak ili iznos popusta po komadu. `GET|POST /promo-codes`,
  `PUT|DELETE /promo-codes/{id}`.
- `ShopStatsComponent` – posjete (bez kolačića) i prodaja. `GET /stats?days=`.
- `ShopSettingsComponent` – cijena i besplatna dostava, popust za klijente studija, e-mail za
  narudžbe. `GET|PUT /settings`.
- Slike proizvoda: `environment.apiUrl + "/shop/images/{imageId}"`. Cijene formatira
  `utils/format-price.ts`.

### time-slots
`TimeSlotsComponent`, `TimeSlotFormComponent`.
`TimeSlotService`: `GET /time-slots/all` (admin), `GET /time-slots` (trener), `POST /time-slots/available`,
`GET /time-slots/recurring/available/{coachId}`, `POST /time-slots/coach`, `POST /time-slots/`,
`PUT /time-slots/{id}`, `GET /time-slots/{id}/coach/{coachId}/activity`.
`GET /api/time-slots/all` vraća `status` = `true` dok barem jedan trener nudi slot (aktivnost je po
treneru). Gumb aktivnosti (oko) prikazuje se samo treneru, jer administrator nema svoj `coachId`.

### trainings
- `TrainingsComponent` (popis; prikaz ovisi o ulozi), `TrainingFormComponent` (Admin/Coach),
  `TrainingDetailsComponent` (samo za čitanje), `TrainingProgressComponent` (trend snage, maksimalna
  težina po vježbi, ponavljanja, treninzi po tjednu, serije po mišićnoj skupini; Chart.js; izbor
  klijenta za ne-klijente), `TrainingTemplatesComponent` (predlošci trenera, administratori vide sve;
  predložak se dodjeljuje klijentima), `PersonalRecordsComponent` (rekordi koje računa API iz
  završenih treninga).
- Trener prijavljen kao klijent (`profile.isCoachInClientProfile` iz `GET /profile`): u
  `TrainingsComponent` izbor prikaza **Kalendar** (zadano) / **Tablica**, stupac Stanje i gumb
  **Uvezi treninge**. API mu vraća i planirane treninge. `TrainingsCalendarComponent`
  (`components/trainings-calendar`, mjesec od ponedjeljka, `month-calendar.ts`: `monthWeeks`,
  `dayKey`, `weekdayNames`, `monthTitle`; plavo ispunjeni odrađeni, plavo obrubljeni s točkom u tijeku
  (klasa `running`), narančasto planirani; `aria-label` dana navodi stanje svakog treninga) i
  `TrainingImportComponent` (`components/training-import`, DynamicDialog: .xlsx/.csv do 5 MB,
  `.numbers` samo uputa za izvoz, predložak `Apex_predlozak_treninzi.xlsx`, rezultat s brojem
  uvezenih/preskočenih i greškama po retku; `models/training-import.ts`).
- Stanje treninga (`models/training.ts`): `trainingState` (planned / inProgress / completed iz `isCompleted`
  i `startedAt`), `runningMinutes`, `durationLabel` („23 min“, „1 h 05 min“), `MAX_TRAINING_HOURS` (6, kao
  validator API-ja). `TrainingsComponent` pri učitavanju postavlja `training.state` za filtar **Sva stanja**
  i sortiranje. Za osoblje umjesto kućice Odrađen: stupac Stanje (oznaka s ikonom) i gumb po stanju –
  `markCompleted` (odmah, toast `key="trainingUndo"` s gumbom Poništi 8 s), `endTraining` (potvrda;
  `PUT /trainings/{id}/times` s krajem sada, a kad je početak stariji od 6 h samo `completion`; samo taj
  trening, ne cijela sesija), `markPlanned` (bez vremena i pulsa odmah uz Poništi, inače potvrda pa
  `times` null/null i `completion` false, bez Poništi jer API pri promjeni vremena briše puls).
- Potpis treninga: `training.signature` iz `GET /trainings` (`createdBy`, `startedBy`, `endedBy`, `completedBy`, svaki
  `{ name, role }` ili null; `name` null za osoblje studija kad gleda klijent). `TrainingDetailsComponent` ga
  ispisuje (`personLabel`, „Studio“ bez imena), a `savedByStaff` (uloga autora Administrator ili Staff) u tablici
  daje oznaku „Nije spremio trener“.
- `TrainingService`: `GET|POST /trainings`, `PUT|DELETE /trainings/{id}`, `PUT /trainings/{id}/completion`,
  `PUT /trainings/{id}/times` (`{ startedAt, endedAt }`),
  `POST /trainings/import` (multipart, polje `file`), `GET /trainings/import/template` (blob).
- `TrainingTemplateService`: `GET|POST /training-templates`, `PUT|DELETE /training-templates/{id}`,
  `POST /training-templates/{id}/assign` (`{ clients, date, notifyClient }`).
- `PersonalRecordService`: `GET /personal-records` (s parametrima).

### user-sessions
`UserSessionsComponent` – zadnje sesije korisnika i opoziv. `UserSessionService`:
`GET /user-sessions`, `GET /user-sessions/{userId}`, `POST /user-sessions/{sessionId}/revoke`.
Status završene prijave dolazi iz `revokeReason` (`NewLogin`, `PasswordChanged`, `Administrator`, `Logout`); nepoznat ili
prazan razlog prikazuje se kao istekla sesija.

### users
- `UsersComponent`, `UserFormComponent`, `LogsComponent` (zapisnici jednog dana: sažetak, greške
  grupirane po uzroku, detalji sa stack traceom i svi zapisi istog zahtjeva).
- `UserService`: `GET /users`, `GET /users/{id}`, `POST /users/`, `PUT|DELETE /users/{id}`,
  `POST /users/reset-password`, `GET /background-jobs/dashboard-token`.
- `LogService`: `GET /logs?level=&take=500[&file=][&search=]`, `GET /logs/request?requestId=[&file=]`.

### workouts
- `WorkoutsComponent` – popis vježbi; upravljanje za Admin/Coach (`validateUserRole`), klijenti samo
  pregledavaju. Uvoz iz `.xlsx` (predložak `assets/templates/workouts-import-template.xlsx`) i favoriti.
- `WorkoutFormComponent` – prihvaća YouTube poveznice (`watch?v=`, `youtu.be/`, `shorts/`, `/embed/`,
  `/live/`).
- `WorkoutTypesComponent` – sve vrste vježbi s brojem vježbi; administrator preimenuje/briše.
- `WorkoutService`: `GET|POST /workouts`, `PUT|DELETE /workouts/{id}`, `POST /workouts/import`,
  `PUT|DELETE /workouts/{id}/favorite`, `GET|POST /workout-types`, `PUT|DELETE /workout-types/{id}`.

### Aktivno/neaktivno po modelu (iz `CLAUDE.md`)

| Model | Polje | Značenje |
|---|---|---|
| `Client`, `Coach`, `Administrator`, `User`, `Role` | `isDeleted: boolean` | `true` = neaktivan |
| `TimeSlot`, `RecurringAppointment` | `status: boolean` | `true` = aktivan |

---

## 6. Naslovna stranica (`features/landing`)

> **Stanje po granama:** ovo poglavlje opisuje naslovnu stranicu s grane `test`
> (https://test.apex-performance.fit), koja čeka odobrenje vlasnika za produkciju. Na grani
> `production` `LandingComponent` u konstruktoru samo preusmjerava na `/authentication/login`, pa
> https://apex-performance.fit otvara prijavu; tamo nema ni stavke izbornika „Naslovna stranica"
> ni datoteka `reveal.directive.ts`, `landing.component.spec.ts` i `reveal.directive.spec.ts`.
> Kad naslovna stranica ode na produkciju, ovu napomenu treba obrisati.

`LandingComponent` je na ruti `/`, izvan `AdminLayout`-a, s vlastitim stilovima
(`landing.component.scss`). Prijavljeni korisnik u zaglavlju dobiva gumb „otvori aplikaciju"
(`/admin/dashboard`), neprijavljeni gumb za prijavu (`/authentication/login`).

### 6.1 Sekcije

| Redoslijed | Sekcija | Sadržaj |
|---|---|---|
| 1 | Zaglavlje (`header.topbar`) | Logo, izbor jezika, prekidač teme, prijava / otvori aplikaciju |
| 2 | Hero | Fotografija `assets/images/landing/trener.jpg`, naslov, gumbi „Online coaching" i „Private coaching" (`ask(program)`) |
| 3 | Programi | Online coaching s cijenama paketa i baznom cijenom ispod svake (`GET api/price-lists/trainings/packages`; dok API ne odgovori ili ako ne uspije, prikazuje se konstanta `OnlinePackages`: 8 treninga 280 €, 10 → 320 €, 12 → 360 €, bez bazne cijene); Private coaching „po dogovoru" |
| 4 | Koraci | Tri koraka (`landing.step1..3`) |
| 5 | Izjave klijenata | Samo ako `showTestimonials` (vidi 6.3) |
| 6 | Česta pitanja | 6 pitanja (`landing.faq.q1..6` / `a1..6`) kao `<details>` |
| 7 | Forma za upit (`id="upit"`) | Vidi 6.2; ispod uvoda gumb „Pišite na WhatsApp" (`whatsApp()`) |
| 8 | Aplikacija | Poveznice na App Store i Google Play (testna verzija) |
| 9 | Podnožje | Pravila privatnosti, WhatsApp, Cjenici (`/cjenici`), Postavke kolačića, prijava, © godina |
| – | Gumb za upit (mobitel) | `.sticky-cta` na dnu ekrana (samo ispod 768px) kad je hero prijeđen (`scrollY > 600`), a obrazac `#upit` nije na ekranu i traka za kolačiće nije otvorena (`showStickyCta`) |

Gumbi programa pozivaju `ask(program)`: odabiru program u formi i glatko skrolaju do `#upit`.

### 6.2 Forma za upit → `POST /api/inquiries`

Stanje forme je u signalima (`program`, `name`, `email`, `phone`, `message`, `consent`, `website`,
`state`). `valid` zahtijeva: ime, e-mail koji odgovara `/^\S+@\S+\.\S+$/`, poruku od barem 5 znakova
i označenu privolu (s poveznicom na pravila privatnosti na jeziku posjetitelja).

`send()` šalje `POST ${environment.apiUrl}/inquiries` s tijelom:

```json
{ "program": "OnlineCoaching | PrivateCoaching", "name": "...", "email": "...",
  "phone": "... ili null", "message": "...", "website": "" }
```

- **Honeypot**: polje `website` je skriveno (`label.trap`, `aria-hidden`, `tabindex="-1"`); ljudi ga
  ostavljaju praznim, spam skripte ga popune. Vrijednost se šalje API-ju.
- **Stanja** (`state`): `idle` → `sending` → `sent` (potvrda + „pošalji novi upit") ili `error`;
  odgovor **429** postavlja `limit` i prikazuje posebnu poruku o previše pokušaja.
- **Poruke o greškama:** gumb je onemogućen samo dok traje slanje. Klik na **Pošalji upit** s nepotpunom
  formom postavlja `submitted`, prikazuje poruku ispod svakog polja kojem nešto nedostaje (`errors()`:
  `name`, `email`, `message`, `consent`; ključevi `landing.form.required.*`, `.field-error` s `id`
  `inquiry-<polje>-error`, polje dobiva `aria-invalid` i `aria-describedby`) i fokusira prvo takvo polje
  (`id="inquiry-<polje>"`). Ne šalje se ništa. `newInquiry()` vraća `submitted` na `false`.
- Kad je odabran **Private coaching**, ispod izbora programa piše da su to treninzi uživo u teretanama u
  Rijeci (`landing.form.privateNote`).
- **Nakon slanja:** potvrda uz gumb za WhatsApp i „Pošalji novi upit“. Ako je posjetitelj prihvatio
  analitičke kolačiće (`window.apexAnalyticsLoaded`), `trackLead()` šalje Google Analytics događaj
  `generate_lead` s parametrom `program`; bez privole ne šalje ništa. U Google Analyticsu taj događaj treba
  označiti kao ključni događaj (konverziju) da se vidi broj upita.

WhatsApp: konstanta `WhatsAppNumber` (`385993544895`, trenerov broj) u `landing.component.ts`; `whatsApp()` daje
`https://wa.me/<broj>?text=<landing.whatsapp.message>` na jeziku stranice. Obična poveznica, bez WhatsAppove
skripte i kolačića, pa ne treba privolu. Isti broj je u JSON-LD-u (`index.html`, `contactPoint`).

Pravila privatnosti po jeziku (`PrivacyPolicies`): `assets/documents/privacy_policy_hr.html`,
`privacy_policy.html` (en), `privacy_policy_it.html`, `privacy_policy_de.html`.
Točka 5 pravila ("Podaci na vašem uređaju i kolačići") opisuje nužnu pohranu (kolačić prijave, `theme`, jezik,
`cookie-consent`, `sessionEnded`, `apex-splash`) i Google Analytics uz privolu; mijenja li se što web sprema
u preglednik ili se dodaje novi alat treće strane, treba ažurirati tu točku u sve 4 verzije i ponovno izraditi
PDF-ove (Chromium, A4, `printBackground`).

### 6.3 Primjeri izjava klijenata

`Testimonials` su privremeni primjeri (označeni kao primjer, `landing.testimonials.example`).
`showTestimonials = !environment.production`, pa se na produkcijskom buildu sekcija ne prikazuje,
a na testu (development konfiguracija) prikazuje.

### 6.4 Animacije – `RevealDirective`

Selektor `[appReveal]` (programi, koraci, izjave, FAQ, forma, sekcija aplikacije):

- Dodaje klasu `reveal`, a kad element uđe u viewport (`IntersectionObserver`, `threshold: 0.12`,
  `rootMargin: "0px 0px -40px 0px"`) dodaje `in` i prestaje promatrati.
- Uz `prefers-reduced-motion: reduce` ili bez `IntersectionObserver` direktiva ne radi ništa, pa je
  element odmah vidljiv. SCSS dodatno gasi animacije hero dijela u
  `@media (prefers-reduced-motion: reduce)`.

### 6.5 Jezik i tema

- **Jezik**: nativni `<select>` sa svim jezicima iz `TranslationService.languages` (naziv jezika na
  tom jeziku); promjena poziva `setLanguage()` i sprema se u `localStorage['lang']`.
- **Tema**: `toggleTheme()` upisuje `localStorage['theme']` (`"dark"`/`"light"`, u `try/catch` zbog
  privatnog načina) i ažurira `LayoutService.layoutConfig` – ista postavka kao u aplikaciji.
  Logo i ikona (sunce/mjesec) mijenjaju se prema `isDark()`.

---

## 7. Internacionalizacija

Prijevodi su ručno napravljeni (ne koristi se `@angular/localize`).

### 7.1 `TranslationService` (`i18n/translation.service.ts`)

- Jezici (`LANGUAGES`): `hr` (Hrvatski, `hr-HR`), `en` (English, `en-GB`), `it` (Italiano, `it-IT`),
  `de` (Deutsch, `de-DE`). Tip `Language = "en" | "hr" | "it" | "de"`.
- `language` je **signal**; početna vrijednost iz `localStorage['lang']` ako je poznat jezik,
  inače **`'hr'`** (i kad `localStorage` nije dostupan).
- `effect` sprema svaku promjenu u `localStorage['lang']`.
- `locale` (computed) – locale za formatiranje datuma i brojeva; `isEnglish` (computed).
- `setLanguage(language)`.
- `t(key)` – `translations[jezik][key]`, zatim engleski, zatim sam ključ (novi tekstovi nikad se ne
  prikazuju kao ključ ako postoje na engleskom).

Komponente koje grade tekst u TypeScriptu (izbornik, page header) čitaju `language()` unutar
`effect`/`computed` da bi se osvježile pri promjeni jezika.

### 7.2 `TranslatePipe`

`{{ "menu.dashboard" | translate }}` – standalone pipe `translate`, `pure: false`, poziva
`TranslationService.t(key)`.

### 7.3 Datoteke prijevoda

| Datoteka | Sadržaj |
|---|---|
| `i18n/translations.ts` | Tip `Language`, objekt `translations` s blokovima `en` i `hr`, te uvoz `it` i `de` |
| `i18n/translations.it.ts` | `export const it: Record<string, string>` |
| `i18n/translations.de.ts` | `export const de: Record<string, string>` |

Ključevi su ravni stringovi s točkom kao imenskim prostorom, npr. `common.save`, `menu.dashboard`,
`landing.form.send`, `shop.*`, `trainings.*`, `chat.*`.

### 7.4 Pravilo za nove ključeve

Novi ključ dodaj u **sva četiri jezika**: `en` i `hr` u `translations.ts`, te u `translations.it.ts`
i `translations.de.ts`. Fallback na engleski sprječava prikaz sirovog ključa, ali tekst bi tada bio
na engleskom za hr/it/de korisnike. (`CLAUDE.md` spominje `en` i `hr`; datoteke `it` i `de` u
komentarima navode „same keys as English and Croatian".)

### 7.5 Statusi i dani iz podataka

Vrijednosti koje dolaze kao engleski nazivi prevode se u predlošku, ne u modelu:

- aktivno/neaktivno (`isDeleted` kod `Client`, `Coach`, `Administrator`, `User`, `Role`):
  `(x.isDeleted ? 'common.inactive' : 'common.active') | translate`. Getter `status` na modelima
  i dalje vraća `Active`/`Inactive` i koristi se samo za sortiranje stupca.
- status termina (`appointment.status.name`, npr. `Approved`): `('businessStatuses.' + name) | translate`.
- dan u tjednu (`TimeSlot.dayName`, `Appointment.getWeekDay()`, enum `DayOfWeek`):
  `('calendar.' + dan.toLowerCase()) | translate`. `TimeSlot.day` stiže kao broj s trenerskog
  `GET /api/time-slots`, a kao naziv dana s administratorskog `GET /api/time-slots/all`; `dayName`
  vraća engleski naziv u oba slučaja.

---

## 8. Okruženja i build

### 8.1 Okruženja (`src/environments/`)

| Datoteka | `production` | `apiUrl` | Koristi ga konfiguracija |
|---|---|---|---|
| `environment.ts` | `false` | `https://localhost:7173/api` | osnovna (bez zamjene datoteke) |
| `environment.development.ts` | `false` | `/api` (isti origin; deploy na test) | `development` |
| `environment.test.ts` | `false` | `/api` (isti origin) | `test` |
| `environment.production.ts` | `true` | `https://apex-performance.fit/api` | `production` |

Zamjena se radi kroz `fileReplacements` u `angular.json`. API mora biti na istom originu kao web jer
je prijava u kolačiću (`SameSite=Strict`, CORS bez credentialsa); zato `ng serve` kroz `proxy.conf.json`
prosljeđuje `/api` (i WebSocket) na `https://test.apex-performance.fit`.

### 8.2 Build konfiguracije (`angular.json`)

- Builder `@angular-devkit/build-angular:application`, izlaz `dist/apex-performance`
  (preglednički dio u `dist/apex-performance/browser`).
- Zadana build konfiguracija: **`production`** (budgeti: initial 2 MB upozorenje / 5 MB greška,
  stil komponente 4 kB / 10 kB; `outputHashing: all`).
- `development` i `test`: bez optimizacije, sa source mapama, `outputHashing: all`.
- `ng serve` zadano koristi `development` i proxy na testni API (`proxy.conf.json`).

### 8.3 Naredbe

| Naredba | Što radi |
|---|---|
| `npm start` (`ng serve`) | Dev server, `development` konfiguracija (testni API) |
| `ng build --configuration test` | Build prema testnom API-ju – za lokalnu provjeru |
| `ng build --configuration production` / `npm run production` | Produkcijski build (produkcijski API) |
| `npm run development` | `ng build --configuration development` (koristi ga deploy na test) |
| `npm run watch` | Build u watch načinu, `development` |
| `npm run format` | Prettier nad `js, mjs, ts, mts, d.ts, html` |
| `npm test` (`ng test`) | Karma testovi (poglavlje 11) |

Za lokalnu provjeru koristi `--configuration test`, da se slučajno ne radi s produkcijskim backendom.

### 8.4 Važno: `dist/` i `.angular/` su u gitu

Iako su build izlaz, `dist/` i `.angular/` se prate u gitu. Nakon svakog lokalnog `ng build` prije
commita vrati ih:

```bash
git checkout -- dist/ .angular/
```

### 8.5 Stilovi

`src/styles.scss` uvozi `tailwind.css`, `assets/layout/layout.scss`, `primeicons`,
`assets/demo/demo.scss` i `theme-overrides.scss`. Tailwind (`tailwind.config.js`) skenira
`./src/**/*.{html,ts,scss,css}`, koristi plugin `tailwindcss-primeui` i breakpointove
`sm 576px`, `md 768px`, `lg 992px`, `xl 1200px`, `2xl 1920px`.

---

## 9. Deploy

### 9.1 Grane

| Grana | Uloga | Workflow |
|---|---|---|
| `production` | Radna grana; push pokreće produkcijski deploy | „Deploy to Production" – čeka ručno odobrenje |
| `test` | Push pokreće deploy na test, bez odobrenja | „Deploy to Test" |

Propisani tok iz `CLAUDE.md`: promjena se radi na `production`, prebaci se (`git stash`) na `test`,
commit i push na `test`, pričeka se workflow i stvarno provjeri na https://test.apex-performance.fit,
zatim se `test` spoji u `production` i pusha; vlasnik odobrava deploy u GitHubu, a nakon toga se
provjeri status runa (`gh run view <id> --json status,conclusion`) i stvarna promjena na produkciji.

### 9.2 GitHub Actions (`.github/workflows/`)

Oba workflowa (`deploy-test.yml`, `deploy-production.yml`) su ista po strukturi:

| | Test | Produkcija |
|---|---|---|
| Okidač | `push` na `test` | `push` na `production` |
| Runner | `[self-hosted, apex-performance]` | `[self-hosted, apex-performance]` |
| GitHub Environment | `test` | `production` (zahtijeva ručno odobrenje) |
| `concurrency` | `deploy-test` | `deploy-production` (bez prekidanja tekućeg) |
| Build | `npm run development` | `npm run production` |
| `SITE_NAME` | `test.apex-performance.fit` | `apex-performance.fit` |
| `DEPLOY_PATH` | `C:\inetpub\wwwroot\apex-performance-test\wwwroot` | `C:\inetpub\wwwroot\apex-performance\wwwroot` |

Koraci:

1. `actions/checkout@v4`, `actions/setup-node@v4` (Node `20.x`), `npm install`.
2. Build (vidi tablicu); izlaz `dist/apex-performance/browser`.
3. **`version.json`** (PowerShell) – `{ "version": "<github.sha>-<vrijeme>" }` u build izlaz.
   Na njega se oslanja `VersionCheckService` za automatski reload otvorenih kartica.
4. **Sinkronizacija u wwwroot** – `robocopy <build> <DEPLOY_PATH> /MIR /R:3 /W:5` (izlazni kod ≥ 8 =
   greška).
5. **Provjera svježine** – `index.html` u `DEPLOY_PATH` mora biti mlađi od 5 minuta, inače job pada.
6. **Health check** – do 5 pokušaja `GET https://<SITE_NAME>/` (čeka se 200), jer istovremeni deploy
   backenda može kratko vratiti 503.

### 9.3 Kako frontend završava u wwwrootu API-ja

`DEPLOY_PATH` frontenda je mapa `wwwroot` unutar IIS mape API-ja. U repozitoriju backenda
(`apex-performance`) deploy kopira API u `C:\inetpub\wwwroot\apex-performance` (odnosno
`…-test`) s `robocopy /MIR … /XD Logs wwwroot …`, tj. ne dira `wwwroot`, a `Program.cs` poslužuje
statičke datoteke (`UseStaticFiles`) i za ostale putanje vraća `index.html`
(`MapFallbackToFile("index.html", …)`), što omogućuje Angular routing na istoj domeni s `/api`.

### 9.4 Stare konfiguracije

`production-pipeline.yml`, `test-pipeline.yml` i `test-pipelines.yml` u korijenu su Azure DevOps
pipelinei (`NodeTool@0`, `ArchiveFiles@2`, `PublishBuildArtifacts@1`) iz vremena prije prelaska na
GitHub. `vercel.json` sadrži rewrite svih putanja na `/index.html`. Aktivni deploy su GitHub Actions
workflowi iz 9.2.

---

## 10. Dokumenti

### 10.1 Što se poslužuje

`src/assets/documents/` (kopira se u build kao asset):

| Dokument | Datoteke |
|---|---|
| Pravila privatnosti (HTML) | `privacy_policy.html` (en), `privacy_policy_hr.html`, `privacy_policy_it.html`, `privacy_policy_de.html` |
| Pravila privatnosti (PDF) | `privacy_policy.pdf`, `privacy_policy_hr.pdf`, `privacy_policy_it.pdf`, `privacy_policy_de.pdf` |
| Pravila suradnje za individualne treninge | `pravila-individualni-treninzi-v1.1[-en|-it|-de].pdf`, `pravila-individualni-treninzi-v1.2[-en|-it|-de].pdf`, `pravila-individualni-treninzi-v1.3[-en|-it|-de].pdf` (bez sufiksa = hrvatski) |

HTML pravila privatnosti otvara naslovna stranica (6.2); PDF pravila suradnje dolaze preko API-ja
(`Rules.documentUrl` / `documentUrls`) u dijalogu za prihvaćanje i na profilu.

### 10.2 Izvori i generiranje (`tools/documents/`)

| Datoteka | Namjena |
|---|---|
| `src/privacy-<lang>.html` | Izvor pravila privatnosti (hr, en, it, de) |
| `src/rules-<lang>.html` | Izvor pravila suradnje (hr je obvezujući; ostali su prijevodi) |
| `src/privacy_style.css`, `src/rules_style.css` | Stilovi |
| `build.py` | Gradi stranice u Apex Performance izgledu (fontovi Michroma i Lato i logo ugrađeni, svaka stranica je jedna datoteka) |
| `pdf.js` | Ispisuje izgrađenu stranicu u PDF (Playwright Chromium, A4; za pravila podnožje s brojem stranice) |
| `README.md` | Upute |

Postupak (iz `tools/documents/README.md`; treba Python 3 i Node s Playwrightom):

```bash
npm i --no-save --prefix /tmp/apex-fonts @fontsource/lato @fontsource/michroma
python3 tools/documents/build.py /tmp/apex-fonts/node_modules/@fontsource src/assets/images/logo_light.svg /tmp/apex-docs
node tools/documents/pdf.js /tmp/apex-docs/web/privacy_policy_it.html src/assets/documents/privacy_policy_it.pdf privacy
node tools/documents/pdf.js /tmp/apex-docs/rules/rules-it.print.html src/assets/documents/pravila-individualni-treninzi-v1.1-it.pdf
```

- `build.py <fontovi> <logo svg> <izlaz>`: `privacy-<lang>.html` → `web/privacy_policy[_<lang>].html`
  i `android/privacy-policy-<lang>.html`; `rules-<lang>.html` → `rules/rules-<lang>.print.html`.
- `pdf.js <stranica.html> <izlaz.pdf> [rules|privacy]` (zadano `rules`).
- `web/*.html` ide u `src/assets/documents/`, `android/*.html` u `play-store/privacy-policy/` u
  repozitoriju `apex-performance-android`.
- Nova verzija pravila dobiva novo ime datoteke i novu `RulesDocuments` verziju u API-ju, kako bi je
  klijenti ponovno prihvatili. Prihvaćeni hrvatski PDF v1.1 ostaje nepromijenjen.

---

## 11. Testovi

- Okvir: **Karma + Jasmine** preko `@angular-devkit/build-angular:karma` (target `test` u
  `angular.json`, `tsconfig.spec.json`, polyfills `zone.js` i `zone.js/testing`). Zasebne
  `karma.conf.js` datoteke nema, pa se koristi zadana konfiguracija buildera
  (`karma-chrome-launcher`, `karma-jasmine`, `karma-coverage`, `karma-jasmine-html-reporter`).
- Specovi: `tsconfig.spec.json` uključuje `src/**/*.spec.ts`; spec datoteka stoji uz datoteku koju
  testira (npr. `i18n/translation.service.spec.ts`, `i18n/translations.spec.ts`,
  `guards/admin.guard.spec.ts`, `features/landing/reveal.directive.spec.ts`). Zajednički pomoćni kod
  za testove je u `src/testing/` (npr. `jwt.ts` s `fakeJwt()` za nepotpisane JWT-ove, jer aplikacija
  tokene samo dekodira). Schematics u `angular.json` imaju `skipTests: true`, pa `ng generate` ne
  stvara specove automatski.
- `i18n/translations.spec.ts` provjerava da `hr`, `it` i `de` imaju sve ključeve iz `en`, što je
  automatska provjera pravila iz 7.4.
- Pokretanje:

```bash
npm test                                   # ng test, interaktivno (Chrome)
npm run test:ci                            # jednom, bez prozora (ChromeHeadless)
```

  Pokriveno testovima:

| Područje | Spec |
|---|---|
| Prijevodi: svi ključevi na sva četiri jezika, bez praznih tekstova | `i18n/translations.spec.ts` |
| `TranslationService`, `TranslatePipe` | `i18n/translation.service.spec.ts`, `i18n/translate.pipe.spec.ts` |
| `AuthenticationService`: uloge, dozvole, istek tokena, odjava | `features/authentication/services/authentication.service.spec.ts` |
| `AdminGuard`, `roleGuard` (i da svaka ruta s ulogama ima guard) | `guards/*.spec.ts` |
| `DefaultInterceptor`: `Authorization` zaglavlje, overlay i `SKIP_LOADER`, 401 (brisanje tokena, `sessionStorage['sessionEnded']`, osim za odjavu), 403 → `forbidden`, 500 → `error`, ostale greške pozivatelju | `interceptors/default.interceptor.spec.ts` |
| `LayoutService`: spremljena tamna tema primijenjena pri pokretanju, `"light"` pri gašenju | `layout/service/layout.service.spec.ts` |
| Napredak klijenta: `parseReps` (raspon, decimalni zarez, „30 s"), `toWorkoutPoints`, indeks snage (Epley), najveća težina, treninzi po tjednu, mišićne skupine, serije po skupini bez drop setova, postotna promjena | `features/trainings/components/training-progress/training-progress.spec.ts` |
| Kalendar i uvoz treninga: `monthWeeks`, `weekdayNames`, `monthTitle`, `trainingImportFileKind`, `trainingImportMessage` | `features/trainings/components/trainings-calendar/month-calendar.spec.ts` |
| Stanje i potpis treninga: `trainingState`, `runningMinutes`, `durationLabel`, `savedByStaff` | `features/trainings/models/training-state.spec.ts` |
| `getTranslation` (rezervni jezici HR → EN, ostali → EN → HR, JSON string) | `features/workouts/models/localized-property.spec.ts` |
| `getErrorMessage` i `errorCodeMessage` na sva četiri jezika; svaki kod ima tekst u svakom jeziku (i nema viška) | `constants/error-codes.spec.ts` |
| `describeUserAgent` (preglednik · sustav, mobilne aplikacije) | `features/user-sessions/models/user-session.spec.ts` |
| `DateExtensions` (vrijeme na datum, dani u tjednu) | `shared/extensions/date-extensions.spec.ts` |
| `initialsOf`, `UserPictureService.url` | `shared/components/user-avatar/user-picture.service.spec.ts` |
| Samo na grani `test`: `LandingComponent` (cijene, česta pitanja, primjeri izjava samo izvan produkcije, obrazac za upit sa stanjima `sent`/`limit`/`error`, jezik, tema) i `RevealDirective` | `features/landing/*.spec.ts` |

  Na grani `production` je 89 testova (stanje 2026-12-09), svi prolaze; s ispravkama nalaza 1 i 3
  (grana `fix/error-messages-i18n`) 100 testova (2026-12-10).

  Za headless pokretanje (CI, poslužitelj bez prikaza) `CHROME_BIN` mora pokazivati na izvršnu
  datoteku Chromea/Chromiuma, a preglednik se bira s `--browsers=ChromeHeadless`.
  Chrome kao root (npr. u kontejneru) traži `--no-sandbox`: tada `CHROME_BIN` neka pokazuje na malu
  skriptu izvan repozitorija koja poziva Chrome s `--no-sandbox "$@"`; konfiguracija u repozitoriju
  se ne mijenja.

---

## 12. Poznata ograničenja i nalazi

Uočeno pri pisanju dokumentacije i testova. Sve točke su riješene (2026-12-10).

| # | Što | Gdje | Zašto je važno | Prijedlog |
|---|---|---|---|---|
| 1 | **Riješeno.** Poruke grešaka API-ja bile su samo na engleskom | `constants/error-codes.ts` (`ERROR_CODE_MESSAGES`, `getErrorMessage`), koriste ih 34 datoteke (uglavnom forme) | Sučelje je zadano na hrvatskom (i talijanskom, njemačkom), a poruka greške (npr. „This email already exists.") ostaje engleska | Ključevi `errors.<kod>` u `translations*.ts` (hr, en, it, de), `getErrorMessage` prevodi kroz `TranslationService`; test provjerava da svaki kod ima tekst u svakom jeziku |
| 2 | **Riješeno.** Dokumentacija je opisivala naslovnu koja je bila samo na `test` grani | `docs/KORISNICKI_PRIRUCNIK.md` pogl. 3 | – | Naslovna je na produkciji od 2026-12-10, napomena je uklonjena |
| 3 | **Riješeno.** Komentar uz `LocalizedProperty` navodio je samo `HR, EN, IT` | `features/workouts/models/localized-property.ts` | Aplikacija ima i `de`; za njemački `getTranslation` uzima EN pa HR, što je u redu, ali komentar zbunjuje | Komentar navodi jezike API-ja (HR, EN, IT) i da za `de` vrijedi EN pa HR |


### Tablice kao kartice na mobitelu

Globalna klasa `table-cards` u `src/styles.scss` (ispod 600 px) prikazuje retke `p-table` kao kartice: zaglavlje
se skriva, ćelija `card-title` ide prva, `card-status` uz nju, ostale ćelije pokazuju naziv stupca iz atributa
`data-label` (`[attr.data-label]="'kljuc' | translate"`), a `card-actions` ide zadnja i drži sve gumbe vidljive.
Ćelija bez `data-label` (npr. komentar kad ga nema) nema oznaku. Primijenjeno na `trainings`, `clients`,
`appointment-requests` i `pending-appointments` (`styleClass="table-cards"`).

### Potvrde za Odobri i Odbij

`shared/extensions/appointment-confirmations.ts`: `confirmApproveOrDecline` (globalni `ConfirmationService`, fokus na
Odustani), `appointmentConfirmMessage` (termin na čekanju: vrijeme, klijenti, kredit) i `requestConfirmMessage`
(zahtjev: pošiljatelj, vrijeme; kod otkazivanja upozorenje da se otkazuje cijeli termin, kod pridruživanja kredit).
Koriste ih `pending-appointments`, `appointment-requests` i `appointments-requests-list` (nadzorna ploča); svaki drži
`busyId` dok zahtjev traje i greške prikazuje porukom (`getErrorMessage`).
