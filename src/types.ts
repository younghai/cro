export interface TrafficSource {
  name: string;
  value: number;
  changePercentage: number;
  isIncrease: boolean;
}

export interface MetricsSummary {
  totalRevenue: number;
  arpu?: number;
  averageOrderValue?: number;
  cvr?: number;
  purchases: number;
  purchasesChange: number;
  purchasesIncrease: boolean;
  beginCheckout: number;
  beginCheckoutChange: number;
  beginCheckoutIncrease: boolean;
  addToCart: number;
  addToCartChange: number;
  addToCartIncrease: boolean;
  productViews: number;
  productViewsChange: number;
  productViewsIncrease: boolean;
  landing: number;
  landingChange: number;
  landingIncrease: boolean;
  users: number;
  usersChange: number;
  usersIncrease: boolean;
}

export interface FunnelStep {
  name: string;
  value: number;
  percentage?: number;
  targetPercentage?: number;
  status: 'above' | 'below' | 'error' | 'neutral';
}

export interface SegmentRow {
  label: string;
  landingToProductView: string;
  pdpToCart: string;
  cartToCheckout: string;
  checkoutToPurchase: string;
  usersToPurchases: string;
  users: string;
}

export interface DeviceSegment extends SegmentRow {
  device: string;
}

export interface SourceSegment extends SegmentRow {
  source: string;
}

export interface LandingPageSegment extends SegmentRow {
  category: string;
}

export interface NewReturningSegment extends SegmentRow {
  type: string;
}

export interface DashboardData {
  trafficSources: TrafficSource[];
  metrics: MetricsSummary;
  funnelSteps: FunnelStep[];
  deviceSegments: DeviceSegment[];
  sourceSegments: SourceSegment[];
  landingPageSegments: LandingPageSegment[];
  newReturningSegments: NewReturningSegment[];
}
