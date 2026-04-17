# Monitoring Dashboard

A high-performance, real-time infrastructure monitoring dashboard built with React and Vite. This application provides a comprehensive view of services, nodes, and alerts across multiple environments (PROD, UAT, Pre-Prod).

## 🚀 Features

- **Unified Resource View**: A Lens-style high-density table for browsing all cluster resources (Deployments, DaemonSets, StatefulSets).
- **Multi-Environment Support**: Monitor clusters across HMG, ASEER (Alibaba), S2, S3, KFSH, and KAUH.
- **Node & Service Monitoring**: Detailed metrics for CPU, Memory, Disk, and Network usage.
- **Intelligent Alerting**:
    - **Active Alerts**: Real-time tracking of resource spikes.
    - **Severe Alerts**: Identification of sustained high-utilization resources (>90% for 20+ minutes).
    - **Rejected Services**: Tracking of services that failed to meet deployment criteria.
- **Authentication**: Secure login system with role-based visibility.
- **Performance Optimized**: Built with Vite for ultra-fast HMR and optimized production builds.

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Vanilla CSS with CSS Variables for theme management
- **Data Fetching**: Mock Infrastructure Service (simulating Kubernetes/Cloud API)

## 📁 Project Structure

```text
src/
├── components/          # Reusable UI components
│   ├── AllResourcesView.jsx # Lens-style resource table
│   ├── MetricsTable.jsx     # Core data table for monitoring
│   ├── NodeView.jsx         # Detailed node metrics
│   ├── LoginPage.jsx        # Auth interface
│   └── Layout.jsx           # Main sidebar and header navigation
├── services/            # API and Data services
│   └── infraService.js      # Mock data generation and state management
├── config/              # Environment and app configuration
│   └── infraConfig.js       # Cluster definitions
├── App.jsx             # Main application logic and routing
├── index.css           # Global styles and design system tokens
└── main.jsx            # Entry point
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd monitoring-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 🔐 Credentials (Demo)

- **Username**: `ADMIN`
- **Password**: `SRE@123`

## 📊 Design System

The application uses a "Glassmorphism" inspired design system defined in `index.css`:
- **Primary Color**: `#3b82f6` (Blue)
- **Success**: `#10b981` (Green)
- **Critical**: `#ef4444` (Red)
- **Dark Mode Surface**: `rgba(255, 255, 255, 0.03)`
# monitoring-dashboard
