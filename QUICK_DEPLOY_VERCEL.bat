@echo off
echo ========================================
echo Max Green Skills - Quick Vercel Deploy
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo Node.js found!
echo.

echo Installing Vercel CLI...
call npm install -g vercel
echo.

echo ========================================
echo Starting Deployment Process...
echo ========================================
echo.

echo Step 1: Login to Vercel
echo Please login in your browser...
call vercel login
echo.

echo Step 2: Deploy to Vercel
echo Follow the prompts below:
echo - Set up and deploy? Press ENTER (Yes)
echo - Which scope? Select your account
echo - Link to existing project? Press N then ENTER (No)
echo - Project name? Type: max-green-skills
echo - Directory? Press ENTER (./)
echo - Override settings? Press N then ENTER (No)
echo.
call vercel
echo.

echo Step 3: Deploy to Production
echo Deploying to production...
call vercel --prod
echo.

echo ========================================
echo DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo Your website is now live!
echo.
echo Next Steps:
echo 1. Go to Vercel Dashboard: https://vercel.com/dashboard
echo 2. Click on your project: max-green-skills
echo 3. Go to Settings - Domains
echo 4. Add your domain: maxgreenskills.org
echo 5. Add www subdomain: www.maxgreenskills.org
echo 6. Update DNS records as shown in DEPLOYMENT_GUIDE_URDU.md
echo.
echo DNS Records to add at your domain provider:
echo.
echo For maxgreenskills.org:
echo   Type: A
echo   Name: @
echo   Value: 76.76.21.21
echo.
echo For www.maxgreenskills.org:
echo   Type: CNAME
echo   Name: www
echo   Value: cname.vercel-dns.com
echo.
echo Wait 24-48 hours for DNS propagation
echo.
echo ========================================
echo Need Help?
echo Contact: Junaid Ul Haque Sheikh
echo WhatsApp: +92 335 9033554
echo ========================================
echo.
pause
