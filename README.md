# CRO Funnel Dashboard

A clone of the Looker Studio CRO (Conversion Rate Optimization) funnel dashboard, built with React and TypeScript.

## Features

- **Traffic Sources Section**: Overview cards showing user counts from different traffic sources
  - AI, Direct, Referral, Social, Organic, Email, Paid
  - Percentage change indicators with up/down arrows
  - Color-coded increases (green) and decreases (red)

- **Funnel Visualization**: Interactive funnel showing the conversion journey
  - Left: Conversion rate steps with target comparisons
  - Center: Visual funnel representation
  - Right: Key metrics (Users, Landing, Product views, Add to Cart, Begin Checkout, Purchases)
  - Total revenue display at bottom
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
  - Date range selector with comparison data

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
│   │   ├── SegmentsSection.tsx
│   │   └── TrafficSourcesSection.tsx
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
