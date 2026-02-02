# Quick Deployment Guide - Max Green Skills

Deploy to https://maxgreenskills.org in minutes!

## For cPanel Hosting (Shared Hosting)

### Step 1: Upload Files
Upload all files to your cPanel File Manager:
- All HTML files
- style.css
- script.js
- server.js
- package.json
- ecosystem.config.js
- .env
- .htaccess
- Images folder

### Step 2: Setup Node.js in cPanel
1. Go to **Setup Node.js App** in cPanel
2. Click **Create Application**
3. Settings:
   - Node.js Version: Latest (14.x+)
   - Application Mode: **Production**
   - Application Root: `/home/username/public_html`
   - Application URL: `maxgreenskills.org`
   - Application Startup File: `server.js`
4. Click **Create**

### Step 3: Install Dependencies
In cPanel Node.js interface:
- Click **Run NPM Install**

Or use Terminal:
```bash
cd /home/username/public_html
npm install --production
```

### Step 4: Configure Environment
Edit `.env` file:
```
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
DOMAIN=https://maxgreenskills.org
```

### Step 5: Start Application
In cPanel Node.js interface:
- Click **Start App**

### Step 6: Enable SSL
1. Go to **SSL/TLS Status** in cPanel
2. Enable AutoSSL for maxgreenskills.org
3. Wait for certificate installation

### Done!
Visit: https://maxgreenskills.org

---

## For VPS/Cloud Server (Ubuntu/Linux)

### Step 1: Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### Step 2: Install PM2
```bash
sudo npm install -g pm2
```

### Step 3: Upload Files
```bash
sudo mkdir -p /var/www/maxgreenskills.org
cd /var/www/maxgreenskills.org
# Upload your files here
```

### Step 4: Install Dependencies
```bash
npm install --production
```

### Step 5: Configure Environment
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

### Step 6: Start with PM2
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Step 7: Install Nginx
```bash
sudo apt install -y nginx
```

Create config:
```bash
sudo nano /etc/nginx/sites-available/maxgreenskills.org
```

Add:
```nginx
server {
    listen 80;
    server_name maxgreenskills.org www.maxgreenskills.org;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/maxgreenskills.org /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 8: Install SSL
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d maxgreenskills.org -d www.maxgreenskills.org
```

### Done!
Visit: https://maxgreenskills.org

---

## Post-Deployment Checklist

- [ ] Website loads at https://maxgreenskills.org
- [ ] All pages are accessible
- [ ] Images are loading
- [ ] Contact form works
- [ ] Mobile view is responsive
- [ ] SSL certificate is active (padlock icon)
- [ ] No console errors in browser

---

## Troubleshooting

### Website Not Loading
```bash
# Check if app is running
pm2 status

# View logs
pm2 logs max-green-skills

# Restart
pm2 restart max-green-skills
```

### SSL Not Working
```bash
# Renew certificate
sudo certbot renew
sudo systemctl reload nginx
```

### Port Already in Use
Change PORT in `.env` to different number (e.g., 3001, 8080)

---

## Useful Commands

### PM2 Commands
```bash
pm2 status              # Check status
pm2 logs                # View logs
pm2 restart all         # Restart all apps
pm2 stop all            # Stop all apps
pm2 delete all          # Delete all apps
```

### Nginx Commands
```bash
sudo systemctl status nginx    # Check status
sudo systemctl restart nginx   # Restart
sudo nginx -t                  # Test config
```

---

## Support

**Developer:** Junaid Ul Haque Sheikh
- WhatsApp: +92 335 9033554
- WhatsApp: +92 334 3046525

**Organization:** Max Green Skills
- Email: info@maxgreenskills.org
- Phone: +92 333 3900728

---

**Ready to deploy? Follow the steps above! 🚀**
