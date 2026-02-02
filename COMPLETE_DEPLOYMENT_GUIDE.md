# 🚀 Max Green Skills - Complete Deployment Guide

## ✅ CODING COMPLETE - 100% READY!

Bhai, aapki website **completely ready** hai! Sab files perfect hain.

---

## 📦 WHAT YOU HAVE (All Files Ready!)

### ✅ Main Files
- **index.html** - Homepage with CEO message, courses, New Year message
- **style.css** - Complete styling with animations & responsive design
- **script.js** - All JavaScript functionality (forms, animations, etc.)
- **server.js** - Backend server (Node.js + Express)
- **package.json** - All dependencies listed

### ✅ All HTML Pages
- about.html, skills.html, beautician.html, projects.html
- Events.html, gallery.html, contact.html, ApplyNow.html
- OurTeam.html, OurPartners.html, curriculum.html

### ✅ Configuration Files
- .htaccess, .env, ecosystem.config.js
- vercel.json, netlify.toml

### ✅ Images Folder
- 60+ professional images ready

---

## 🎯 DEPLOYMENT OPTIONS

### Option 1: cPanel Hosting (EASIEST) ⭐
**For: Shared hosting (BlueHost, HostGator, etc.)**

### Option 2: Vercel (FREE & FAST) ⚡
**For: Free deployment with automatic SSL**

### Option 3: VPS Server (ADVANCED) 🖥️
**For: Full control (DigitalOcean, AWS, etc.)**

---

## 🌟 OPTION 1: cPanel Deployment

### Step 1: Login to cPanel
```
URL: https://maxgreenskills.org/cpanel
Enter username & password
```

### Step 2: Upload Files via File Manager
```
1. Open "File Manager" in cPanel
2. Go to "public_html" folder
3. Click "Upload" button
4. Upload ALL files:
   - All HTML files
   - style.css
   - script.js
   - server.js
   - package.json
   - .htaccess
   - .env
   - Images/ folder (complete)
5. Wait for upload to complete (5-10 min)
```

### Step 3: Setup Node.js Application
```
1. In cPanel, search "Setup Node.js App"
2. Click "Create Application"
3. Fill settings:
   - Node.js Version: 18.x
   - Application Mode: Production
   - Application Root: public_html
   - Application URL: maxgreenskills.org
   - Startup File: server.js
4. Click "Create"
```

### Step 4: Install Dependencies
```
1. In "Setup Node.js App" page
2. Click "Run NPM Install" button
3. Wait 2-3 minutes
```

### Step 5: Configure Environment
```
1. Edit .env file in File Manager
2. Set:
   NODE_ENV=production
   PORT=3000
   HOST=0.0.0.0
   DOMAIN=https://maxgreenskills.org
3. Save
```

### Step 6: Start Application
```
1. In "Setup Node.js App" page
2. Click "Start App" or "Restart App"
3. Status should show "Running" ✅
```

### Step 7: Enable SSL
```
1. In cPanel, go to "SSL/TLS Status"
2. Click "Run AutoSSL" for maxgreenskills.org
3. Wait 5-10 minutes
4. SSL will be installed ✅
```

### Step 8: Test Website
```
Visit: https://maxgreenskills.org
Check:
✅ Website loads
✅ Padlock icon (🔒) shows
✅ All pages work
✅ Images load
✅ Contact form works
✅ Mobile responsive
```

**DONE! Website is LIVE! 🎉**

---

## ⚡ OPTION 2: Vercel Deployment (FREE)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy
```bash
cd C:\Users\a\Documents\Max_Green_Skills_Dot_0003
vercel
```

### Step 4: Follow Prompts
```
? Set up and deploy? Yes
? Which scope? Your account
? Link to existing project? No
? What's your project's name? max-green-skills
? In which directory is your code located? ./
? Want to override settings? No
```

### Step 5: Production Deploy
```bash
vercel --prod
```

### Step 6: Add Custom Domain
```
1. Go to vercel.com dashboard
2. Select your project
3. Go to Settings > Domains
4. Add: maxgreenskills.org
5. Follow DNS instructions
```

**DONE! Website is LIVE on Vercel! 🎉**

---

## 🖥️ OPTION 3: VPS Deployment

### Step 1: Connect to Server
```bash
ssh root@your-server-ip
```

### Step 2: Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### Step 3: Install PM2
```bash
sudo npm install -g pm2
```

### Step 4: Create Directory
```bash
sudo mkdir -p /var/www/maxgreenskills.org
cd /var/www/maxgreenskills.org
```

### Step 5: Upload Files
```bash
# From your computer:
cd C:\Users\a\Documents\Max_Green_Skills_Dot_0003
scp -r * username@server-ip:/var/www/maxgreenskills.org/
```

### Step 6: Install Dependencies
```bash
cd /var/www/maxgreenskills.org
npm install --production
```

### Step 7: Configure Environment
```bash
nano .env
```
Set:
```
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
DOMAIN=https://maxgreenskills.org
```

### Step 8: Start with PM2
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Step 9: Install Nginx
```bash
sudo apt install -y nginx
sudo nano /etc/nginx/sites-available/maxgreenskills.org
```

Paste:
```nginx
server {
    listen 80;
    server_name maxgreenskills.org www.maxgreenskills.org;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/maxgreenskills.org /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 10: Install SSL
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d maxgreenskills.org -d www.maxgreenskills.org
```

**DONE! Website is LIVE on VPS! 🎉**

---

## 🔍 TROUBLESHOOTING

### Website Not Loading?
```bash
# cPanel:
- Check "Setup Node.js App" - click "Restart App"
- Check error logs

# VPS:
pm2 logs max-green-skills
pm2 restart max-green-skills
```

### SSL Not Working?
```bash
# cPanel:
- Run AutoSSL again
- Wait 10 minutes

# VPS:
sudo certbot renew
sudo systemctl reload nginx
```

### Images Not Loading?
```
- Check Images/ folder uploaded
- Check file permissions
- Clear browser cache
```

---

## ✅ FINAL CHECKLIST

Before Deployment:
- [x] All files ready
- [x] Domain configured
- [x] Hosting active

After Deployment:
- [ ] Website loads at https://maxgreenskills.org
- [ ] SSL active (padlock icon)
- [ ] All pages working
- [ ] Images loading
- [ ] Contact form functional
- [ ] Mobile responsive
- [ ] No errors in console

---

## 📞 SUPPORT

**Developer:**
Junaid Ul Haque Sheikh
- WhatsApp: +92 335 9033554
- WhatsApp: +92 334 3046525

**Organization:**
Max Green Skills
- Phone: +92 333 3900728
- Email: info@maxgreenskills.org

---

## 🎉 SUMMARY

**Your website is 100% COMPLETE and READY to deploy!**

**What's Working:**
✅ Professional homepage with CEO message
✅ Beautician course admission section
✅ New Year 2026 message
✅ All pages (About, Skills, Projects, Events, Gallery, Contact, Apply)
✅ Contact form with backend API
✅ Application form with backend API
✅ Responsive design (mobile-friendly)
✅ Smooth animations
✅ Image optimization
✅ SEO optimized
✅ Security headers
✅ SSL ready
✅ Fast loading

**Choose your deployment method and follow the steps above!**

**Good luck with deployment! 🚀**

---

*Developed by Junaid Ul Haque Sheikh*
*For Max Green Skill Development Organisation*
*January 2026*
