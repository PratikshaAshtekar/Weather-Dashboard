@echo off
echo ========================================
echo    Weather Dashboard Startup Script
echo ========================================
echo.

echo Starting Backend (Spring Boot)...
start "Backend" cmd /k "cd backend && mvn spring-boot:run"

echo.
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak > nul

echo.
echo Starting Frontend (React)...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo Both services are starting...
echo.
echo Backend:  http://localhost:8080
echo Frontend: http://localhost:3000
echo H2 Console: http://localhost:8080/h2-console
echo ========================================
echo.
echo Press any key to exit this window...
pause > nul
