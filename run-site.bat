@echo off
cd /d "%~dp0"
echo Starting Luxe Essentials local server at http://localhost:8080
npx http-server -c-1 . -p 8080
pause
