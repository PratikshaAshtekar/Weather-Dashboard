@echo off
echo Starting Backend Test...
echo.

echo Checking if port 8080 is in use...
netstat -an | findstr ":8080"

echo.
echo Starting backend in new window...
start "Backend" cmd /k "cd /d C:\Users\prati\Documents\Weather Dashboard\backend && java -jar target/weather-dashboard-backend-0.0.1-SNAPSHOT.jar"

echo.
echo Waiting 20 seconds for backend to start...
timeout /t 20 /nobreak > nul

echo.
echo Testing backend...
curl http://localhost:8080/api/weather/ping

echo.
echo.
echo Test complete!
pause
