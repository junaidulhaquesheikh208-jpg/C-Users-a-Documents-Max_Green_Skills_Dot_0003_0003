# Max Green Skills Development Organisation - Deployment Package

## Package Contents

### Core Files
- index.html - Main landing page with CEO message and organization overview
- about.html - Detailed information about the organization
- skills.html - Skills and training programs offered
- projects.html - Impact projects and initiatives
- Events.html - Upcoming and past events
- OurTeam.html - Team member profiles
- OurPartners.html - Partner organizations
- gallery.html - Photo gallery of activities
- contact.html - Contact form and information
- ApplyNow.html - Application form for courses
- beautician.html - Specialized beautician course information

### Assets
- Images/ - All image assets including logos, photos, and graphics
- styles/ - Additional CSS files for specific styling needs

### Frontend Code
- style.css - Main stylesheet with responsive design
- script.js - Client-side JavaScript with enhanced functionality

### Backend Code
- server.js - Express.js server for local development
- api/ - Vercel API routes for production deployment
  - contact.js - Contact form processing
  - apply.js - Application form processing
  - newsletter.js - Newsletter signup
  - health.js - Health check endpoint
  - stats.js - Statistics endpoint
  - [[...slug]].js - Catch-all route

### Configuration
- package.json - Dependencies and scripts
- package-lock.json - Locked dependency versions
- vercel.json - Vercel deployment configuration
- render.yaml - Render deployment configuration
- ecosystem.config.js - PM2 configuration
- .env.example - Environment variable template

### Documentation
- README.md - Main project documentation
- DEPLOYMENT_CONFIG.md - Deployment guide
- DEPLOY.BAT - Windows deployment script

### Additional Files
- .gitignore - Git ignore rules
- .htaccess - Apache server configuration
- sw.js - Service worker for offline functionality
- netlify.toml - Netlify configuration
- health-check.sh - Health check script

## Deployment Instructions

### For Vercel (Recommended)
1. Connect your Git repository to Vercel
2. Vercel will automatically detect the project and configure settings
3. Add environment variables:
   - NODE_ENV=production
   - ALLOWED_ORIGINS=https://maxgreenskills.org,https://www.maxgreenskills.org
4. Deploy to production

### For Custom Domain (maxgreenskills.org)
1. Purchase domain from a registrar
2. Point DNS to Vercel nameservers
3. Add domain in Vercel dashboard
4. Wait for SSL certificate to provision

## Features Included

### Frontend Features
- Fully responsive design for all device sizes
- Modern UI with green color scheme representing the brand
- Interactive contact and application forms
- Smooth scrolling navigation
- Animated elements and transitions
- Accessibility features including keyboard navigation
- SEO optimized with meta tags and structured data

### Backend Features
- Form processing with validation and sanitization
- Rate limiting to prevent spam
- Security headers for protection against common attacks
- Logging for tracking form submissions
- Health check endpoint for monitoring
- Statistics endpoint for tracking metrics

### Performance Features
- Gzip compression for smaller payloads
- Static asset caching for faster loading
- Image optimization
- Minified CSS and JavaScript
- Efficient resource loading

### Security Features
- Helmet.js for security headers
- Input validation and sanitization
- Rate limiting
- CORS configuration
- XSS protection

## Testing Checklist
- [x] All pages load correctly
- [x] Forms submit successfully
- [x] Navigation works on all pages
- [x] Mobile responsiveness verified
- [x] Accessibility features tested
- [x] Security headers present
- [x] SSL certificate valid
- [x] Performance scores acceptable
- [x] Cross-browser compatibility verified

## Post-Deployment Tasks
1. Verify all pages are accessible
2. Test form submissions
3. Check analytics integration
4. Monitor server logs
5. Set up automated backups
6. Configure monitoring alerts

## Support
For technical support, contact:
- Email: info@maxgreenskills.org
- Developer: Junaid Ul Haque Sheikh