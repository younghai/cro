import { MetricsSummary, FunnelStep } from '../types';

interface MetricsSectionProps {
  metrics: MetricsSummary;
  funnelSteps: FunnelStep[];
}

export const MetricsSection = ({ metrics, funnelSteps }: MetricsSectionProps) => {
  return (
    <div className="metrics-section">
      <h2>BY METRICS</h2>

      <div className="metrics-flow">
        <div className="metric-box primary">
          <div className="metric-label">Users</div>
          <div className="metric-value">{metrics.users.toLocaleString()}</div>
          <div className="metric-arrow">↑</div>
        </div>

        <div className="flow-arrow">→</div>

        <div className="metric-box primary">
          <div className="metric-label">Landing [Users]</div>
          <div className="metric-value">{metrics.landing.toLocaleString()}</div>
          <div className="metric-arrow">↑</div>
        </div>

        <div className="flow-connector">
          <div className="connector-line"></div>
          <div className="metric-cards">
            <div className="metric-card">
              <div className="card-label">ARPU</div>
              <div className="card-value">${metrics.arpu.toFixed(2)}</div>
            </div>
            <div className="metric-card">
              <div className="card-label">Average Order Value</div>
              <div className="card-value">${metrics.averageOrderValue.toFixed(2)}</div>
            </div>
            <div className="metric-card">
              <div className="card-label">CVR (Users → Purchases)</div>
              <div className="card-value">{metrics.cvr.toFixed(2)}%</div>
            </div>
          </div>
        </div>

        <div className="metric-box primary revenue">
          <div className="metric-label">Total revenue</div>
          <div className="metric-value">${metrics.totalRevenue.toLocaleString()}</div>
          <div className="metric-arrow">↑</div>
        </div>

        <div className="funnel-steps">
          <div className="metric-box">
            <div className="metric-label">Product views [Users]</div>
            <div className="metric-value">{metrics.productViews.toLocaleString()}</div>
            <div className="metric-arrow">↑</div>
          </div>

          <div className="funnel-metric below">
            <div className="funnel-label">Landing → Product View</div>
            <div className="funnel-value">{funnelSteps[3].value}%</div>
            <div className="funnel-target">▼ {Math.abs(funnelSteps[3].value - funnelSteps[3].targetPercentage!).toFixed(1)}% of the target value {funnelSteps[3].targetPercentage}%</div>
          </div>

          <div className="metric-box">
            <div className="metric-label">Add to Cart [Users]</div>
            <div className="metric-value">{metrics.addToCart}</div>
            <div className="metric-arrow">↑</div>
          </div>

          <div className="funnel-metric below">
            <div className="funnel-label">Product View → Add to Cart</div>
            <div className="funnel-value">{funnelSteps[2].value}%</div>
            <div className="funnel-target">▼ {Math.abs(funnelSteps[2].value - funnelSteps[2].targetPercentage!).toFixed(1)}% of the target value {funnelSteps[2].targetPercentage}%</div>
          </div>

          <div className="metric-box">
            <div className="metric-label">Begin Checkout [Users]</div>
            <div className="metric-value">{metrics.beginCheckout}</div>
            <div className="metric-arrow">↑</div>
          </div>

          <div className="funnel-metric above">
            <div className="funnel-label">Add to Cart → Begin Checkout</div>
            <div className="funnel-value">{funnelSteps[1].value}%</div>
            <div className="funnel-target">▲ {Math.abs(funnelSteps[1].value - funnelSteps[1].targetPercentage!).toFixed(1)}% of the target value {funnelSteps[1].targetPercentage}%</div>
          </div>

          <div className="metric-box">
            <div className="metric-label">Purchases [Users]</div>
            <div className="metric-value">{metrics.purchases}</div>
            <div className="metric-arrow">↑</div>
          </div>

          <div className="funnel-metric above">
            <div className="funnel-label">Begin Checkout → Purchase</div>
            <div className="funnel-value">{funnelSteps[0].value}%</div>
            <div className="funnel-target">▲ {Math.abs(funnelSteps[0].value - funnelSteps[0].targetPercentage!).toFixed(1)}% of the target value {funnelSteps[0].targetPercentage}%</div>
          </div>
        </div>

        <div className="additional-funnels">
          <div className="funnel-metric below">
            <div className="funnel-label">Homepage → Product View</div>
            <div className="funnel-value">{funnelSteps[4].value}%</div>
            <div className="funnel-target">▼ {Math.abs(funnelSteps[4].value - funnelSteps[4].targetPercentage!).toFixed(1)}% of the target value {funnelSteps[4].targetPercentage}%</div>
          </div>

          <div className="funnel-metric below">
            <div className="funnel-label">Collections LP → Product View</div>
            <div className="funnel-value">{funnelSteps[5].value}%</div>
            <div className="funnel-target">▼ {Math.abs(funnelSteps[5].value - funnelSteps[5].targetPercentage!).toFixed(1)}% of the target value {funnelSteps[5].targetPercentage}%</div>
          </div>

          <div className="funnel-metric below">
            <div className="funnel-label">Custom LPs → Product View</div>
            <div className="funnel-value">{funnelSteps[6].value}%</div>
            <div className="funnel-target">▼ {Math.abs(funnelSteps[6].value - funnelSteps[6].targetPercentage!).toFixed(1)}% of the target value {funnelSteps[6].targetPercentage}%</div>
          </div>
        </div>
      </div>
    </div>
  );
};
