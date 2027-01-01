# Novi par na ePozivnice

Ovo je uputstvo za autora pozivnice i AI koji radi u njegovom projektu. Koristi Node 24 i granu `main`. Glavni projekat je `pozivnice` (lokalno `D:\Code\2027\epozivnice landing page`). On sadrži API, pristup bazi, administratorski panel i kontrolnu tablu para. Svaka pozivnica je zaseban Vite projekat.

## Šta je dovoljno reći AI-ju

> Napravi novu pozivnicu po modelu Royal Elegance. Prati RSVP_INTEGRATION.md. Ana i Marko, 12. 6. 2027, slug ana-i-marko. Najviše dva pratioca, imena opciona, meniji standardni i posni, poruka i prevoz. Ostala pitanja isključi. Ostali podaci i slike su u prilogu. Nalog pravim kasnije.

> Napravio sam nalog. Event ID je … Poveži nacrt ana-i-marko, proveri bazu i objavi na main.

Za prvi korak nije potrebna lozinka para. Za drugi je dovoljan ID ako se slug, imena i datum poklapaju sa nacrtom. Ako adresa novog Vercel projekta još ne postoji, odvoji povezivanje sa bazom od objave javnog linka.

## 1. Izradi kopiju

| Model | Komanda koristi | Izvorni projekat | Podaci za izmenu |
| --- | --- | --- | --- |
| Whisper of Love | `whisperoflove` | `../pozivnica1` | `src/data.js`, objekat `design` |
| Velvet Romance | `velvetromance` | `../pozivnica2` | `src/data.js`, objekat `design` |
| Royal Elegance | `royalelegance` | `../../pozivnica 11` | `src/lib/wedding.js`, objekat `wedding` |

U glavnom projektu pokreni sledeću komandu sa stvarnim modelom, slugom i novim folderom. Poslednji opcioni argument je lokalna putanja do izvornog projekta ako je drugačija od navedene. Proveri da je lokalni `main` modela ažuran.

```sh
npm run rsvp:new -- royalelegance ana-i-marko "../ana-i-marko"
```

Komanda čita verzionisane fajlove lokalnog modela sa grane `main`, pravi zaseban Git projekat bez remote-a i upisuje `mode: "draft"` i `eventId: null`. Ne prepisuje postojeći folder. Ako je korisnik već dao samostalnu kopiju, proveri `git remote -v` i vezu sa Vercelom pre rada. Ne objavljuj klijenta na repozitorijumu ili projektu modela.

U kopiji zameni imena, datum, mesec, grad, rok, lokacije, mapu, satnicu, fotografije, tekst, inicijale na koverti, monogram, kalendar, naslov i metapodatke. Pretraži stare podatke i u JSX, SVG i HTML fajlovima. Proveri vremensku zonu odbrojavanja i kalendara, uključujući zimsko vreme. Kod modela sa biračem tema klijentu ostavi dogovorenu temu i prikaz za goste. Sačuvaj animaciju otvaranja, pristupačan dijalog, prikaz greške i animaciju slanja.

Posle izmene podataka pokreni u kopiji:

```sh
npm ci
npm run rsvp:draft -- ana-i-marko
npm run rsvp:check
npm run dev
```

`rsvp:draft` preuzima imena i datum iz pozivnice i uklanja prethodni ID. Koristi samo u novom nacrtu. Lokalni pregled je na putanji `/ana-i-marko/`. U nacrtu su vidljiva polja, a slanje i produkcijski build su blokirani. Pri promeni opcija ručno izmeni samo `rsvp.config.json` i ponovi proveru. Pre kreiranja naloga dostavi autoru tačne vrednosti `couple`, `day` i `slug`.

## 2. Podesi pitanja u rsvp.config.json

```json
{
  "mode": "draft",
  "eventId": null,
  "slug": "ana-i-marko",
  "couple": "Ana i Marko",
  "day": "2027-06-12",
  "maxAdditionalGuests": 2,
  "allowDecline": true,
  "showGuestNames": true,
  "requireGuestNames": false,
  "showMessage": true,
  "showMenu": true,
  "menuOptions": ["Standardni", "Posni"],
  "showAllergies": false,
  "showTransport": true
}
```

- Glavno ime je obavezno. Broj pratilaca je od 0 do 9 i ne uključuje glavnog gosta. Nula uklanja brojač. Isključen `allowDecline` prihvata samo potvrde dolaska.
- Za opciona imena koristi `true, false` redom za prikaz i obaveznost. Za potpuno skrivena imena koristi `false, false`, za obavezna `true, true`. Svaki pratilac zadržava svoju poziciju i kada ime nije upisano.
- Meni je opcioni izbor po osobi. Uključen meni traži jedinstvene, neprazne opcije. Prvi izbor pripada glavnom gostu, svaki sledeći odgovarajućem pratiocu.
- Prevoz i alergije su opcioni za celu prijavu. Uključi samo na zahtev para. Za alergije traži samo podatke potrebne za obrok. Poruka je opciona i pri odbijanju. Odbijenica ne šalje pratioce, menije, prevoz ni alergije.
- Rok prikazan na pozivnici je informativan. Zatvaranje prijava zavisi od statusa događaja. Za dodatna pitanja proširi i server, bazu, kontrolnu tablu, izvoz i testove. Nepoznata podešavanja prekidaju proveru.

