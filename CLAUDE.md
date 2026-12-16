# apex-performance-web

Angular 19 admin/coach/client frontend for the Apex Performance fitness-coaching app.
Production: https://apex-performance.fit — Test: https://test.apex-performance.fit

## Branches

- `production` — the working branch. Make changes here.
- `test` — deploys to test.apex-performance.fit via the "Deploy to Test" GitHub Action, no approval needed.
- Pushing to `production` triggers "Deploy to Production". The `production` GitHub Environment only
  limits which branch may deploy; it has no required reviewer, so the deploy starts right after the push.

## Required workflow for any change

Never push straight to `production` without going through `test` first:

1. Before starting any work, `git checkout production && git pull origin production --ff-only` so the change
   is made on the latest code (no need for the user to ask). Then make the change on `production` (the working tree).
2. `git stash push -u` the changed files (or just the ones relevant to this change).
3. `git checkout test && git pull origin test --ff-only`
4. `git stash pop`
5. Commit, then `git push origin test`.
6. Wait for the "Deploy to Test" GitHub Action to finish (`gh run list --branch test`, poll with `gh run view <id>`).
7. Verify the change on https://test.apex-performance.fit before going further — actually load the page and
   check the change is real (logged-in views need a real login; do not fabricate verification).
8. `git checkout production && git pull origin production --ff-only && git merge test --no-edit`
9. `git push origin production`. The repo owner has given standing permission to push to `production`
   without asking first, once steps 1–7 are done (the change went through `test`, deployed and was
   verified there). If the push is still denied by a permission check, say so and stop; don't work
   around it.
10. Wait for the "Deploy to Production" GitHub Action (`gh run list --branch production`, then
    `gh run view <id> --json status,conclusion`). If the run is `waiting`, a required reviewer has been
    added to the `production` Environment since: tell the user it waits for their approval in GitHub,
    and don't take their word that they approved it; check the run's status again.
11. Once the run is `completed`/`success`, verify the live change on https://apex-performance.fit.

Push every change as soon as it is done: run the steps above for each change right away, all the way to
production, without asking. Don't leave a change only in the local checkout and don't hold it back to batch with
later work. A change that doesn't build or fails tests isn't done: fix it first, never push it just to have pushed.

## Branches cleanup

Always delete branches that are already merged into `production` or no longer needed, locally and on GitHub,
without being asked. Never delete `production` or `test`. A merged branch (`git fetch --prune`, then
`git branch -r --merged origin/production`) is safe to delete, unless it has an open PR (`gh pr list --state open`);
an unmerged one only when it is clearly obsolete — if unsure, or it may still be in use, ask first.
Report which branches were deleted.

## Known gotchas

- `dist/` and `.angular/` are tracked in git despite being build output. After any local `ng build`,
  run `git checkout -- dist/ .angular/` before committing so build artifacts don't pollute the diff.
- The Claude Browser pane can serve a stale cached bundle/HTML for a URL it already visited. Force a
  fresh load by appending a unique `?cb=<random>` query string when navigating after a deploy or rebuild.
- Local `ng build` configurations: `production` points at the real production API
  (`https://apex-performance.fit/api`); `development` (deployed to test) and `test` use the same-origin
  `/api`, and `ng serve` proxies `/api` to the test API (`proxy.conf.json`) — use `ng serve` or
  `--configuration test` for local verification so you don't exercise the production backend by accident.
- The login is an HttpOnly cookie (`__Host-apex_session`) set by the API, not a token in JS: the web only
  keeps the token's claims without signature in `localStorage['session']` (`AuthenticationService.saveSession`).
  The API must stay on the same origin as the page. Link tokens (password reset, mail confirmation) are sent
  as an explicit `Authorization` header on that one request and never saved.
- Active/inactive semantics differ by model: `Client`/`Coach`/`Administrator`/`User`/`Role` use
  `isDeleted: boolean` (true = inactive); `TimeSlot`/`RecurringAppointment` use `status: boolean`
  (true = active). `GET /api/time-slots/all` (admin-scoped) returns `status` = true while at least one
  coach offers the slot (activity is per coach); its `day` is the day's name, the coach endpoint's a number.
- i18n is hand-rolled: `TranslationService` (signal-based, `localStorage['lang']`, default `'hr'`),
  `TranslatePipe` (`"translate"`), keys live in `src/app/i18n/translations.ts` as dot-namespaced strings
  for both `en` and `hr` — add both when adding a new key.

## Status projekta (STATUS.md)

`STATUS.md` u korijenu repozitorija je kratki pregled stanja projekta. Iz njega se puni vlasnikov dashboard svih projekata.

- Na kraju svake sesije u kojoj si nešto promijenio ažuriraj `STATUS.md` i stavi ga u isti commit ili PR kao i samu promjenu.
- Ažuriraj: **Verzija**, **Zadnje ažurirano** (današnji datum), **Zadnje isporučeno** (najnovije gore, s datumom, najviše 6 stavki, starije briši) i **Čeka** (što je otvoreno i na kome: na tebi, na klijentu, na App Storeu ili Google Playu…).
- **Status** je jedno od: Aktivan, Čeka, Miruje, Gotov.
- **Klijent** mijenjaj samo kad znaš da se promijenio dogovor ili komunikacija. Ne izmišljaj; ako nešto ne znaš, ostavi kako je.
- Piši kratko i na hrvatskom, jedna stavka u jednom retku. Bez tajni, ključeva, lozinki i osobnih podataka (osim imena kontakt osobe).

## Dokumentacija

Dokumentaciju drži u koraku s kodom: ažuriraj je u istom commitu kao i promjenu, ne naknadno.

- `docs/KORISNICKI_PRIRUCNIK.md` za sve što korisnik vidi ili radi: nove ili promijenjene stranice, gumbe, tokove
  i prava uloga. Prati postojeću strukturu (poglavlje po ulozi), nazive gumba i polja uzmi iz hrvatskih prijevoda,
  a ono što još ne radi opiši kao „još nije dostupno“.
- `docs/TEHNICKA_DOKUMENTACIJA.md` za rute, servise, pozive API-ja, konfiguraciju i sve što treba developeru.
- Ako promjena ne traži izmjenu dokumentacije, reci to kad je prijavljuješ, umjesto da to prešutiš.
