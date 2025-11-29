import { Navigation } from './components/Navigation';
import { FilterBar } from './components/FilterBar';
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

      <div className="info-box">
        <div className="info-icon">👋</div>
        <div className="info-content">
          <strong>HELLO THERE!</strong>
          <p>Start by working through the metrics map and use the segment tables to gather context.</p>
          <p>Metrics in <span className="red">red</span> are <strong>below the target rate</strong>.</p>
          <p>Metrics in <span className="yellow">yellow</span> are <strong>potentially an error</strong>.</p>
          <p>You can go a layer deeper by opening pages for different metrics on the map or using the navigation</p>
        </div>
      </div>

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
