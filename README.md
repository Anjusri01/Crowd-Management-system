# Crowd-management-system

A responsive single-page dashboard for real-time crowd monitoring, footfall and dwell-time analytics, gender demographics visualization, and live Socket.IO alerts.

## Features

- **Authentication:** JWT-based login and protected dashboard routing.
- **Multi-Site & Time Filtering:** Switch between sites and filter analytics across `Today`, `Last 24h`, `Last 7 Days`, and custom UTC epoch-millisecond ranges.
- **Simulator Controls:** Start and stop the live occupancy simulator from the dashboard to stream real-time crowd events.
- **KPI Cards:** Displays Live Occupancy, Total Footfall, Average Dwell Time, and Active Alerts.
- **Charts & Logs:**
  - **Occupancy & Footfall Trend:** Area chart tracking crowd density over time.
  - **Demographics Breakdown:** Donut chart showing visitor gender distribution.
  - **Entry & Exit Activity:** Paginated table displaying recent gate movement logs.
- **Live Alerts Drawer:** Real-time Socket.IO event feed with live connection status and unread alert counter.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Routing:** React Router DOM
- **Charts:** Recharts
- **API & WebSockets:** Axios, Socket.IO Client
- **Icons:** Lucide React

## Project Structure

```text
crowd-management-system/
├── src/
│   ├── Alerts/
│   │   └── LiveAlertsDrawer.jsx
│   ├── api/
│   │   ├── axiosClient.js
│   │   ├── authApi.js
│   │   ├── sitesApi.js
│   │   ├── analyticsApi.js
│   │   └── simulatorApi.js
│   ├── Common/
│   │   ├── ErrorBanner.jsx
│   │   └── Loader.jsx
│   ├── Components/
│   │   ├── Navbar.jsx
│   │   └── DateRangeFilter.jsx
│   ├── Context/
│   │   └── AuthContext.jsx
│   ├── Dashboard/
│   │   ├── KpiCards.jsx
│   │   ├── OccupancyChart.jsx
│   │   ├── Demographicchart.jsx
│   │   └── EntryExitTable.jsx
│   ├── hooks/
│   │   ├── useAnalytics.js
│   │   └── useSocket.js
│   ├── Pages/
│   │   ├── LoginPage.jsx
│   │   └── DashboardPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vercel.json
├── vite.config.js
└── package.json
```

## Setup & Run Locally

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd crowd-management-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Demo Credentials

- **Email:** `test@test.com`
- **Password:** `1234567890`
