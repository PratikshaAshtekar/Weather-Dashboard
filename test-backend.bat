@echo off
echo Testing Backend Connection...
echo.

echo Waiting for backend to start...
timeout /t 15 /nobreak > nul

echo.
echo Testing ping endpoint...
curl http://localhost:8080/api/weather/ping

echo.
echo.
echo Testing forecast endpoint...
curl "http://localhost:8080/api/weather/forecast?lat=19.0760&lon=72.8777"

echo.
echo.
echo Backend test complete!
pause
