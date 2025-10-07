# 🌤️ Weather Dashboard

A comprehensive, modern weather dashboard built with React and Spring Boot, featuring real-time weather data, interactive maps, historical trends, and beautiful data visualizations.

![Weather Dashboard](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-green.svg)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3.0-38B2AC.svg)

## ✨ Features

### 🌟 **Core Features**
- **Real-time Weather**: Current weather data from OpenWeatherMap API
- **7-Day Forecast**: Interactive charts and detailed forecast cards
- **Historical Trends**: Weather pattern analysis with beautiful charts
- **Interactive Map**: Live weather map with location management
- **Data Visualization**: Professional charts using Recharts
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🎨 **UI/UX Features**
- **Modern Design**: Clean, professional interface with Tailwind CSS
- **Dark/Light Mode**: Toggle between themes with persistent settings
- **Weather Icons**: Beautiful React Icons for weather conditions
- **Color-coded Data**: Temperature-based color coding throughout
- **Smooth Animations**: Professional transitions and hover effects
- **Glass-morphism**: Modern glass effects and backdrop blur

### 🗺️ **Map Features**
- **Interactive Map**: OpenStreetMap integration with Leaflet
- **Location Management**: Add, view, and manage weather locations
- **Click-to-Add**: Click anywhere on map to add new locations
- **Color-coded Markers**: Temperature-based marker colors
- **Weather Popups**: Detailed weather information on marker click
- **Real-time Updates**: Live weather data for all locations

### 📊 **Data Visualization**
- **Temperature Trends**: Line and area charts for temperature patterns
- **Humidity Analysis**: Bar charts for moisture content visualization
- **Pressure Monitoring**: Atmospheric pressure trend analysis
- **Statistical Summary**: Average, minimum, maximum calculations
- **Interactive Charts**: Hover tooltips and responsive design

## 🛠️ Tech Stack

### **Frontend**
- **React 18.2.0** - Modern React with hooks and functional components
- **Tailwind CSS 3.3.0** - Utility-first CSS framework
- **React Router DOM 6.11.0** - Client-side routing
- **React Leaflet 4.2.1** - Interactive maps
- **Recharts 2.8.0** - Data visualization
- **React Icons 4.10.1** - Beautiful icon library
- **Axios 1.4.0** - HTTP client for API calls

### **Backend**
- **Spring Boot 3.x** - Java framework for REST APIs
- **Spring Data JPA** - Database abstraction layer
- **Spring Security** - Authentication and authorization
- **MySQL 8.0** - Relational database
- **Hibernate** - Object-relational mapping
- **Lombok** - Boilerplate code reduction
- **Maven** - Dependency management

### **External APIs**
- **OpenWeatherMap API** - Weather data provider
- **OpenStreetMap** - Map tiles and geocoding

## 🚀 Quick Start

### **Prerequisites**
- Node.js 16+ and npm
- Java 17+
- MySQL 8.0+
- OpenWeatherMap API key

### **1. Clone the Repository**
```bash
git clone https://github.com/yourusername/weather-dashboard.git
cd weather-dashboard
```

### **2. Backend Setup**
```bash
cd weather-dashboard-backend

# Update application.properties with your database credentials
# spring.datasource.username=your_username
# spring.datasource.password=your_password
# openweather.api.key=your_api_key

# Create MySQL database
mysql -u root -p
CREATE DATABASE weather_db;

# Run the Spring Boot application
mvn spring-boot:run
```

### **3. Frontend Setup**
```bash
cd weather-dashboard-frontend

# Install dependencies
npm install

# Start the development server
npm start
```

### **4. Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080

## 📁 Project Structure

