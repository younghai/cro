import { Navigation } from './components/Navigation';
import { FilterBar } from './components/FilterBar';
import { TrafficSourcesSection } from './components/TrafficSourcesSection';
import { MetricsSection } from './components/MetricsSection';
import { SegmentsSection } from './components/SegmentsSection';
import { dashboardData } from './data/dashboardData';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>CRO funnel dashboard</h1>
        <div className="header-info">
          ⚠️ See 'RESERVED_TOTAL? →
          <a href="#" className="refresh-link">Just Refresh data</a>
        </div>
      </header>

      <Navigation />
      <FilterBar />

      <TrafficSourcesSection trafficSources={dashboardData.trafficSources} />

      <div className="dashboard-content">
        <MetricsSection
          metrics={dashboardData.metrics}
          funnelSteps={dashboardData.funnelSteps}
        />
        <SegmentsSection
          deviceSegments={dashboardData.deviceSegments}
          sourceSegments={dashboardData.sourceSegments}
          landingPageSegments={dashboardData.landingPageSegments}
          newReturningSegments={dashboardData.newReturningSegments}
        />
      </div>
    </div>
  );
}

export default App;
