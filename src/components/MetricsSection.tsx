import { MetricsSummary, FunnelStep } from '../types';

interface MetricsSectionProps {
  metrics: MetricsSummary;
  funnelSteps: FunnelStep[];
}

const getTargetDiff = (step: FunnelStep) => {
  if (!step.targetPercentage) return '';
  const diff = ((step.value / step.targetPercentage) * 100 - 100).toFixed(1);
  return diff;
};

export const MetricsSection = ({ metrics, funnelSteps }: MetricsSectionProps) => {
  return (
    <div className="metrics-section">
      <div className="funnel-container">
        <div className="funnel-left">
          {funnelSteps[5] && (
            <div className={`funnel-step ${funnelSteps[5].status}`}>
              <div className="step-label">{funnelSteps[5].name}</div>
              <div className="step-value">{funnelSteps[5].value}%</div>
              {funnelSteps[5].targetPercentage && funnelSteps[5].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[5].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[5])}% of the target value {funnelSteps[5].targetPercentage}%
                </div>
              )}
            </div>
          )}

          {funnelSteps[6] && (
            <div className={`funnel-step ${funnelSteps[6].status}`}>
              <div className="step-label">{funnelSteps[6].name}</div>
              <div className="step-value">{funnelSteps[6].value}%</div>
              {funnelSteps[6].targetPercentage && funnelSteps[6].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[6].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[6])}% of the target value {funnelSteps[6].targetPercentage}%
                </div>
              )}
            </div>
          )}

          {funnelSteps[7] && (
            <div className={`funnel-step ${funnelSteps[7].status}`}>
              <div className="step-label">{funnelSteps[7].name}</div>
              <div className="step-value">{funnelSteps[7].value}%</div>
              {funnelSteps[7].targetPercentage && funnelSteps[7].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[7].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[7])}% of the target value {funnelSteps[7].targetPercentage}%
                </div>
              )}
            </div>
          )}

          {funnelSteps[4] && (
            <div className={`funnel-step ${funnelSteps[4].status}`}>
              <div className="step-label">{funnelSteps[4].name}</div>
              <div className="step-value">{funnelSteps[4].value}%</div>
              {funnelSteps[4].targetPercentage && funnelSteps[4].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[4].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[4])}% of the target value {funnelSteps[4].targetPercentage}%
                </div>
              )}
            </div>
          )}

          {funnelSteps[3] && (
            <div className={`funnel-step ${funnelSteps[3].status}`}>
              <div className="step-label">{funnelSteps[3].name}</div>
              <div className="step-value">{funnelSteps[3].value}%</div>
              {funnelSteps[3].targetPercentage && funnelSteps[3].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[3].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[3])}% of the target value {funnelSteps[3].targetPercentage}%
                </div>
              )}
            </div>
          )}

          {funnelSteps[2] && (
            <div className={`funnel-step ${funnelSteps[2].status}`}>
              <div className="step-label">{funnelSteps[2].name}</div>
              <div className="step-value">{funnelSteps[2].value}%</div>
              {funnelSteps[2].targetPercentage && funnelSteps[2].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[2].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[2])}% of the target value {funnelSteps[2].targetPercentage}%
                </div>
              )}
            </div>
          )}

          {funnelSteps[1] && (
            <div className={`funnel-step ${funnelSteps[1].status}`}>
              <div className="step-label">{funnelSteps[1].name}</div>
              <div className="step-value">{funnelSteps[1].value}%</div>
              {funnelSteps[1].targetPercentage && funnelSteps[1].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[1].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[1])}% of the target value {funnelSteps[1].targetPercentage}%
                </div>
              )}
            </div>
          )}

          {funnelSteps[0] && (
            <div className={`funnel-step ${funnelSteps[0].status}`}>
              <div className="step-label">{funnelSteps[0].name}</div>
              <div className="step-value">{funnelSteps[0].value}%</div>
              {funnelSteps[0].targetPercentage && funnelSteps[0].targetPercentage > 0 && (
                <div className="step-target">
                  {funnelSteps[0].status === 'above' ? '▲' : '▼'} {getTargetDiff(funnelSteps[0])}% of the target value {funnelSteps[0].targetPercentage}%
                </div>
              )}
            </div>
          )}
        </div>

        <div className="funnel-visual">
          <svg viewBox="0 0 400 800" className="funnel-svg">
            <path d="M 50 0 L 350 0 L 300 400 L 200 700 L 100 400 Z" fill="#6eb5a5" opacity="0.7" />
          </svg>
        </div>

        <div className="funnel-right">
          <div className="metric-card">
            <div className="card-label">Users</div>
            <div className="card-value">{metrics.users.toLocaleString()}</div>
            <div className={`card-change ${metrics.usersIncrease ? 'increase' : 'decrease'}`}>
              {metrics.usersIncrease ? '▲' : '▼'} {metrics.usersChange}%
            </div>
          </div>

          <div className="metric-card">
            <div className="card-label">Landing [users]</div>
            <div className="card-value">{metrics.landing.toLocaleString()}</div>
            <div className={`card-change ${metrics.landingIncrease ? 'increase' : 'decrease'}`}>
              {metrics.landingIncrease ? '▲' : '▼'} {metrics.landingChange}%
            </div>
          </div>

          <div className="metric-card">
            <div className="card-label">Product views [users]</div>
            <div className="card-value">{metrics.productViews.toLocaleString()}</div>
            <div className={`card-change ${metrics.productViewsIncrease ? 'increase' : 'decrease'}`}>
              {metrics.productViewsIncrease ? '▲' : '▼'} {metrics.productViewsChange}%
            </div>
          </div>

          <div className="metric-card">
            <div className="card-label">Add to Cart [users]</div>
            <div className="card-value">{metrics.addToCart}</div>
            <div className={`card-change ${metrics.addToCartIncrease ? 'increase' : 'decrease'}`}>
              {metrics.addToCartIncrease ? '▲' : '▼'} {metrics.addToCartChange}%
            </div>
          </div>

          <div className="metric-card">
            <div className="card-label">Begin Checkout [users]</div>
            <div className="card-value">{metrics.beginCheckout}</div>
            <div className={`card-change ${metrics.beginCheckoutIncrease ? 'increase' : 'decrease'}`}>
              {metrics.beginCheckoutIncrease ? '▲' : '▼'} {metrics.beginCheckoutChange}%
            </div>
          </div>

          <div className="metric-card">
            <div className="card-label">Purchases [users]</div>
            <div className="card-value">{metrics.purchases}</div>
            <div className={`card-change ${metrics.purchasesIncrease ? 'increase' : 'decrease'}`}>
              {metrics.purchasesIncrease ? '▲' : '▼'} {metrics.purchasesChange}%
            </div>
          </div>
        </div>
      </div>

      <div className="revenue-card">
        <div className="revenue-label">Total revenue</div>
        <div className="revenue-value">${metrics.totalRevenue.toLocaleString()}</div>
      </div>
    </div>
  );
};
