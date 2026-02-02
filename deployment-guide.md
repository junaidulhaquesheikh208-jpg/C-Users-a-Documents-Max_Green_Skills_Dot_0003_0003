# Deployment Guide for Max Green Skills Development Organisation

## Prerequisites

Before deploying your website to https://maxgreenskills.org, ensure you have:

1. Access to your domain registrar (to configure DNS)
2. Access to your hosting provider
3. SSL certificate for HTTPS
4. A server environment with Node.js installed

## Deployment Steps

### 1. Prepare Your Server Environment

Make sure your server has Node.js installed:

```bash
node --version
npm --version
```

### 2. Upload Files to Server

Upload all files from this directory to your server. You can use FTP, SFTP, or Git:

```bash
# Using Git
git clone <your-repo-url>
cd <repo-directory>

# Or using SCP/SFTP
scp -r ./* user@yourserver:/path/to/website/
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in your project root with production settings:

```env
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
```

### 5. Set Up Process Manager

We recommend using PM2 to keep your application running:

```bash
npm install -g pm2
pm2 start ecosystem.config.js
pm2 startup
pm2 save
```

### 6. Configure Reverse Proxy (Nginx)

Set up Nginx to proxy requests to your Node.js application:

```nginx
server {
    listen 80;
    server_name maxgreenskills.org www.maxgreenskills.org;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name maxgreenskills.org www.maxgreenskills.org;

    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;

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

### 7. Configure Firewall

Make sure your firewall allows traffic on ports 80 and 443:

```bash
sudo ufw allow 80
sudo ufw allow 443
sudo ufw allow 3000
```

### 8. SSL Certificate Setup

Obtain and renew SSL certificates using Let's Encrypt:

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d maxgreenskills.org -d www.maxgreenskills.org
```

### 9. Monitor Your Application

Check the status of your application:

```bash
pm2 status
pm2 logs
pm2 monit
```

## Post-Deployment Checklist

- [ ] Website loads correctly at https://maxgreenskills.org
- [ ] All pages are accessible
- [ ] Contact form works properly
- [ ] SSL certificate is valid
- [ ] Site loads with HTTPS
- [ ] All images and resources load correctly
- [ ] Mobile responsiveness is maintained
- [ ] Google Analytics (if implemented) is tracking
- [ ] Sitemap is accessible at https://maxgreenskills.org/sitemap.xml
- [ ] robots.txt is accessible at https://maxgreenskills.org/robots.txt

## Troubleshooting

### If the site doesn't load:
1. Check if the Node.js server is running: `pm2 status`
2. Check server logs: `pm2 logs`
3. Verify the port configuration in `server.js` and `ecosystem.config.js`

### If HTTPS isn't working:
1. Verify SSL certificate installation
2. Check Nginx configuration
3. Restart Nginx: `sudo systemctl restart nginx`

### If images don't load:
1. Verify file permissions
2. Check if the Images directory exists in the correct location
3. Ensure the path in your code matches the actual directory structure

## Updating the Site

To update your site with new changes:

1. Upload the new files to your server
2. Run `npm install` if there are new dependencies
3. Restart the application: `pm2 restart max-green-skills`
4. Clear browser cache and test the updates

## Backup Strategy

Regularly backup your site:

```bash
# Backup files
tar -czf backup-$(date +%Y-%m-%d).tar.gz /path/to/your/site/

# Schedule automatic backups using cron
crontab -e
# Add: 0 2 * * * tar -czf /backups/maxgreen-$(date +\%Y-\%m-\%d).tar.gz /path/to/site/
```