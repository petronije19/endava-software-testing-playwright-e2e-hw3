# Endava - Software Testing Fundamentals: Homework 3

SauceDemo E2E Test Automation with Playwright and TypeScript

Domaci zadatak 3 - Osnove testiranja softvera
(Endava kurs, MATF 2026).

**Autor:** Petar Popovic

## Cilj projekta

Automatizacija kompletnog korisnickog toka kupovine
na demonstracionoj aplikaciji SauceDemo.

Aplikacija: https://www.saucedemo.com/

Test obuhvata uspesnu prijavu korisnika, dodavanje
proizvoda u korpu, unos podataka kupca, pregled
porudzbine i uspesan zavrsetak kupovine.

## Tehnologije

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- GitHub Actions

## Specifikacija test slucaja

| Polje | Vrednost |
|---|---|
| Test Suite ID | TS_SAUCEDEMO_E2E |
| Test Case ID | TC_E2E_001 |
| Naziv | Uspesna kupovina proizvoda |
| Tip testa | End-to-End, funkcionalni |
| Scenario | Pozitivan |
| Prioritet | High |
| Autor | Petar Popovic |
| Zahtev | Domaci zadatak 3 |
| Okruzenje | SauceDemo |
| Browseri | Chromium, Firefox, WebKit |

### Preduslovi

- SauceDemo aplikacija je dostupna.
- Demonstracioni korisnicki nalog je aktivan.
- Izabrani proizvod je dostupan u katalogu.
- Svako izvrsavanje koristi izolovani browser context.

### Testni podaci

| Podatak | Vrednost |
|---|---|
| Korisnicko ime | standard_user |
| Lozinka | secret_sauce |
| Proizvod | Sauce Labs Backpack |
| Cena | $29.99 |
| Kolicina | 1 |
| Ime kupca | Marko |
| Prezime kupca | Petrovic |
| Postanski broj | 11000 |

Kredencijali su javni demonstracioni podaci
SauceDemo aplikacije. Podaci kupca su sinteticki.

### Koraci i ocekivani rezultati

| Korak | Akcija | Ocekivani rezultat |
|---|---|---|
| 1 | Otvoriti aplikaciju i prijaviti se | Prikazan katalog proizvoda i prazna korpa |
| 2 | Dodati Sauce Labs Backpack | Korpa sadrzi jedan proizvod |
| 3 | Otvoriti korpu | Ispravan naziv, cena, kolicina i broj stavki |
| 4 | Pokrenuti checkout i uneti podatke kupca | Prikazan pregled porudzbine |
| 5 | Proveriti pregled i zavrsiti kupovinu | Ispravne stavke i obracun ukupne cene |
| 6 | Proveriti potvrdu porudzbine | Prikazana poruka Thank you for your order! |
| 7 | Vratiti se u katalog | Korpa je prazna i proizvod se moze ponovo dodati |

### Kriterijum prolaza

Sve definisane provere moraju biti uspesne.
Neuspeh bilo koje provere rezultuje neuspesnim testom.

## Struktura projekta

```text
endava-software-testing-playwright-e2e-hw3/
|-- .github/
|   `-- workflows/
|       `-- playwright.yml
|-- fixtures/
|   `-- test-data.ts
|-- pages/
|   |-- LoginPage.ts
|   |-- InventoryPage.ts
|   |-- CartPage.ts
|   `-- CheckoutPage.ts
|-- tests/
|   `-- e2e-purchase.spec.ts
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.ts
|-- tsconfig.json
`-- README.md
```

Page Object klase izdvajaju lokatore i akcije nad
stranicama, dok test sadrzi korisnicki scenario
i provere ocekivanih rezultata.

## Instalacija

Preporuceno okruzenje: Node.js 22 i npm.

```bash
git clone https://github.com/petronije19/endava-software-testing-playwright-e2e-hw3.git
cd endava-software-testing-playwright-e2e-hw3
npm ci
npx playwright install
```

Na Linux okruzenju mogu biti potrebne dodatne
sistemske zavisnosti:

```bash
npx playwright install --with-deps
```

## Pokretanje testova

Svi konfigurisani browseri:

```bash
npm test
```

Chromium sa vidljivim browserom:

```bash
npx playwright test --project=chromium --headed
```

Provera TypeScript tipova:

```bash
npm run typecheck
```

Prikaz dostupnih testova:

```bash
npx playwright test --list
```

Provera stabilnosti - pet izvrsavanja po browseru:

```bash
npx playwright test --repeat-each=5 --retries=0 --workers=1
```

## Izvestaji i dijagnostika

HTML izvestaj:

```bash
npx playwright show-report
```

Pri neuspehu testa Playwright cuva screenshot,
video i trace za analizu uzroka neuspeha.

Stvarni rezultat i status svakog izvrsavanja
dostupni su u Playwright izvestaju.

## Continuous Integration

GitHub Actions automatski instalira zavisnosti,
proverava TypeScript tipove i izvrsava E2E test
na Chromium, Firefox i WebKit browserima.

HTML izvestaj dostupan je kao artifact izvrsavanja.

## Primenjene dobre prakse

- Page Object Model
- Odvojeni testni podaci
- Izolovani browser context
- Stabilni lokatori
- Web-first assertions
- Bez fiksnih cekanja
- Obracun novcanih vrednosti u celim centima
- Reproduktivna instalacija pomocu package-lock.json
- Cross-browser testiranje
- Automatsko CI izvrsavanje
- Dijagnostika neuspesnih testova

## Ogranicenja

Projekat obuhvata jedan pozitivan E2E scenario,
u skladu sa zahtevom domaceg zadatka.

Negativni scenariji, API testiranje, bezbednosno
testiranje i testiranje performansi nisu predmet
ovog zadatka.

Provera poreza obuhvata nenegativnu vrednost i
aritmeticku konzistentnost ukupnog iznosa, ali ne
verifikuje nezavisno konkretnu poresku stopu.

Test zavisi od dostupnosti spoljne demonstracione
aplikacije SauceDemo.

## Reference

- https://playwright.dev/docs/best-practices
- https://playwright.dev/docs/pom
- https://playwright.dev/docs/ci
- Materijali Endava kursa - Osnove testiranja softvera

## Rezultati lokalne verifikacije

Datum: 06.12.2026.

Okruzenje: Windows, Node.js 22.23.2, npm 10.9.8,
Playwright 1.65.2 i TypeScript 5.9.3.

| Provera | Rezultat |
|---|---|
| TypeScript typecheck | PASS |
| Reproduktivna instalacija (npm ci) | PASS |
| npm audit | 0 prijavljenih ranjivosti |
| Chromium headed | 1/1 PASS |
| Cross-browser regresija | 3/3 PASS |
| Chromium stability | 5/5 PASS |
| Firefox stability | 5/5 PASS |
| WebKit stability | 5/5 PASS |
| Ukupno za finalnu implementaciju | 19/19 PASS |

Testiranje stabilnosti izvrseno je bez ponovnih
pokusaja, sa jednim workerom.

Svih 15 ponovljenih izvrsavanja je uspesno zavrseno.
Ukupno trajanje stability testa: 1.1 minut.

