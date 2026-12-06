export const TEST_DATA = {
  credentials: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  product: {
    name: 'Sauce Labs Backpack',
    slug: 'sauce-labs-backpack',
    expectedPrice: '$29.99',
    quantity: 1,
  },
  checkoutInfo: {
    firstName: 'Marko',
    lastName: 'Petrovic',
    postalCode: '11000',
  },
  messages: {
    loginPageTitle: 'Swag Labs',
    inventoryHeading: 'Products',
    cartHeading: 'Your Cart',
    checkoutInformationHeading: 'Checkout: Your Information',
    checkoutOverviewHeading: 'Checkout: Overview',
    checkoutCompleteHeading: 'Checkout: Complete!',
    orderConfirmationHeading: 'Thank you for your order!',
    orderConfirmationSubtext: 'Your order has been dispatched',
  },
} as const;
