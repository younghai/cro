import { TrafficSource } from '../types';

interface TrafficSourcesSectionProps {
  trafficSources: TrafficSource[];
}

export const TrafficSourcesSection = ({ trafficSources }: TrafficSourcesSectionProps) => {
  return (
    <div className="traffic-sources-section">
      {trafficSources.map((source) => (
        <div key={source.name} className="traffic-source-card">
          <div className="source-label">Users from {source.name}</div>
          <div className="source-value">{source.value.toLocaleString()}</div>
          <div className={`source-change ${source.isIncrease ? 'increase' : 'decrease'}`}>
            {source.isIncrease ? '↑' : '↓'} {source.changePercentage.toFixed(1)}%
          </div>
        </div>
      ))}
    </div>
  );
};
