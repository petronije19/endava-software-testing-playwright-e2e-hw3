export const TEST_DATA = {
  credentials: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  product: {
    name: 'Sauce Labs Backpack',
    slug: 'sauce-labs-backpack',
    expectedPrice: '$29.99',
  },
  checkoutInfo: {
    firstName: 'Marko',
    lastName: 'Petrović',
    postalCode: '11000',
  },
  messages: {
    loginPageTitle: 'Swag Labs',
    inventoryHeading: 'Products',
    orderConfirmationHeading: 'Thank you for your order!',
    orderConfirmationSubtext: 'Your order has been dispatched',
  },
} as const;
