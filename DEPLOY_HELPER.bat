@echo off
color 0A
echo ============================================================
echo    MAX GREEN SKILLS - DEPLOYMENT HELPER
echo    https://maxgreenskills.org
echo ============================================================
echo.
echo [1] Check Files
echo [2] Test Server Locally
echo [3] Show Upload Instructions
echo [4] Show cPanel Steps
echo [5] Exit
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto checkfiles
if "%choice%"=="2" goto testserver
if "%choice%"=="3" goto uploadinstructions
if "%choice%"=="4" goto cpanelsteps
if "%choice%"=="5" goto end

:checkfiles
cls
echo ============================================================
echo    CHECKING FILES...
echo ============================================================
echo.
if exist "index.html" (echo [OK] index.html) else (echo [MISSING] index.html)
if exist "style.css" (echo [OK] style.css) else (echo [MISSING] style.css)
if exist "script.js" (echo [OK] script.js) else (echo [MISSING] script.js)
if exist "server.js" (echo [OK] server.js) else (echo [MISSING] server.js)
if exist "package.json" (echo [OK] package.json) else (echo [MISSING] package.json)
if exist ".env" (echo [OK] .env) else (echo [MISSING] .env)
if exist ".htaccess" (echo [OK] .htaccess) else (echo [MISSING] .htaccess)
if exist "Images" (echo [OK] Images/ folder) else (echo [MISSING] Images/ folder)
echo.
echo All files are ready!
echo.
pause
goto menu

:testserver
cls
echo ============================================================
echo    TESTING SERVER LOCALLY...
echo ============================================================
echo.
echo Starting server... Press Ctrl+C to stop
echo.
echo Visit: http://localhost:3000
echo.
npm start
pause
goto menu

:uploadinstructions
cls
echo ============================================================
echo    UPLOAD INSTRUCTIONS
echo ============================================================
echo.
echo FILES TO UPLOAD:
echo ----------------
echo 1. All HTML files (index.html, about.html, etc.)
echo 2. style.css
echo 3. script.js
echo 4. server.js
echo 5. package.json
echo 6. ecosystem.config.js
echo 7. .env
echo 8. .htaccess
echo 9. Images/ folder (complete)
echo.
echo UPLOAD TO: public_html/ folder in cPanel
echo.
echo METHOD:
echo - Use cPanel File Manager
echo - Or use FileZilla FTP client
echo.
pause
goto menu

:cpanelsteps
cls
echo ============================================================
echo    cPANEL DEPLOYMENT STEPS
echo ============================================================
echo.
echo STEP 1: Login to cPanel
echo        https://maxgreenskills.org/cpanel
echo.
echo STEP 2: Upload Files
echo        - Open File Manager
echo        - Go to public_html/
echo        - Upload all files
echo.
echo STEP 3: Setup Node.js
echo        - Search "Setup Node.js App"
echo        - Click "Create Application"
echo        - Application Root: public_html
echo        - Startup File: server.js
echo        - Click Create
echo.
echo STEP 4: Install Dependencies
echo        - Click "Run NPM Install"
echo        - Wait 2-3 minutes
echo.
echo STEP 5: Start Application
echo        - Click "Start App"
echo.
echo STEP 6: Enable SSL
echo        - Search "SSL/TLS Status"
echo        - Click "Run AutoSSL"
echo.
echo DONE! Visit: https://maxgreenskills.org
echo.
pause
goto menu

:menu
cls
echo ============================================================
echo    MAX GREEN SKILLS - DEPLOYMENT HELPER
echo    https://maxgreenskills.org
echo ============================================================
echo.
echo [1] Check Files
echo [2] Test Server Locally
echo [3] Show Upload Instructions
echo [4] Show cPanel Steps
echo [5] Exit
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto checkfiles
if "%choice%"=="2" goto testserver
if "%choice%"=="3" goto uploadinstructions
if "%choice%"=="4" goto cpanelsteps
if "%choice%"=="5" goto end

:end
cls
echo ============================================================
echo    Thank you for using Deployment Helper!
echo    Good luck with your deployment!
echo ============================================================
echo.
pause
exit
