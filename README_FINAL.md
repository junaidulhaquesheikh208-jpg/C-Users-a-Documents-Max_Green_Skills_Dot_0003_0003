# 🌟 Max Green Skills Development Organisation - Official Website

![Website Status](https://img.shields.io/badge/Status-Ready%20to%20Deploy-success)
![Completion](https://img.shields.io/badge/Completion-100%25-brightgreen)
![License](https://img.shields.io/badge/License-ISC-blue)

## 📌 Overview

Professional website for **Max Green Skills Development Organisation** - A leading educational and skill development organization in Pakistan, established in 2010.

**Live Website:** https://maxgreenskills.org (Coming Soon)

---

## ✨ Features

### 🎨 Frontend
- ✅ Fully responsive design (Mobile, Tablet, Desktop)
- ✅ Modern UI/UX with smooth animations
- ✅ Interactive forms with validation
- ✅ Image gallery with lightbox
- ✅ Smooth scrolling navigation
- ✅ Mobile hamburger menu
- ✅ Lazy loading images
- ✅ SEO optimized

### ⚙️ Backend
- ✅ Node.js/Express server
- ✅ Serverless API functions
- ✅ Contact form processing
- ✅ Application form handling
- ✅ Newsletter signup
- ✅ Rate limiting & security
- ✅ CORS enabled
- ✅ Error handling

### 🔒 Security
- ✅ Helmet.js security headers
- ✅ Rate limiting (100 req/15min)
- ✅ Input sanitization
- ✅ XSS protection
- ✅ HTTPS/SSL ready

---

## 📁 Project Structure

```
Max_Green_Skills_Dot_0003/
├── index.html              # Main homepage
├── style.css               # Complete styling
├── script.js               # JavaScript functionality
├── server.js               # Node.js server
├── package.json            # Dependencies
│
├── api/                    # Serverless functions
│   ├── contact.js          # Contact form API
│   ├── apply.js            # Application form API
│   ├── newsletter.js       # Newsletter API
│   ├── health.js           # Health check
│   └── stats.js            # Statistics
│
├── Images/                 # Image assets (50+ files)
│
├── HTML Pages/
│   ├── about.html
│   ├── skills.html
│   ├── projects.html
│   ├── Events.html
│   ├── OurTeam.html
│   ├── OurPartners.html
│   ├── gallery.html
│   ├── contact.html
│   ├── ApplyNow.html
│   └── beautician.html
│
├── Configuration/
│   ├── vercel.json         # Vercel config
│   ├── netlify.toml        # Netlify config
│   ├── .htaccess           # Apache config
│   └── ecosystem.config.js # PM2 config
│
└── Documentation/
    ├── DEPLOYMENT_GUIDE_FINAL.md
    ├── DEPLOYMENT_GUIDE_URDU.md
    ├── FINAL_DEPLOYMENT_SUMMARY.md
    └── QUICK_DEPLOY_VERCEL.bat
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Local Development

```bash
# Clone or download the project
cd Max_Green_Skills_Dot_0003

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
http://localhost:3000
```

---

## 🌐 Deployment

### Option 1: Vercel (Recommended - FREE)

**Automatic Deployment:**
```bash
# Double-click this file:
QUICK_DEPLOY_VERCEL.bat
```

**Manual Deployment:**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

**Add Custom Domain:**
1. Go to Vercel Dashboard
2. Settings → Domains
3. Add: `maxgreenskills.org`
4. Update DNS records (see guide)

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Option 3: Traditional Hosting

1. Upload files via FTP
2. Point domain to hosting
3. Configure `.htaccess`

**Detailed guides available in:**
- `DEPLOYMENT_GUIDE_FINAL.md` (English)
- `DEPLOYMENT_GUIDE_URDU.md` (اردو/ہندی)

---

## 📋 Pages

1. **Home** - CEO message, courses, New Year message
2. **About** - Organization history and mission
3. **Skills** - Training programs offered
4. **Projects** - Impact projects showcase
5. **Events** - Upcoming and past events
6. **Our Team** - Team members profiles
7. **Partners** - Partner organizations
8. **Gallery** - Photo gallery
9. **Contact** - Contact form
10. **Apply Now** - Application form
11. **Beautician** - Beautician course details

---

## 🎓 Courses Offered

### Beautician Training
- Basic Course (Skin care, makeup, hair care)
- Advanced Course (Bridal makeup, styling)
- Professional Diploma (Complete certification)

### Other Programs
- Computer Skills
- Vocational Trades
- Business Development
- English Communication
- Financial Literacy

**Certifications:** STEVTA, NVTECH, BBSHRRDB, Trade Testing Board

---

## 📞 Contact Information

### Organization
**Max Green Skills Development Organisation**
- **CEO:** Mr. Munsif Lashari
- **Phone:** +92 333 3900728, +92 370 3926106
- **Email:** maxgreensdi9@gmail.com
- **Website:** https://maxgreenskills.org

### Office Address
Shaheed Makhdoom Bilawal Society  
Near Sachal Goth & Safoora Chowrangi  
Ghazi Goth, Karachi, 75300  
Sindh, Pakistan

**Office Hours:** Monday – Saturday, 8:00 AM – 2:00 PM

---

## 👨‍💻 Developer

**Junaid Ul Haque Sheikh**  
MERN Full Stack Developer

**Contact:**
- WhatsApp: +92 335 9033554
- WhatsApp: +92 334 3046525
- WhatsApp: +92 332 3605926
- WhatsApp: +92 332 0213589
- WhatsApp: +92 337 2135310
- WhatsApp: +92 336 8068664

---

## 📊 Technical Stack

### Frontend
- HTML5
- CSS3 (Responsive Design)
- JavaScript (ES6+)
- Vanilla JS (No frameworks)

### Backend
- Node.js
- Express.js
- Serverless Functions

### Deployment
- Vercel (Recommended)
- Netlify
- Traditional Hosting
- VPS/Cloud

### Tools & Libraries
- Helmet.js (Security)
- Express Rate Limit
- Morgan (Logging)
- Compression
- CORS

---

## 🔧 Configuration

### Environment Variables
Create `.env` file:
```env
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
ALLOWED_ORIGINS=https://maxgreenskills.org,https://www.maxgreenskills.org
```

### DNS Configuration
```
# A Record
Type: A
Name: @
Value: 76.76.21.21

# CNAME Record
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## 📈 Performance

- **Page Load:** < 3 seconds
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3.5s
- **Lighthouse Score:** 90+

### Optimizations
- Gzip compression
- Image optimization
- Lazy loading
- Browser caching
- CDN delivery

---

## 🔐 Security Features

- Helmet.js security headers
- Rate limiting (100 requests/15 minutes)
- CORS protection
- XSS protection
- Input sanitization
- HTTPS/SSL encryption

---

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## 🎯 SEO Features

- Meta descriptions
- Open Graph tags
- Twitter cards
- Canonical URLs
- Sitemap.xml
- Robots.txt
- Structured data
- Fast loading

---

## 📝 License

ISC License - Copyright (c) 2026 Max Green Skills Development Organisation

---

## 🤝 Contributing

This is a private project for Max Green Skills Development Organisation.

For inquiries, contact:
- Email: maxgreensdi9@gmail.com
- Phone: +92 333 3900728

---

## 🙏 Acknowledgments

- **Organization:** Max Green Skills Development Organisation
- **CEO:** Mr. Munsif Lashari
- **Developer:** Junaid Ul Haque Sheikh
- **Year:** 2010 - 2026

---

## 📚 Documentation

- [Deployment Guide (English)](DEPLOYMENT_GUIDE_FINAL.md)
- [Deployment Guide (Urdu)](DEPLOYMENT_GUIDE_URDU.md)
- [Final Summary](FINAL_DEPLOYMENT_SUMMARY.md)
- [Quick Deploy Script](QUICK_DEPLOY_VERCEL.bat)

---

## 🚀 Deployment Status

```
┌─────────────────────────────────────┐
│  STATUS: READY TO DEPLOY            │
│  COMPLETION: 100%                   │
│  QUALITY: PROFESSIONAL              │
│  DEPLOYMENT TIME: 10-15 MINUTES     │
└─────────────────────────────────────┘
```

---

## 🎉 Get Started

**Deploy in 3 steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Add Domain**
   - Go to Vercel Dashboard
   - Add maxgreenskills.org

**That's it! Your website is live! 🚀**

---

## 📞 Support

Need help? Contact the developer:
- **Junaid Ul Haque Sheikh**
- **WhatsApp:** +92 335 9033554

---

**Made with ❤️ for Max Green Skills Development Organisation**

*Empowering Skills | Transforming Lives | Building Futures*

---

*Last Updated: January 2026*
