@echo off
echo.
echo ================================================
echo    Max Green Skills Development Organisation
echo         Deployment Script for Windows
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

REM Check if Vercel CLI is installed
vercel --version >nul 2>&1
if %errorlevel% neq 0 (
    echo INFO: Vercel CLI is not installed.
    echo Installing Vercel CLI...
    npm install -g vercel
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install Vercel CLI.
        pause
        exit /b 1
    )
    echo SUCCESS: Vercel CLI installed.
    echo.
)

REM Check if logged into Vercel
vercel whoami >nul 2>&1
if %errorlevel% neq 0 (
    echo INFO: Not logged into Vercel.
    echo Logging into Vercel...
    vercel login
    if %errorlevel% neq 0 (
        echo ERROR: Failed to login to Vercel.
        pause
        exit /b 1
    )
    echo SUCCESS: Logged into Vercel.
    echo.
) else (
    echo INFO: Already logged into Vercel.
    echo.
)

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

REM Run build process if needed
if exist "build.bat" (
    echo INFO: Running build process...
    call build.bat
    if %errorlevel% neq 0 (
        echo ERROR: Build process failed.
        pause
        exit /b 1
    )
    echo SUCCESS: Build process completed.
    echo.
)

REM Deploy to Vercel
echo INFO: Deploying to Vercel...
vercel --prod
if %errorlevel% neq 0 (
    echo ERROR: Deployment failed.
    pause
    exit /b 1
)
echo SUCCESS: Deployment completed successfully!
echo.

echo ================================================
echo Deployment Summary:
echo - Project deployed to Vercel
echo - Production URL: https://maxgreenskills.org
echo - Admin Dashboard: https://vercel.com/dashboard
echo ================================================
echo.

REM Prompt to configure domain
set /p configure_domain="Do you want to configure custom domain now? (y/n): "
if /i "%configure_domain%"=="y" (
    echo.
    echo To configure custom domain:
    echo 1. Go to https://vercel.com/dashboard
    echo 2. Select your project
    echo 3. Go to Settings > Domains
    echo 4. Add "maxgreenskills.org" and "www.maxgreenskills.org"
    echo 5. Follow DNS instructions provided by Vercel
    echo.
)

pause