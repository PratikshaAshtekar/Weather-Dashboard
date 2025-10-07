# Weather Dashboard Frontend

A React-based frontend for the Weather Dashboard application, providing an intuitive interface for weather monitoring, forecasting, and alert management.

## Features

- **Current Weather**: Real-time weather data with interactive maps
- **7-Day Forecast**: Visual charts and detailed forecast information
- **Historical Data**: Weather trends and statistics over time
- **Alert Management**: Create and manage weather alerts
- **Location Settings**: Manage multiple locations with interactive maps
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Node.js 16+
- npm or yarn
- Backend API running on http://localhost:8080

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Dependencies

- **React 18** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Chart.js** - Data visualization
- **React Leaflet** - Interactive maps
- **Leaflet** - Map library

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation bar
│   ├── Footer.jsx      # Footer component
│   ├── WeatherCard.jsx # Weather display card
│   ├── ForecastChart.jsx # Forecast visualization
│   └── WeatherMap.jsx  # Interactive map
├── pages/              # Main application pages
│   ├── Home.jsx        # Current weather dashboard
│   ├── Forecast.jsx    # 7-day forecast
│   ├── HistoryChart.jsx # Historical data
│   ├── Alerts.jsx      # Alert management
│   └── Settings.jsx    # Location settings
├── services/           # API integration
│   └── api.js          # Axios configuration and API calls
└── App.js              # Main application component
```

## API Integration

The frontend communicates with the Spring Boot backend through REST APIs:

- **Weather API**: Current weather and forecasts
- **History API**: Historical weather data and trends
- **Alerts API**: Alert management and monitoring

## Styling

The application uses custom CSS with:
- Gradient backgrounds
- Glass-morphism effects
- Responsive grid layouts
- Interactive hover effects
- Mobile-first design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- The app uses functional components with React hooks
- State management is handled locally with useState
- API calls are made using Axios with error handling
- Charts are rendered using Chart.js with react-chartjs-2
- Maps are implemented using React Leaflet
