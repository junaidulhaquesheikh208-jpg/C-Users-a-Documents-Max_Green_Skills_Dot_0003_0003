# Max Green Skills Development Organisation - Deployment Guide

## Domain Information
- **Primary Domain**: maxgreenskills.org
- **WWW Domain**: www.maxgreenskills.org

## Deployment Platform
- **Platform**: Vercel
- **Alternative Platforms**: Render, Netlify, AWS, DigitalOcean

## Pre-Deployment Checklist

### 1. Code Quality Checks
- [x] HTML validation completed
- [x] CSS validation completed  
- [x] JavaScript validation completed
- [x] Accessibility compliance verified
- [x] SEO optimization completed
- [x] Mobile responsiveness tested
- [x] Cross-browser compatibility tested

### 2. Security Checks
- [x] All API endpoints secured
- [x] Rate limiting implemented
- [x] XSS protection enabled
- [x] CSRF protection enabled
- [x] Input validation implemented
- [x] Secure headers configured

### 3. Performance Optimization
- [x] Images optimized
- [x] CSS minified
- [x] JavaScript minified
- [x] Gzip compression enabled
- [x] Caching headers configured
- [x] CDN ready

## Deployment Steps

### Step 1: Prepare Environment
```bash
# Clone repository
git clone <repository-url>
cd max-green-skills

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### Step 2: Configure Environment Variables
```env
# Environment
NODE_ENV=production

# Server Configuration
PORT=3000
HOST=0.0.0.0

# CORS Configuration
ALLOWED_ORIGINS=https://maxgreenskills.org,https://www.maxgreenskills.org,http://localhost:3000

# Security
TRUST_PROXY=true
```

### Step 3: Vercel Deployment

#### Option A: Using Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

#### Option B: Manual Configuration
1. Go to [vercel.com](https://vercel.com)
2. Sign in with your account
3. Click "New Project"
4. Import your Git repository
5. Configure the project:
   - Framework Preset: `Other`
   - Build Command: `npm run build` (if applicable)
   - Output Directory: `.` (root)
   - Root Directory: `.` (root)
6. Add Environment Variables:
   - `NODE_ENV=production`
   - `ALLOWED_ORIGINS=https://maxgreenskills.org,https://www.maxgreenskills.org`
7. Click "Deploy"

### Step 4: Domain Configuration
1. In Vercel dashboard, go to your project
2. Navigate to Settings > Domains
3. Add custom domain: `maxgreenskills.org`
4. Add www subdomain: `www.maxgreenskills.org`
5. Follow DNS configuration instructions provided by Vercel

### Step 5: SSL Certificate
- Vercel automatically provisions SSL certificates for custom domains
- Wait for SSL certificate to be issued (usually 10-30 minutes)

## Post-Deployment Verification

### 1. Functional Testing
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Contact form submits successfully
- [ ] Application form submits successfully
- [ ] Newsletter signup works
- [ ] All pages accessible
- [ ] Mobile responsiveness verified

### 2. Performance Testing
- [ ] PageSpeed Insights score > 80
- [ ] GTmetrix score > 80
- [ ] Load time < 3 seconds
- [ ] All resources load properly

### 3. Security Verification
- [ ] HTTPS enforced
- [ ] Security headers present
- [ ] Mixed content issues resolved
- [ ] Form submissions secure

## Monitoring and Maintenance

### Health Check Endpoint
- URL: `https://maxgreenskills.org/health`
- Expected Response: Status 200 with health information

### Logs Access
- Vercel dashboard: `https://vercel.com/<username>/<project>/logs`
- CLI: `vercel logs <project-name> --prod`

### Backup Strategy
- Daily automated backups of application logs
- Weekly code repository backups
- Monthly database backups (when implemented)

## Troubleshooting

### Common Issues

#### Issue: SSL Certificate Not Issued
**Solution:**
1. Verify DNS records are correctly pointing to Vercel
2. Check that domain is not used elsewhere
3. Wait up to 24 hours for propagation

#### Issue: Forms Not Submitting
**Solution:**
1. Check API endpoint URLs
2. Verify CORS configuration
3. Confirm server logs for errors

#### Issue: Images Not Loading
**Solution:**
1. Verify image paths are correct
2. Check file permissions
3. Confirm image formats are supported

### Support Contacts
- **Technical Support**: info@maxgreenskills.org
- **Domain Registrar**: [Your registrar contact]
- **Hosting Provider**: Vercel Support

## Rollback Procedure
1. Identify the problematic deployment
2. Use Vercel dashboard to rollback to previous version
3. Or use CLI: `vercel rollback <deployment-id>`

## Deployment Automation
- CI/CD pipeline configured with GitHub Actions
- Automatic deployments on merge to main branch
- Staging environment for testing
- Production deployment after approval

## Contact Information
For deployment assistance:
- Email: info@maxgreenskills.org
- Phone: +92 333 3900728
- Web Development: Junaid Ul Haque Sheikh