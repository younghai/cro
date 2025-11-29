# CRO Funnel Dashboard

A clone of the Looker Studio CRO (Conversion Rate Optimization) funnel dashboard, built with React and TypeScript.

## Features

- **BY METRICS Section**: Visual funnel flow showing user journey from landing to purchase
  - Total revenue, ARPU, Average Order Value
  - CVR (Conversion Rate) tracking
  - Funnel conversion rates with target comparisons
  - Color-coded metrics (green for above target, red for below target)

- **BY SEGMENTS Section**: Detailed breakdown tables showing:
  - Device category (desktop, mobile, tablet)
  - Source/medium traffic analysis
  - Landing page category performance
  - New vs. returning user behavior

- **Interactive Filters**:
  - New/returning users
  - Device category
  - Source/medium
  - Landing category
  - Date range selector

## Tech Stack

- React 18
- TypeScript
- Vite (build tool)
- CSS3

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
cro/
├── src/
│   ├── components/
│   │   ├── FilterBar.tsx
│   │   ├── MetricsSection.tsx
│   │   ├── Navigation.tsx
│   │   └── SegmentsSection.tsx
│   ├── data/
│   │   └── dashboardData.ts
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── types.ts
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Data Structure

The dashboard uses sample data structured to match the original Looker Studio report. Data can be easily replaced with real analytics data from your source.

## License

MIT
