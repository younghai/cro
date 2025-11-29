export interface MetricsSummary {
  totalRevenue: number;
  arpu: number;
  averageOrderValue: number;
  cvr: number;
  purchases: number;
  beginCheckout: number;
  addToCart: number;
  productViews: number;
  landing: number;
  users: number;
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
  metrics: MetricsSummary;
  funnelSteps: FunnelStep[];
  deviceSegments: DeviceSegment[];
  sourceSegments: SourceSegment[];
  landingPageSegments: LandingPageSegment[];
  newReturningSegments: NewReturningSegment[];
}
