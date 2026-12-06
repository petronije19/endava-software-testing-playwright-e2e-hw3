import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { TEST_DATA } from '../fixtures/test-data';

function moneyToCents(text: string, prefix = ''): number {
  const value = text.trim();

  if (!value.startsWith(prefix)) {
    throw new Error(`Unexpected price label: ${text}`);
  }

  const amount = value.slice(prefix.length).trim();
  const match = /^\$(\d+)\.(\d{2})$/.exec(amount);

  if (!match) {
    throw new Error(`Invalid monetary amount: ${text}`);
  }

  return Number(match[1]) * 100 + Number(match[2]);
}

test.describe('TS_SAUCEDEMO_E2E: Kompletni korisnicki tok kupovine', () => {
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

  test('TC_E2E_001: Uspesno logovanje, dodavanje proizvoda u korpu i kompletna kupovina', async ({
    page,
  }) => {
    const { credentials, product, checkoutInfo, messages } = TEST_DATA;
    const expectedQuantity = String(product.quantity);

    await test.step('1. Prijava korisnika', async () => {
      await expect(page).toHaveURL('/');
      await expect(page).toHaveTitle(messages.loginPageTitle);
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();

      await loginPage.login(credentials.username, credentials.password);

      await expect(page).toHaveURL('/inventory.html');
      await expect(inventoryPage.pageTitle).toHaveText(messages.inventoryHeading);
      await expect(inventoryPage.cartBadge).toBeHidden();
    });

    await test.step('2. Dodavanje proizvoda u korpu', async () => {
      await expect(inventoryPage.addToCartButton(product.slug)).toBeVisible();

      await inventoryPage.addProductToCart(product.slug);

      await expect(inventoryPage.removeFromCartButton(product.slug)).toBeVisible();
      await expect(inventoryPage.addToCartButton(product.slug)).toBeHidden();
      await expect(inventoryPage.cartBadge).toHaveText(expectedQuantity);
    });

    await test.step('3. Pregled korpe', async () => {
      await inventoryPage.openCart();

      await expect(page).toHaveURL('/cart.html');
      await expect(cartPage.pageTitle).toHaveText(messages.cartHeading);
      await expect(cartPage.items).toHaveCount(1);
      await expect(cartPage.itemName).toHaveText(product.name);
      await expect(cartPage.itemPrice).toHaveText(product.expectedPrice);
      await expect(cartPage.itemQuantity).toHaveText(expectedQuantity);
      await expect(cartPage.checkoutButton).toBeEnabled();

      await cartPage.proceedToCheckout();
    });

    await test.step('4. Unos podataka kupca', async () => {
      await expect(page).toHaveURL('/checkout-step-one.html');
      await expect(checkoutPage.pageTitle).toHaveText(
        messages.checkoutInformationHeading
      );
      await expect(checkoutPage.firstNameInput).toBeVisible();
      await expect(checkoutPage.lastNameInput).toBeVisible();
      await expect(checkoutPage.postalCodeInput).toBeVisible();
      await expect(checkoutPage.continueButton).toBeEnabled();

      await checkoutPage.fillCustomerInformation(
        checkoutInfo.firstName,
        checkoutInfo.lastName,
        checkoutInfo.postalCode
      );
    });

    await test.step('5. Pregled porudzbine i provera obracuna', async () => {
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(checkoutPage.pageTitle).toHaveText(
        messages.checkoutOverviewHeading
      );
      await expect(checkoutPage.overviewItems).toHaveCount(1);
      await expect(checkoutPage.overviewItemName).toHaveText(product.name);
      await expect(checkoutPage.overviewItemPrice).toHaveText(product.expectedPrice);
      await expect(checkoutPage.overviewItemQuantity).toHaveText(expectedQuantity);

      await expect(checkoutPage.subtotalLabel).toBeVisible();
      await expect(checkoutPage.taxLabel).toBeVisible();
      await expect(checkoutPage.totalLabel).toBeVisible();

      const subtotal = moneyToCents(
        await checkoutPage.subtotalLabel.innerText(),
        'Item total:'
      );
      const tax = moneyToCents(
        await checkoutPage.taxLabel.innerText(),
        'Tax:'
      );
      const total = moneyToCents(
        await checkoutPage.totalLabel.innerText(),
        'Total:'
      );

      const expectedSubtotal =
        moneyToCents(product.expectedPrice) * product.quantity;

      expect(subtotal, 'Subtotal must match the selected product price').toBe(
        expectedSubtotal
      );
      expect(tax, 'Tax must not be negative').toBeGreaterThanOrEqual(0);
      expect(total, 'Total must equal subtotal plus tax').toBe(subtotal + tax);

      await expect(checkoutPage.finishButton).toBeEnabled();
      await checkoutPage.finishOrder();
    });

    await test.step('6. Potvrda kupovine i povratak u katalog', async () => {
      await expect(page).toHaveURL('/checkout-complete.html');
      await expect(checkoutPage.pageTitle).toHaveText(
        messages.checkoutCompleteHeading
      );
      await expect(checkoutPage.completeHeader).toBeVisible();
      await expect(checkoutPage.completeHeader).toHaveText(
        messages.orderConfirmationHeading
      );
      await expect(checkoutPage.completeText).toContainText(
        messages.orderConfirmationSubtext
      );
      await expect(checkoutPage.backHomeButton).toBeEnabled();

      await checkoutPage.backHome();

      await expect(page).toHaveURL('/inventory.html');
      await expect(inventoryPage.pageTitle).toHaveText(messages.inventoryHeading);
      await expect(inventoryPage.cartBadge).toBeHidden();
      await expect(inventoryPage.addToCartButton(product.slug)).toBeVisible();
    });
  });
});