## 3. Poveži nalog

Administrator otvara `/admin`, bira „Druga pozivnica“ i unosi novi slug, ista imena u obliku „Ana i Marko“ i isti datum. ID se vidi pod „Event ID“ na kartici naloga. Ne koristi nalog modela. Lozinku ne stavljaj u kod, uputstvo ni commit.

U glavnom projektu, sa njegovim lokalnim `.env.local`, pokreni prvo proveru, potom primenu i završnu proveru. Zameni `UUID` stvarnim Event ID-jem.

```sh
npm run rsvp -- "../ana-i-marko" --bind UUID
npm run rsvp -- "../ana-i-marko" --bind UUID --apply
npm run rsvp -- "../ana-i-marko"
```

Bez `--apply` nema upisa. Komanda proverava ID, slug, imena, datum, objavljen događaj i aktivan nalog, upoređuje opcije, a pri primeni upisuje opcije i prebacuje nacrt u `client`. Ako se podaci razlikuju, proveri pravi nalog pre nastavka. Nemoj menjati vlasnika ili pogađati ID. Za već povezan projekat pokreni komandu bez `--bind`, uz `--apply` samo kad je potrebno. Ako postoje odgovori, alat zaustavlja promene pravila koje zahtevaju pregled postojećih podataka. Nemoj brisati prijave da bi prošla provera.

## 4. Objava i provera

1. U kopiji pokreni `npm run rsvp:check` i `npm run build`. Proveri i mobilni prikaz. U Git uključi ažurirani javni JSON. Za klijenta koristi njegov GitHub repo na grani `main` i zaseban Vercel projekat. Ne prenosi `.git`, `.vercel`, `.env*`, `node_modules` ili stare buildove iz originala.
2. U glavnom `vercel.json` poveži javnu putanju sa stvarnim klijentskim projektom. Pre dodavanja proveri da putanja nije zauzeta. Vite za klijenta sam postavlja `base` na `/<slug>/`. U glavnom projektu dodaj oba pravila u niz `rewrites`, sa stvarnim domenom:

```json
[
  {"source":"/ana-i-marko","destination":"https://PROJEKAT.vercel.app"},
  {"source":"/ana-i-marko/:path*","destination":"https://PROJEKAT.vercel.app/:path*"}
]
```

3. Proveri produkcijski build glavnog sajta i objavi odobrene izmene na `main`. Otvori `https://www.epozivnice.online/ana-i-marko`. Proveri slike, CSS, muziku ako je uključena, otvaranje i formular. Klijentska kopija dozvoljava produkcijsko slanje samo na putanji svog sluga na domenu epozivnice.online sa ili bez www. Nepovezani pregledi i strani domeni ostaju bez slanja. Za namenski drugi domen uskladi proveru adrese u pozivnici, CORS na serveru i link u panelu.
4. Proveri konfiguraciju prema bazi. Za odobrenu probu na javnom linku koristi prepoznatljivu sintetičku prijavu, bez stvarnih zdravstvenih podataka. U panelu tog para proveri broj, pratioce, menije, opcije i Excel. Jasno prijavi šta je zaista testirano. Nikada ne diraj tuđe prijave. Testovi iz sledećeg odeljka rade na izdvojenim nalozima.

## Šta sačuvati pri budućim izmenama

- Svaka pozivnica nosi sopstvene `AGENTS.md`, ovaj vodič, `rsvp.config.json`, `src/RsvpForm.jsx`, `src/attendance.js`, `src/rsvp-config.mjs`, `src/rsvp.css`, Vite podešavanja i skripte za proveru. Tri repozitorijuma su samostalna. Pri zajedničkoj izmeni uskladi njihove kopije i `lib/rsvp-config.mjs` u glavnom projektu.
- Browser šalje samo javne podatke na `POST /api/rsvp`. Identitet čine `eventId` i `slug`. Isti pokušaj nakon greške zadržava `requestId`. Uspeh prikaži samo posle pozitivnog odgovora API-ja. Ne dodaj rezervni upis u Google Forms, demo ID, direktan pristup bazi ili tajne u `VITE_*`.
- Baza koristi `events`, `rsvps` i `rsvp_guests`. Redni broj pratioca počinje od 1. Upis preko `save_configured_attendance` je jedna transakcija. Nova baza zahteva migracije iz `supabase/migrations` redom do `20270101000500_configured_attendance.sql`. Ne primenjuj migracije ponovo za svakog klijenta.
- Glavni projekat koristi `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` i serverski `SUPABASE_SECRET_KEY`. Za lokalni test pokreni `npm run dev:examples` u glavnom projektu i `node --env-file=.env.local scripts/test-rsvp.mjs` u drugom terminalu. Test kreira privremene QA naloge, proverava povezivanje, upis i izolaciju i uklanja samo svoje podatke. Ne koristi ga umesto provere objavljenog linka.
