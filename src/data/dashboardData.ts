import { DashboardData } from '../types';

export const dashboardData: DashboardData = {
  trafficSources: [
    { name: 'AI', value: 55, changePercentage: 37.5, isIncrease: true },
    { name: 'Direct', value: 1593, changePercentage: 35.1, isIncrease: true },
    { name: 'Referral', value: 166, changePercentage: 16.1, isIncrease: true },
    { name: 'Social', value: 12, changePercentage: 60.0, isIncrease: false },
    { name: 'Organic', value: 4782, changePercentage: 9.3, isIncrease: true },
    { name: 'Email', value: 7, changePercentage: 65.2, isIncrease: false },
    { name: 'Paid', value: 2, changePercentage: 66.7, isIncrease: false }
  ],
  metrics: {
    totalRevenue: 1303.70,
    purchases: 15,
    purchasesChange: 7.1,
    purchasesIncrease: true,
    beginCheckout: 24,
    beginCheckoutChange: 14.3,
    beginCheckoutIncrease: false,
    addToCart: 29,
    addToCartChange: 29.3,
    addToCartIncrease: false,
    productViews: 1105,
    productViewsChange: 9.2,
    productViewsIncrease: true,
    landing: 6719,
    landingChange: 5.7,
    landingIncrease: true,
    users: 6859,
    usersChange: 7.3,
    usersIncrease: true
  },
  funnelSteps: [
    {
      name: 'Users → Purchases',
      value: 0.22,
      targetPercentage: 0,
      status: 'neutral'
    },
    {
      name: 'Begin Checkout → Purchase',
      value: 62.5,
      targetPercentage: 45,
      status: 'above'
    },
    {
      name: 'Add to Cart → Begin Checkout',
      value: 82.8,
      targetPercentage: 40,
      status: 'above'
    },
    {
      name: 'Product View → Add to Cart',
      value: 2.6,
      targetPercentage: 12,
      status: 'below'
    },
    {
      name: 'Landing → Product View',
      value: 16.4,
      targetPercentage: 50,
      status: 'below'
    },
    {
      name: 'Homepage → Product View',
      value: 17.23,
      targetPercentage: 50,
      status: 'below'
    },
    {
      name: 'Collections LP → Product View',
      value: 36.82,
      targetPercentage: 50,
      status: 'below'
    },
    {
      name: 'Custom LPs → Product View',
      value: 25.4,
      targetPercentage: 50,
      status: 'below'
    }
  ],
  deviceSegments: [
    {
      device: 'desktop',
      label: 'desktop',
      landingToProductView: '11.97%',
      pdpToCart: '3.74%',
      cartToCheckout: '86.36%',
      checkoutToPurchase: '47.37%',
      usersToPurchases: '0.18%',
      users: '77.16%'
    },
    {
      device: 'mobile',
      label: 'mobile',
      landingToProductView: '29.27%',
      pdpToCart: '4.31%',
      cartToCheckout: '44.44%',
      checkoutToPurchase: '62.5%',
      usersToPurchases: '0.35%',
      users: '22.44%'
    },
    {
      device: 'tablet',
      label: 'tablet',
      landingToProductView: '30.77%',
      pdpToCart: '12.5%',
      cartToCheckout: '100%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.41%'
    }
  ],
  sourceSegments: [
    {
      source: 'ph.search.ya...',
      label: 'ph.search.ya...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'redirect.soari...',
      label: 'redirect.soari...',
      landingToProductView: '100%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'resulthunter...',
      label: 'resulthunter...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'safe.menlos...',
      label: 'safe.menlos...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'search.avast...',
      label: 'search.avast...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'search.searc...',
      label: 'search.searc...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'shopify.com ...',
      label: 'shopify.com ...',
      landingToProductView: '100%',
      pdpToCart: '100%',
      cartToCheckout: '100%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'thetechfronti...',
      label: 'thetechfronti...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'trustpilot.ligh...',
      label: 'trustpilot.ligh...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'youtube / (n...',
      label: 'youtube / (n...',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    },
    {
      source: 'youtube.com...',
      label: 'youtube.com...',
      landingToProductView: '100%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '0.02%'
    }
  ],
  landingPageSegments: [
    {
      category: '1. Homepage',
      label: '1. Homepage',
      landingToProductView: '30.24%',
      pdpToCart: '6.19%',
      cartToCheckout: '55%',
      checkoutToPurchase: '63.64%',
      usersToPurchases: '0.66%',
      users: '16.8%'
    },
    {
      category: '2. Collections',
      label: '2. Collections',
      landingToProductView: '33.37%',
      pdpToCart: '2.07%',
      cartToCheckout: '71.43%',
      checkoutToPurchase: '60%',
      usersToPurchases: '0.43%',
      users: '15.93%'
    },
    {
      category: '3. Products',
      label: '3. Products',
      landingToProductView: '92.5%',
      pdpToCart: '2.95%',
      cartToCheckout: '75%',
      checkoutToPurchase: '33.33%',
      usersToPurchases: '0.61%',
      users: '6.92%'
    },
    {
      category: '4. Pages',
      label: '4. Pages',
      landingToProductView: '29.32%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '2.09%'
    },
    {
      category: '5. Blog',
      label: '5. Blog',
      landingToProductView: '0%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '58.48%'
    }
  ],
  newReturningSegments: [
    {
      type: 'returning',
      label: 'returning',
      landingToProductView: '34.58%',
      pdpToCart: '5.39%',
      cartToCheckout: '77.78%',
      checkoutToPurchase: '85.71%',
      usersToPurchases: '1.24%',
      users: '483'
    },
    {
      type: 'new',
      label: 'new',
      landingToProductView: '15.02%',
      pdpToCart: '3.45%',
      cartToCheckout: '68.75%',
      checkoutToPurchase: '36.36%',
      usersToPurchases: '0.13%',
      users: '6,170'
    },
    {
      type: '(not set)',
      label: '(not set)',
      landingToProductView: '10.34%',
      pdpToCart: '0%',
      cartToCheckout: '0%',
      checkoutToPurchase: '0%',
      usersToPurchases: '0%',
      users: '174'
    }
  ]
};
