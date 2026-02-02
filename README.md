# Max Green Skills Development Organisation

## Overview
Max Green Skills Development Organisation is a comprehensive educational platform focused on empowering communities through education and skill development across Pakistan. The organization specializes in providing government-recognized certification programs in various fields including beautician training, computer skills, vocational trades, and business development.

## Features
- Responsive design for all devices
- Interactive contact and application forms
- Social media integration
- SEO optimized
- Security enhanced with Helmet.js
- Rate limiting to prevent abuse
- Comprehensive logging and monitoring
- Enhanced accessibility features
- Form validation with real-time feedback

## Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js with Express.js
- **Security**: Helmet.js, CORS, Rate Limiting
- **Deployment**: Vercel, PM2, Nginx, Let's Encrypt SSL

## Installation

### Prerequisites
- Node.js v14 or higher
- npm or yarn package manager

### Local Development Setup

1. Clone the repository:
```bash
git clone https://github.com/your-username/max-green-skills.git
cd max-green-skills
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
NODE_ENV=development
PORT=3000
HOST=localhost
```

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Production Deployment

### Vercel Deployment (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy to production:
```bash
vercel --prod
```

### Server Requirements (for self-hosting)
- Linux server (Ubuntu 20.04 LTS recommended)
- Node.js v14+
- PM2 process manager
- Nginx web server
- SSL certificate

### Deployment Steps

1. Follow the detailed instructions in [DEPLOYMENT_CONFIG.md](DEPLOYMENT_CONFIG.md)

2. The production application runs on port 3000 by default and is served through Nginx with SSL

## Project Structure
```
max-green-skills/
├── Images/                 # Image assets
├── styles/                 # Additional CSS files
├── api/                    # Vercel API routes
├── logs/                   # Application logs (created automatically)
├── index.html             # Main landing page
├── about.html             # About us page
├── contact.html           # Contact page
├── ApplyNow.html          # Application page
├── style.css              # Main stylesheet
├── script.js              # Client-side JavaScript
├── server.js              # Node.js server
├── package.json           # Dependencies and scripts
├── ecosystem.config.js    # PM2 configuration
├── vercel.json            # Vercel configuration
├── .env.example           # Environment variables template
├── DEPLOYMENT_CONFIG.md   # Deployment instructions
└── README.md              # This file
```

## API Endpoints

### POST /api/contact
Submit contact form data
- Required fields: name, email, message
- Returns success/error message

### POST /api/apply
Submit application form data
- Required fields: name, email
- Returns success/error message

### POST /api/newsletter
Subscribe to newsletter
- Required field: email
- Returns success/error message

### GET /api/stats
Get application statistics
- Returns counts of contacts, applications, subscribers

### GET /health
Health check endpoint
- Returns server status and metrics

## Security Features

- **Helmet.js**: Implements multiple security headers
- **Rate Limiting**: Prevents abuse with 100 requests per 15 minutes per IP
- **Input Validation**: All form inputs are validated and sanitized
- **CORS**: Configured for specific origins only
- **HTTPS**: Enforced with HSTS
- **XSS Protection**: Headers prevent cross-site scripting

## Performance Optimizations

- **Gzip Compression**: Reduces response sizes
- **Static Asset Caching**: Long-term caching for static files
- **Lazy Loading**: Images load as they come into view
- **Minified Assets**: Optimized for faster loading

## Environment Variables

- `NODE_ENV`: Environment mode (development/production)
- `PORT`: Server port (default: 3000)
- `HOST`: Server host (default: 0.0.0.0)
- `ALLOWED_ORIGINS`: Comma-separated list of allowed origins for CORS

## Scripts

- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm run pm2`: Start with PM2
- `npm run pm2-stop`: Stop PM2 processes
- `npm run pm2-restart`: Restart PM2 processes
- `npm run pm2-logs`: View PM2 logs

## Deployment

For deployment to maxgreenskills.org, follow these steps:

1. Ensure all environment variables are configured
2. Run the deployment script: `DEPLOY.BAT`
3. Configure custom domain in Vercel dashboard
4. Verify SSL certificate installation
5. Test all functionality

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Contact

For inquiries about the Max Green Skills Development Organisation:
- Email: info@maxgreenskills.org
- Phone: +92 333 3900728
- Address: Shaheed Makhdoom Bilawal Society, Near Sachal Goth & Safoora Chowrangi, Ghazi Goth, Karachi, 75300, Sindh, Pakistan

Web Development by: Junaid Ul Haque Sheikh - MERN Full Stack Developer