# Max Green Skills - Deployment Guide

Complete deployment guide for deploying to https://maxgreenskills.org

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Setup](#local-setup)
3. [Production Deployment](#production-deployment)
4. [cPanel Deployment](#cpanel-deployment)
5. [VPS Deployment](#vps-deployment)
6. [Post-Deployment](#post-deployment)

---

## Prerequisites

### Required Software
- Node.js (v14 or higher)
- npm (v6 or higher)
- Git (optional, for version control)

### Domain Setup
- Domain: maxgreenskills.org
- SSL Certificate (Let's Encrypt or provider SSL)
- DNS properly configured to point to your server

---

## Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

Edit `.env` file:
```
NODE_ENV=development
PORT=3000
HOST=localhost
DOMAIN=http://localhost:3000
```

### 3. Run Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

---

## Production Deployment

### Option 1: cPanel Deployment (Recommended for Shared Hosting)

#### Step 1: Setup Node.js Application in cPanel

1. **Login to cPanel**
   - Go to your hosting provider's cPanel
   - Navigate to "Setup Node.js App"

2. **Create Node.js Application**
   - Click "Create Application"
   - Node.js Version: Select latest (14.x or higher)
   - Application Mode: Production
   - Application Root: `/home/username/public_html`
   - Application URL: maxgreenskills.org
   - Application Startup File: `server.js`
   - Click "Create"

3. **Upload Files**
   - Use File Manager or FTP to upload all files to application root
   - Upload these files:
     ```
     - index.html
     - about.html
     - skills.html
     - projects.html
     - Events.html
     - OurTeam.html
     - OurPartners.html
     - gallery.html
     - contact.html
     - ApplyNow.html
     - beautician.html
     - curriculum.html
     - newspaper_archive.html
     - style.css
     - script.js
     - server.js
     - package.json
     - ecosystem.config.js
     - .env
     - .htaccess
     - Images/ (folder with all images)
     ```

4. **Install Dependencies in cPanel**
   - In "Setup Node.js App" interface
   - Click "Run NPM Install" button
   - Or use Terminal:
     ```bash
     cd /home/username/public_html
     npm install --production
     ```

5. **Configure Environment**
   - Edit `.env` file:
     ```
     NODE_ENV=production
     PORT=3000
     HOST=0.0.0.0
     DOMAIN=https://maxgreenskills.org
     ```

6. **Start Application**
   - Click "Start App" in cPanel Node.js interface
   - Or restart: "Restart App"

#### Step 2: Configure Apache (if needed)

The `.htaccess` file is already configured to:
- Force HTTPS
- Proxy requests to Node.js app
- Enable compression
- Set security headers

#### Step 3: SSL Setup

1. **Enable SSL in cPanel**
   - Go to "SSL/TLS Status"
   - Enable AutoSSL for maxgreenskills.org
   - Or install Let's Encrypt certificate

2. **Force HTTPS**
   - Already configured in `.htaccess`

---

### Option 2: VPS Deployment (Ubuntu/Linux)

#### Step 1: Server Setup

1. **Update System**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

3. **Install PM2 (Process Manager)**
   ```bash
   sudo npm install -g pm2
   ```

4. **Install Nginx**
   ```bash
   sudo apt install -y nginx
   ```

#### Step 2: Upload Files

1. **Create Application Directory**
   ```bash
   sudo mkdir -p /var/www/maxgreenskills.org
   cd /var/www/maxgreenskills.org
   ```

2. **Upload Files** (using SCP, FTP, or Git)
   ```bash
   # If using Git
   git clone <your-repo-url> .

   # Or upload files manually via SCP
   scp -r * user@server:/var/www/maxgreenskills.org/
   ```

3. **Set Permissions**
   ```bash
   sudo chown -R $USER:$USER /var/www/maxgreenskills.org
   ```

#### Step 3: Install Dependencies

```bash
cd /var/www/maxgreenskills.org
npm install --production
```

#### Step 4: Configure Environment

```bash
nano .env
```

Set production values:
```
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
DOMAIN=https://maxgreenskills.org
```

#### Step 5: Start with PM2

```bash
# Start application
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Follow the command output instructions

# Check status
pm2 status

# View logs
pm2 logs max-green-skills
```

#### Step 6: Configure Nginx

1. **Create Nginx Configuration**
   ```bash
   sudo nano /etc/nginx/sites-available/maxgreenskills.org
   ```

2. **Add Configuration**
   ```nginx
   server {
       listen 80;
       listen [::]:80;
       server_name maxgreenskills.org www.maxgreenskills.org;

       # Redirect to HTTPS
       return 301 https://$server_name$request_uri;
   }

   server {
       listen 443 ssl http2;
       listen [::]:443 ssl http2;
       server_name maxgreenskills.org www.maxgreenskills.org;

       # SSL Configuration (Let's Encrypt)
       ssl_certificate /etc/letsencrypt/live/maxgreenskills.org/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/maxgreenskills.org/privkey.pem;

       # SSL Settings
       ssl_protocols TLSv1.2 TLSv1.3;
       ssl_ciphers HIGH:!aNULL:!MD5;
       ssl_prefer_server_ciphers on;

       # Root directory
       root /var/www/maxgreenskills.org;

       # Gzip compression
       gzip on;
       gzip_vary on;
       gzip_min_length 1024;
       gzip_types text/plain text/css text/xml text/javascript application/javascript application/json;

       # Serve static files
       location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|webp)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
           access_log off;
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

3. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/maxgreenskills.org /etc/nginx/sites-enabled/
   ```

4. **Test Nginx Configuration**
   ```bash
   sudo nginx -t
   ```

5. **Restart Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

#### Step 7: Setup SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL Certificate
sudo certbot --nginx -d maxgreenskills.org -d www.maxgreenskills.org

# Follow prompts and choose to redirect HTTP to HTTPS

# Test auto-renewal
sudo certbot renew --dry-run
```

#### Step 8: Configure Firewall

```bash
# Allow SSH, HTTP, HTTPS
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

---

## Post-Deployment

### 1. Verify Deployment

Visit your website:
- https://maxgreenskills.org
- Check all pages load correctly
- Test contact form
- Verify images display
- Check mobile responsiveness

### 2. Monitor Application

**Using PM2:**
```bash
# Check status
pm2 status

# View logs
pm2 logs max-green-skills

# Monitor resources
pm2 monit

# Restart if needed
pm2 restart max-green-skills
```

### 3. Maintenance Commands

**Update Application:**
```bash
cd /var/www/maxgreenskills.org
git pull  # If using Git
npm install --production
pm2 restart max-green-skills
```

**View Logs:**
```bash
pm2 logs max-green-skills --lines 100
```

**Stop Application:**
```bash
pm2 stop max-green-skills
```

### 4. Backup Strategy

**Regular Backups:**
```bash
# Backup files
tar -czf maxgreenskills-backup-$(date +%Y%m%d).tar.gz /var/www/maxgreenskills.org

# Backup to remote location
scp maxgreenskills-backup-*.tar.gz user@backup-server:/backups/
```

---

## Troubleshooting

### Application Not Starting

1. **Check Logs:**
   ```bash
   pm2 logs max-green-skills
   ```

2. **Check Port:**
   ```bash
   sudo netstat -tulpn | grep 3000
   ```

3. **Check Environment:**
   ```bash
   cat .env
   ```

### SSL Issues

1. **Renew Certificate:**
   ```bash
   sudo certbot renew
   sudo systemctl reload nginx
   ```

### Performance Issues

1. **Increase PM2 Instances:**
   Edit `ecosystem.config.js`:
   ```javascript
   instances: 4  // Increase based on CPU cores
   ```

2. **Enable Nginx Caching**
3. **Optimize Images**

---

## Security Best Practices

1. Keep Node.js and dependencies updated
2. Use strong passwords for server access
3. Enable firewall (UFW)
4. Regular security updates: `sudo apt update && sudo apt upgrade`
5. Monitor logs regularly
6. Use environment variables for sensitive data
7. Enable fail2ban for SSH protection

---

## Support & Contact

**Developer:** Junaid Ul Haque Sheikh
- WhatsApp: +92 335 9033554
- WhatsApp: +92 334 3046525

**Organization:** Max Green Skill Development Organisation
- Website: https://maxgreenskills.org
- Email: info@maxgreenskills.org
- Phone: +92 333 3900728

---

## Quick Deployment Checklist

- [ ] Domain DNS configured
- [ ] SSL certificate installed
- [ ] Files uploaded to server
- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables configured (`.env`)
- [ ] Application started (PM2 or cPanel)
- [ ] Nginx/Apache configured (if VPS)
- [ ] Firewall configured
- [ ] HTTPS working
- [ ] All pages accessible
- [ ] Contact form working
- [ ] Images loading correctly
- [ ] Mobile responsive working
- [ ] PM2 auto-restart configured
- [ ] Backup system setup
- [ ] Monitoring enabled

---

**Deployment Date:** January 2026
**Version:** 1.0.0
**Status:** Production Ready ✅
