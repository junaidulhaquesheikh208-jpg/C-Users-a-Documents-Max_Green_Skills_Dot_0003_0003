# MAX GREEN SKILLS DEVELOPMENT ORGANISATION - COMPLETE IMPLEMENTATION

## PROJECT OVERVIEW
Complete website for Max Green Skills Development Organisation - Empowering communities through education and skill development across Pakistan.

## KEY FEATURES
- Responsive design for all devices
- Interactive contact and application forms
- Government certification programs showcase
- Beautician courses promotion
- CEO message section
- Social media integration
- Professional team presentation
- Gallery and events sections
- Comprehensive contact information

## TECHNOLOGY STACK
- Frontend: HTML5, CSS3, JavaScript (ES6+)
- Backend: Node.js with Express.js
- Security: Helmet.js, Rate Limiting, CORS
- Deployment: PM2, Nginx, SSL

## MAIN FILES

### index.html
- Complete homepage with all sections
- Navigation menu with all pages
- CEO message section
- Beautician admission banner
- New Year 2026 message
- About section
- Skills & Training programs
- Impact projects
- Contact form
- Footer with complete contact details

### style.css
- Modern responsive design
- Green color scheme matching brand
- Enhanced animations and transitions
- Mobile-first approach
- Accessibility features
- Performance optimized

### script.js
- Form validation and submission
- Smooth scrolling navigation
- Dynamic content loading
- Mobile menu toggle
- Scroll-to-top button
- Interactive elements
- Security features

### server.js
- Production-ready Express server
- Security headers (Helmet.js)
- Rate limiting protection
- API endpoints for forms
- Logging and monitoring
- Static file serving
- Health check endpoints

## DEPLOYMENT INSTRUCTIONS

### For Production Deployment to https://maxgreenskills.org:

1. Server Requirements:
   - Linux server (Ubuntu 20.04+)
   - Node.js v14+
   - PM2 process manager
   - Nginx web server
   - SSL certificate (Let's Encrypt)

2. Upload files to server:
   - All HTML files
   - CSS and JS files
   - Images folder
   - Server.js and package.json
   - All other assets

3. Install dependencies:
   ```bash
   npm install
   ```

4. Configure environment:
   ```bash
   cp .env.example .env
   # Update with production values
   ```

5. Start with PM2:
   ```bash
   pm2 start ecosystem.config.js
   ```

6. Set up Nginx reverse proxy to serve on port 80/443 with SSL

## SECURITY FEATURES
- Helmet.js security headers
- Rate limiting (100 requests per 15 min per IP)
- Input validation and sanitization
- CORS configured for specific domains
- HTTPS enforced with HSTS
- XSS protection headers

## PERFORMANCE OPTIMIZATIONS
- Gzip compression
- Static asset caching
- Lazy loading images
- Minified assets
- Efficient routing

## CONTACT INFORMATION
Max Green Skills Development Organisation
Address: Shaheed Makhdoom Bilawal Society, Near Sachal Goth & Safoora Chowrangi, Ghazi Goth, Karachi, 75300, Sindh, Pakistan
Phone: +92 333 3900728
Email: info@maxgreenskills.org
Website: https://maxgreenskills.org

Web Development by: Junaid Ul Haque Sheikh - MERN Full Stack Developer