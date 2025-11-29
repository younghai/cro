export const FilterBar = () => {
  return (
    <div className="filter-bar">
      <div className="filter-controls">
        <select className="filter-select">
          <option>New/returning</option>
        </select>
        <select className="filter-select">
          <option>Device category</option>
        </select>
        <select className="filter-select">
          <option>Source/medium</option>
        </select>
        <select className="filter-select">
          <option>Landing category</option>
        </select>
        <div className="date-range">
          Oct 1, 2025 - Oct 31, 2025
        </div>
      </div>
      <div className="comparison-info">
        Comparison data is previous month
      </div>
    </div>
  );
};