```
weather-dashboard/
├── weather-dashboard-backend/          # Spring Boot Backend
│   ├── src/main/java/com/example/weatherdashboard/
│   │   ├── controller/                 # REST Controllers
│   │   ├── entity/                     # JPA Entities
│   │   ├── repository/                 # Data Repositories
│   │   ├── service/                    # Business Logic
│   │   └── config/                     # Configuration
│   ├── src/main/resources/
│   │   └── application.properties      # App Configuration
│   └── pom.xml                         # Maven Dependencies
│
├── weather-dashboard-frontend/         # React Frontend
│   ├── src/
│   │   ├── components/                 # Reusable Components
│   │   ├── pages/                      # Page Components
│   │   ├── services/                   # API Services
│   │   ├── contexts/                   # React Contexts
│   │   └── styles/                     # CSS Styles
│   ├── public/                         # Static Assets
│   └── package.json                   # NPM Dependencies
│
└── README.md                          # Project Documentation
```

## 🔧 Configuration

### **Backend Configuration (application.properties)**
```properties
# Server Configuration
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/weather_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# CORS Configuration
spring.web.cors.allowed-origins=http://localhost:3000

# OpenWeatherMap API Configuration
openweather.api.key=your_api_key_here
openweather.api.url=https://api.openweathermap.org/data/2.5/weather
```

### **Frontend Configuration**
- Update API base URL in `src/services/api.js` if needed
- Configure Tailwind CSS in `tailwind.config.js`
- Customize theme colors and animations

## 📊 API Endpoints

### **Weather Endpoints**
- `GET /api/weather/ping` - Health check
- `GET /api/weather/current?lat={lat}&lon={lon}` - Current weather
- `GET /api/weather/forecast?lat={lat}&lon={lon}` - 7-day forecast

### **Location Endpoints**
- `GET /api/locations` - Get all locations with weather
- `POST /api/locations` - Add new location
- `GET /api/locations/{id}` - Get specific location
- `PUT /api/locations/{id}` - Update location
- `DELETE /api/locations/{id}` - Delete location

### **History Endpoints**
- `GET /api/history/{locationId}` - Weather history
- `GET /api/history/{locationId}/recent/{days}` - Recent weather
- `GET /api/history/{locationId}/trend/temperature/{days}` - Temperature trends

## 🎨 UI Components

### **Pages**
- **Home** (`/`) - Current weather display with search
- **Forecast** (`/forecast`) - 7-day forecast with charts
- **History** (`/history`) - Historical weather trends
- **Map** (`/map`) - Interactive weather map
- **Alerts** (`/alerts`) - Weather alerts management
- **Settings** (`/settings`) - Application settings

### **Components**
- **Navbar** - Navigation with theme toggle
- **WeatherCard** - Weather information display
- **Chart** - Data visualization components
- **MapView** - Interactive map with markers
- **ThemeProvider** - Dark/light mode context

## 🌙 Dark Mode

The application includes a comprehensive dark mode implementation:
- **Theme Toggle**: Switch between light and dark themes
- **Persistent Settings**: Theme preference saved in localStorage
- **Smooth Transitions**: Animated theme switching
- **Consistent Styling**: All components support both themes

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Perfect layout for tablets
- **Desktop Enhanced**: Full features on desktop
- **Touch Friendly**: Optimized for touch interactions

## 🧪 Testing

### **Frontend Testing**
```bash
cd weather-dashboard-frontend
npm test
```

### **Backend Testing**
```bash
cd weather-dashboard-backend
mvn test
```

### **Manual Testing**
1. Start both servers (backend: 8080, frontend: 3000)
2. Navigate to http://localhost:3000
3. Test all pages and features
4. Verify responsive design on different screen sizes
5. Test dark/light mode toggle

## 🚀 Deployment

### **Frontend Deployment (Vercel/Netlify)**
```bash
cd weather-dashboard-frontend
npm run build
# Deploy the build folder
```

### **Backend Deployment (Heroku/Railway)**
```bash
cd weather-dashboard-backend
mvn clean package
# Deploy the JAR file
```

### **Database Setup**
- Create production MySQL database
- Update connection strings
- Run database migrations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenWeatherMap** for weather data API
- **OpenStreetMap** for map tiles
- **React Leaflet** for map functionality
- **Recharts** for data visualization
- **Tailwind CSS** for styling framework
- **React Icons** for beautiful icons

## 📞 Support

If you have any questions or need help:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

---

**Built with ❤️ using React, Spring Boot, and modern web technologies**
