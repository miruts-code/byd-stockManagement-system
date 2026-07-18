# Stock Management App

A React-based spare parts management system for BYD vehicles and other electric car brands.

## Features

- **Home Page**: Welcome screen with fade-in animation and navigation to products
- **Products Page**: Browse 15+ car models with year selection options
- **Spare Parts Inventory**:
  - Add quantities of spare parts
  - Sell items (with quantity deduction)
  - Delete items with confirmation dialog
  - Add new spare parts dynamically
  - Real-time inventory display
- **Sales History**: Track all sold items filtered by day, week, month, or year
- **Sticky Navigation**: Always accessible navigation bar at the top
- **Data Persistence**: All data stored in browser's localStorage

## Tech Stack

- React 18+
- React Router v6
- Vite
- CSS3 (with responsive design)

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   ├── SparePartsPage.jsx
│   └── HistoryPage.jsx
├── context/
│   └── StockContext.jsx
├── styles/
│   ├── Navbar.css
│   ├── HomePage.css
│   ├── ProductsPage.css
│   ├── SparePartsPage.css
│   └── HistoryPage.css
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Getting Started

### Installation

```bash
cd stock-management-app
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Data Management

The app uses React Context API (StockContext) for state management, making it easy to:

- Connect to a backend API
- Add authentication
- Implement real-time updates

All data is stored in `localStorage` by default but can be easily modified to use:

- REST APIs
- GraphQL
- Firebase
- Any other backend solution

## Sample Data

The app comes pre-populated with sample data for "BYD Seagull 2024":

- Oil Filter (50 units)
- Air Filter (30 units)
- Spark Plugs Set (15 units)

You can add more car models and spare parts through the UI.

## Future Enhancements

- Backend integration with database
- User authentication
- Advanced reporting and analytics
- Inventory alerts
- Barcode scanning
- Multi-user support with roles
