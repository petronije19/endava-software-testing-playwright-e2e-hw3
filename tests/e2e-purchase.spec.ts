import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { TEST_DATA } from '../fixtures/test-data';

test.describe('TS_SAUCEDEMO_E2E: Kompletni korisnički tok kupovine', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
  });

  test('TC_E2E_001: Uspešno logovanje, dodavanje proizvoda u korpu i kompletna kupovina', async ({
    page,
  }) => {
    await test.step('1. Prijava korisnika sa validnim kredencijalima', async () => {
      await expect(page).toHaveTitle(TEST_DATA.messages.loginPageTitle);
      await expect(loginPage.loginButton).toBeVisible();

      await loginPage.login(
        TEST_DATA.credentials.username,
        TEST_DATA.credentials.password
      );

      await expect(page).toHaveURL(/.*inventory\.html/);
      await expect(inventoryPage.pageTitle).toHaveText(TEST_DATA.messages.inventoryHeading);
    });

    await test.step('2. Dodavanje proizvoda u korpu i provera stanja korpe', async () => {
      await inventoryPage.addProductToCart(TEST_DATA.product.slug);

      await expect(inventoryPage.removeFromCartButton(TEST_DATA.product.slug)).toBeVisible();
      await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    await test.step('3. Pregled korpe i pokretanje procesa naplate (Checkout)', async () => {
      await inventoryPage.openCart();

      await expect(page).toHaveURL(/.*cart\.html/);
      await expect(cartPage.pageTitle).toHaveText('Your Cart');
      await expect(cartPage.checkoutButton).toBeVisible();
      await expect(cartPage.itemName).toHaveText(TEST_DATA.product.name);
      await expect(cartPage.itemPrice).toHaveText(TEST_DATA.product.expectedPrice);

      await cartPage.proceedToCheckout();
    });

    await test.step('4. Unos podataka kupca za dostavu', async () => {
      await expect(page).toHaveURL(/.*checkout-step-one\.html/);
      await expect(checkoutPage.firstNameInput).toBeVisible();

      await checkoutPage.fillCustomerInformation(
        TEST_DATA.checkoutInfo.firstName,
        TEST_DATA.checkoutInfo.lastName,
        TEST_DATA.checkoutInfo.postalCode
      );
    });

    await test.step('5. Provera pregleda porudžbine i obračuna cene', async () => {
      await expect(page).toHaveURL(/.*checkout-step-two\.html/);
      await expect(checkoutPage.finishButton).toBeVisible();
      await expect(checkoutPage.overviewItemName).toHaveText(TEST_DATA.product.name);
      await expect(checkoutPage.overviewItemPrice).toHaveText(TEST_DATA.product.expectedPrice);

      const subtotalText = await checkoutPage.subtotalLabel.innerText();
      const taxText = await checkoutPage.taxLabel.innerText();
      const totalText = await checkoutPage.totalLabel.innerText();

      const subtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''));
      const tax = parseFloat(taxText.replace(/[^0-9.]/g, ''));
      const total = parseFloat(totalText.replace(/[^0-9.]/g, ''));

      expect(subtotal + tax).toBeCloseTo(total, 2);

      await checkoutPage.finishOrder();
    });

    await test.step('6. Verifikacija potvrde porudžbine i povratak na početnu stranicu', async () => {
      await expect(page).toHaveURL(/.*checkout-complete\.html/);
      await expect(checkoutPage.completeHeader).toBeVisible();
      await expect(checkoutPage.completeText).toContainText(
        TEST_DATA.messages.orderConfirmationSubtext
      );

      await checkoutPage.backHome();

      await expect(page).toHaveURL(/.*inventory\.html/);
      await expect(inventoryPage.cartBadge).toBeHidden();
    });
  });
});
