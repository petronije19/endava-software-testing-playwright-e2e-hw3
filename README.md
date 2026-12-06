# SauceDemo E2E Automation — Playwright (TypeScript + POM)

Domaći zadatak 3 iz kursa **Osnove testiranja softvera (Endava kurs, MATF 2026)**.

**Autor:** Petar Popović

Projekat sadrži kompletan End-to-End (E2E) automatizovani test za aplikaciju [SauceDemo](https://www.saucedemo.com/), implementiran u **Playwright** framework-u koristeći **TypeScript** i **Page Object Model (POM)** arhitekturu.

## Pokriveni E2E korisnički tok (`TC_E2E_001`)

1. Otvaranje aplikacije (`https://www.saucedemo.com/`) i provera naslova stranice
2. Uspešno logovanje (`standard_user` / `secret_sauce`) i verifikacija preusmeravanja na `/inventory.html`
3. Dodavanje proizvoda **Sauce Labs Backpack** u korpu i provera bedža korpe (`1`)
4. Otvaranje korpe (`/cart.html`), provera naziva i cene proizvoda (`$29.99`) i pokretanje procesa naplate (`Checkout`)
5. Popunjavanje podataka za dostavu na `/checkout-step-one.html` (`First Name`, `Last Name`, `Zip/Postal Code`)
6. Pregled porudžbine na `/checkout-step-two.html` i verifikacija obračuna cene (`Subtotal + Tax = Total`)
7. Potvrda kupovine (`Finish`), provera poruke `Thank you for your order!` na `/checkout-complete.html` i povratak na početnu stranicu uz praznu korpu

## Struktura projekta

- `playwright.config.ts` — Konfiguracija Playwright-a (`baseURL`, `testIdAttribute`, reporteri, trace/video/screenshot)
- `package.json` — Zavisnosti i npm skripte za pokretanje testova
- `fixtures/test-data.ts` — Centralizovani sintetički testni podaci i očekivane poruke
- `pages/LoginPage.ts` — Page Object za stranicu prijave
- `pages/InventoryPage.ts` — Page Object za katalog proizvoda
- `pages/CartPage.ts` — Page Object za korpu
- `pages/CheckoutPage.ts` — Page Object za sve korake naplate
- `tests/e2e-purchase.spec.ts` — Glavni E2E test sa `beforeEach` hook-om i `test.step()` fazama
- `.github/workflows/playwright.yml` — GitHub Actions CI workflow za automatsko pokretanje testova

## Preduslovi i instalacija

- [Node.js](https://nodejs.org/) (v18 ili noviji)

```bash
git clone https://github.com/petronije19/saucedemo-playwright-e2e-hw3.git
cd saucedemo-playwright-e2e-hw3
npm install
npx playwright install
npx playwright test tests/e2e-purchase.spec.ts --project=chromium --headed
npx playwright show-report
```


