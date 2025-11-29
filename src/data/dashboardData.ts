import { DashboardData } from '../types';

export const dashboardData: DashboardData = {
  metrics: {
    totalRevenue: 1210.00,
    arpu: 0.19,
    averageOrderValue: 86.43,
    cvr: 0.22,
    purchases: 14,
    beginCheckout: 28,
    addToCart: 41,
    productViews: 1012,
    landing: 6359,
    users: 6393
  },
  funnelSteps: [
    {
      name: 'Begin Checkout → Purchase',
      value: 50.0,
      targetPercentage: 45,
      status: 'above'
    },
    {
      name: 'Add to Cart → Begin Checkout',
      value: 68.3,
      targetPercentage: 40,
      status: 'above'
    },
    {
      name: 'Product View → Add to Cart',
      value: 4.1,
      targetPercentage: 12,
      status: 'below'
    },
    {
      name: 'Landing → Product View',
      value: 15.9,
      targetPercentage: 50,
      status: 'below'
    },
    {
      name: 'Homepage → Product View',
      value: 17.06,
      targetPercentage: 50,
      status: 'below'
    },
    {
      name: 'Collections LP → Product View',
      value: 33.37,
      targetPercentage: 50,
      status: 'below'
    },
    {
      name: 'Custom LPs → Product View',
      value: 29.1,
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
