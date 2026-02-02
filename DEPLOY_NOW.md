# 🚀 DEPLOY NOW - Max Green Skills to https://maxgreenskills.org

## Yeh File Padho Aur Step-by-Step Follow Karo!

---

## 📦 STEP 1: Sab Files Ready Hain! ✅

Yeh files aapke folder mein hain:

**HTML Files (Upload karein):**
- ✅ index.html
- ✅ about.html
- ✅ skills.html
- ✅ beautician.html
- ✅ projects.html
- ✅ Events.html
- ✅ gallery.html
- ✅ contact.html
- ✅ ApplyNow.html
- ✅ OurTeam.html
- ✅ OurPartners.html
- ✅ curriculum.html
- ✅ newspaper_archive.html
- ✅ AboutUs.html
- ✅ Home.html

**CSS & JavaScript (Upload karein):**
- ✅ style.css
- ✅ script.js

**Server Files (Upload karein):**
- ✅ server.js
- ✅ package.json
- ✅ ecosystem.config.js
- ✅ .env
- ✅ .htaccess

**Folder (Upload karein):**
- ✅ Images/ (complete folder)

---

## 🌐 STEP 2: Hosting Type Choose Karein

### Aapka Hosting Kya Hai?

**Option A: cPanel Hosting** (Shared Hosting - Most Common)
- BlueHost, HostGator, GoDaddy, etc.
- [Go to Option A Steps](#option-a-cpanel-hosting-deployment)

**Option B: VPS/Cloud Server** (Digital Ocean, AWS, etc.)
- Ubuntu/Linux Server
- [Go to Option B Steps](#option-b-vps-server-deployment)

---

## 📌 OPTION A: cPanel Hosting Deployment

### STEP A1: Login to cPanel
1. Go to: `https://maxgreenskills.org/cpanel` (or your hosting control panel)
2. Enter username and password
3. Login

### STEP A2: Upload Files

**Method 1: File Manager (Recommended)**

1. cPanel mein **"File Manager"** click karein
2. **"public_html"** folder open karein
3. Click **"Upload"** button (top right)
4. Yeh sab files select karein aur upload karein:
   ```
   - All HTML files
   - style.css
   - script.js
   - server.js
   - package.json
   - ecosystem.config.js
   - .env
   - .htaccess
   ```
5. **Images** folder ko bhi upload karein (complete folder)

**Upload hone tak wait karein (5-10 minutes)** ⏳

### STEP A3: Setup Node.js Application

1. cPanel main dashboard pe jao
2. Search karein **"Setup Node.js App"** ya **"Node.js Selector"**
3. Click karein
4. **"Create Application"** button click karein
5. Settings fill karein:

   ```
   Node.js Version: 18.x (ya latest available)
   Application Mode: Production
   Application Root: public_html
   Application URL: maxgreenskills.org
   Application Startup File: server.js
   ```

6. **"Create"** button click karein ✅

### STEP A4: Install Dependencies

1. Same **"Setup Node.js App"** page pe
2. **"Run NPM Install"** button dhundein
3. Click karein
4. Wait karein (2-3 minutes) ⏳

**Ya Terminal Use Karein:**
```bash
cd ~/public_html
npm install --production
```

### STEP A5: Environment Configuration

1. File Manager mein `.env` file edit karein
2. Yeh content rakhen:
   ```
   NODE_ENV=production
   PORT=3000
   HOST=0.0.0.0
   DOMAIN=https://maxgreenskills.org
   ```
3. Save karein

### STEP A6: Start Application

1. **"Setup Node.js App"** page pe wapas jao
2. **"Start App"** ya **"Restart App"** button click karein
3. Green color mein **"Running"** dikhna chahiye ✅

### STEP A7: Enable SSL Certificate

1. cPanel mein **"SSL/TLS Status"** search karein
2. Click karein
3. **"maxgreenskills.org"** ke samne **"Run AutoSSL"** click karein
4. Wait karein (5-10 minutes) ⏳
5. SSL certificate install hoga ✅

### STEP A8: Force HTTPS (Already Done in .htaccess)

`.htaccess` file already configured hai, koi kaam nahi karna!

### STEP A9: Test Your Website! 🎉

1. Browser mein jao: **https://maxgreenskills.org**
2. Yeh check karein:
   - ✅ Website load ho rahi hai?
   - ✅ Padlock icon (🔒) dikh raha hai?
   - ✅ Images load ho rahe hain?
   - ✅ All pages open ho rahe hain?
   - ✅ Contact form kaam kar raha hai?
   - ✅ Mobile pe responsive hai?

**Agar sab ✅ hai, toh DEPLOYMENT SUCCESSFUL! 🎊**

---

## 📌 OPTION B: VPS Server Deployment

### STEP B1: Connect to Server via SSH

```bash
ssh root@your-server-ip
# Or
ssh username@your-server-ip
```

### STEP B2: Update System

```bash
sudo apt update && sudo apt upgrade -y
```

### STEP B3: Install Node.js

```bash
# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify
node --version
npm --version
```

### STEP B4: Install PM2 Process Manager

```bash
sudo npm install -g pm2
```

### STEP B5: Create Application Directory

```bash
sudo mkdir -p /var/www/maxgreenskills.org
cd /var/www/maxgreenskills.org
```

### STEP B6: Upload Files to Server

**Method 1: Using SCP from your computer:**
```bash
# Your computer se run karein (Windows PowerShell or Command Prompt)
cd C:\Users\a\Documents\Max_Green_Skills_Dot_0003
scp -r * username@your-server-ip:/var/www/maxgreenskills.org/
```

**Method 2: Using FTP/SFTP:**
- FileZilla use karein
- Server connect karein
- Sab files upload karein `/var/www/maxgreenskills.org/`

**Method 3: Using Git:**
```bash
cd /var/www/maxgreenskills.org
git clone your-repo-url .
```

### STEP B7: Set Permissions

```bash
sudo chown -R $USER:$USER /var/www/maxgreenskills.org
cd /var/www/maxgreenskills.org
```

### STEP B8: Install Dependencies

```bash
npm install --production
```

### STEP B9: Configure Environment

```bash
nano .env
```

Content:
```
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
DOMAIN=https://maxgreenskills.org
```

Save: `Ctrl + X`, then `Y`, then `Enter`

### STEP B10: Start with PM2

```bash
# Start application
pm2 start ecosystem.config.js

# Save PM2 process list
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Copy and run the command shown in output

# Check status
pm2 status
```

### STEP B11: Install and Configure Nginx

```bash
# Install Nginx
sudo apt install -y nginx

# Create configuration
sudo nano /etc/nginx/sites-available/maxgreenskills.org
```

**Paste this configuration:**
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name maxgreenskills.org www.maxgreenskills.org;

    root /var/www/maxgreenskills.org;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/json;

    # Static files
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|webp)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Proxy to Node.js
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Save: `Ctrl + X`, then `Y`, then `Enter`

**Enable site:**
```bash
sudo ln -s /etc/nginx/sites-available/maxgreenskills.org /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### STEP B12: Install SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d maxgreenskills.org -d www.maxgreenskills.org

# Follow prompts:
# - Enter email
# - Agree to terms
# - Choose to redirect HTTP to HTTPS (option 2)
```

### STEP B13: Configure Firewall

```bash
sudo ufw allow 22/tcp   # SSH
sudo ufw allow 80/tcp   # HTTP
sudo ufw allow 443/tcp  # HTTPS
sudo ufw enable
sudo ufw status
```

### STEP B14: Test Your Website! 🎉

Visit: **https://maxgreenskills.org**

Check:
- ✅ Website loading?
- ✅ HTTPS working (padlock icon)?
- ✅ All pages accessible?
- ✅ Images loading?
- ✅ Contact form working?

**If all ✅, DEPLOYMENT SUCCESSFUL! 🎊**

---

## 🔍 Troubleshooting

### Problem 1: Website Not Loading

**cPanel:**
```bash
1. Check if app is running in "Setup Node.js App"
2. Click "Restart App"
3. Check error logs
```

**VPS:**
```bash
pm2 status
pm2 logs max-green-skills
pm2 restart max-green-skills
```

### Problem 2: SSL Not Working

**cPanel:**
```bash
1. Go to SSL/TLS Status
2. Click "Run AutoSSL" again
3. Wait 10 minutes
```

**VPS:**
```bash
sudo certbot renew
sudo systemctl reload nginx
```

### Problem 3: Images Not Loading

```bash
1. Check if Images/ folder uploaded correctly
2. Check folder permissions
3. Clear browser cache
```

### Problem 4: Port 3000 Already in Use

Edit `.env` file:
```
PORT=3001
```

Restart app.

---

## 📞 Need Help?

**Developer Support:**
Junaid Ul Haque Sheikh
- WhatsApp: +92 335 9033554
- WhatsApp: +92 334 3046525

**Max Green Skills:**
- Phone: +92 333 3900728
- Email: info@maxgreenskills.org

---

## ✅ Deployment Checklist

Before deploying:
- [ ] Domain DNS pointing to server ✅
- [ ] Hosting account active ✅
- [ ] All files ready ✅
- [ ] Node.js installed ✅

After deploying:
- [ ] Website loads at https://maxgreenskills.org
- [ ] SSL certificate active (padlock icon)
- [ ] All pages working
- [ ] Images loading
- [ ] Contact form functional
- [ ] Mobile responsive
- [ ] No console errors

---

## 🎯 Quick Commands Reference

### cPanel
```bash
# Terminal commands (if available)
cd ~/public_html
npm install --production
node server.js  # Test locally
```

### VPS
```bash
# PM2 commands
pm2 status              # Check status
pm2 logs               # View logs
pm2 restart all        # Restart
pm2 stop all           # Stop
pm2 delete all         # Delete

# Nginx commands
sudo systemctl status nginx
sudo systemctl restart nginx
sudo nginx -t

# SSL renewal
sudo certbot renew
```

---

## 🎉 FINAL STEP

1. Visit: **https://maxgreenskills.org**
2. Share with team! 🎊
3. Start accepting applications! 📝

---

**Deployment Complete! Your website is now LIVE! 🚀**

*Developed by Junaid Ul Haque Sheikh*
*For Max Green Skill Development Organisation*
*January 2026*
