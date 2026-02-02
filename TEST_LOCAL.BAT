@echo off
echo.
echo ================================================
echo    Max Green Skills Development Organisation
echo         Local Test Server
echo ================================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo INFO: Node.js and npm are installed.
echo.

REM Install project dependencies
echo INFO: Installing project dependencies...
npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies.
    pause
    exit /b 1
)
echo SUCCESS: Dependencies installed.
echo.

REM Start the local server
echo INFO: Starting local server...
echo Visit http://localhost:3000 in your browser
echo Press Ctrl+C to stop the server
echo.

REM Start the server in the background
node server.js