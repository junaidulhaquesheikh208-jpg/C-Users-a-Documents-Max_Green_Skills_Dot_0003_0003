// This server.js file is maintained for backward compatibility with local development
// For Vercel deployment, the API routes in the /api directory are used instead
const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const morgan = require('morgan');
const fs = require('fs');
require('dotenv').config();

const app = express();

// Set port
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

// CORS middleware
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*',
    credentials: true
}));

// Morgan logging middleware
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});

app.use(limiter);

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'", "https://*.facebook.com", "https://*.fbcdn.net", "https://www.google-analytics.com"],
            frameSrc: ["'self'", "https://www.facebook.com", "https://www.youtube.com"],
            fontSrc: ["'self'", "https:", "data:"],
            objectSrc: ["'none'"],
            upgradeInsecureRequests: [],
        },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: { policy: 'same-origin' },
    crossOriginResourcePolicy: { policy: 'same-site' },
    hidePoweredBy: true,
    hsts: {
        maxAge: 31536000, // 1 year in seconds
        includeSubDomains: true,
        preload: true
    },
    ieNoOpen: true,
    noSniff: true,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    xssFilter: true
}));

// Additional security headers
app.use((req, res, next) => {
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    next();
});

// Enable gzip compression
app.use(compression());

// Parse JSON and URL-encoded bodies
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Set cache control for static files
app.use((req, res, next) => {
    if (req.url.match(/\.(jpg|jpeg|png|gif|ico|css|js|svg|webp|woff|woff2)$/)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000');
    }
    next();
});

// Serve static files from current directory
app.use(express.static(path.join(__dirname), {
    maxAge: '1d',
    etag: true,
    setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
        }
    }
}));

// Serve images
app.use('/Images', express.static(path.join(__dirname, 'Images'), {
    maxAge: '30d',
    etag: true
}));

// Serve styles
app.use('/styles', express.static(path.join(__dirname, 'styles'), {
    maxAge: '1d',
    etag: true
}));

// Route for home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route for all HTML pages
app.get(/\/(.+)\.html$/, (req, res) => {
    const fileName = req.params[0] + '.html';
    const filePath = path.join(__dirname, fileName);

    // Check if file exists
    res.sendFile(filePath, (err) => {
        if (err) {
            res.status(404).sendFile(path.join(__dirname, 'index.html'));
        }
    });
});

// Catch-all route to serve index.html for client-side routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoints are now handled by Vercel serverless functions in the /api directory
// These are kept for local development compatibility

// API endpoint for contact form
app.post('/api/contact', (req, res) => {
    // This route is now handled by /api/contact.js in Vercel
    // Keeping this for local development compatibility
    try {
        const { name, email, phone, course, message, timestamp } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and message are required fields.'
            });
        }

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address.'
            });
        }

        // Sanitize inputs
        const sanitizedData = {
            name: name.trim().substring(0, 100),
            email: email.trim().toLowerCase().substring(0, 254),
            phone: phone ? phone.trim().substring(0, 20) : 'Not provided',
            course: course ? course.trim().substring(0, 50) : 'Not specified',
            message: message.trim().substring(0, 1000),
            timestamp: timestamp || new Date().toISOString()
        };

        // Log the submission (in a real app, you would send an email or save to DB)
        console.log('Contact form submission:', sanitizedData);

        // Write to a log file for record keeping
        const logEntry = `${new Date().toISOString()} - Contact Form: ${JSON.stringify(sanitizedData)}\n`;

        // Create logs directory if it doesn't exist
        if (!fs.existsSync('./logs')) {
            fs.mkdirSync('./logs', { recursive: true });
        }

        fs.appendFileSync(path.join(__dirname, 'logs', 'contact_forms.log'), logEntry);

        res.json({
            success: true,
            message: 'Thank you for your message! We will get back to you soon.'
        });
    } catch (error) {
        console.error('Error processing contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Sorry, there was an error processing your request. Please try again.'
        });
    }
});

// API endpoint for application form
app.post('/api/apply', (req, res) => {
    // This route is now handled by /api/apply.js in Vercel
    // Keeping this for local development compatibility
    try {
        const { name, email, phone, course, message, timestamp } = req.body;

        // Validation
        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Name and email are required fields.'
            });
        }

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address.'
            });
        }

        // Sanitize inputs
        const sanitizedData = {
            name: name.trim().substring(0, 100),
            email: email.trim().toLowerCase().substring(0, 254),
            phone: phone ? phone.trim().substring(0, 20) : 'Not provided',
            course: course ? course.trim().substring(0, 50) : 'Not specified',
            message: message ? message.trim().substring(0, 1000) : 'Not provided',
            timestamp: timestamp || new Date().toISOString()
        };

        // Log the application
        console.log('Application form submission:', sanitizedData);

        // Write to a log file for record keeping
        const logEntry = `${new Date().toISOString()} - Application Form: ${JSON.stringify(sanitizedData)}\n`;

        // Create logs directory if it doesn't exist
        if (!fs.existsSync('./logs')) {
            fs.mkdirSync('./logs', { recursive: true });
        }

        fs.appendFileSync(path.join(__dirname, 'logs', 'applications.log'), logEntry);

        res.json({
            success: true,
            message: 'Your application has been submitted successfully! We will contact you soon.'
        });
    } catch (error) {
        console.error('Error processing application form:', error);
        res.status(500).json({
            success: false,
            message: 'Sorry, there was an error processing your request. Please try again.'
        });
    }
});

// API endpoint for newsletter signup
app.post('/api/newsletter', (req, res) => {
    // This route is now handled by /api/newsletter.js in Vercel
    // Keeping this for local development compatibility
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required.'
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address.'
            });
        }

        // Sanitize email
        const sanitizedEmail = email.trim().toLowerCase().substring(0, 254);

        // Log the subscription
        console.log('Newsletter signup:', { email: sanitizedEmail, timestamp: new Date().toISOString() });

        // Write to a log file for record keeping
        const logEntry = `${new Date().toISOString()} - Newsletter Signup: ${sanitizedEmail}\n`;

        // Create logs directory if it doesn't exist
        if (!fs.existsSync('./logs')) {
            fs.mkdirSync('./logs', { recursive: true });
        }

        fs.appendFileSync(path.join(__dirname, 'logs', 'newsletter_subscriptions.log'), logEntry);

        res.json({
            success: true,
            message: 'Thank you for subscribing to our newsletter!'
        });
    } catch (error) {
        console.error('Error processing newsletter signup:', error);
        res.status(500).json({
            success: false,
            message: 'Sorry, there was an error processing your request. Please try again.'
        });
    }
});

// API endpoint for getting stats
app.get('/api/stats', (req, res) => {
    // This route is now handled by /api/stats.js in Vercel
    // Keeping this for local development compatibility
    try {
        // Count log entries for basic stats
        let contactCount = 0;
        let applicationCount = 0;
        let newsletterCount = 0;

        // Check if log files exist and count entries
        if (fs.existsSync(path.join(__dirname, 'logs', 'contact_forms.log'))) {
            const contactLog = fs.readFileSync(path.join(__dirname, 'logs', 'contact_forms.log'), 'utf8');
            contactCount = contactLog.split('\n').filter(line => line.trim() !== '').length;
        }

        if (fs.existsSync(path.join(__dirname, 'logs', 'applications.log'))) {
            const applicationLog = fs.readFileSync(path.join(__dirname, 'logs', 'applications.log'), 'utf8');
            applicationCount = applicationLog.split('\n').filter(line => line.trim() !== '').length;
        }

        if (fs.existsSync(path.join(__dirname, 'logs', 'newsletter_subscriptions.log'))) {
            const newsletterLog = fs.readFileSync(path.join(__dirname, 'logs', 'newsletter_subscriptions.log'), 'utf8');
            newsletterCount = newsletterLog.split('\n').filter(line => line.trim() !== '').length;
        }

        res.json({
            success: true,
            stats: {
                contactsReceived: contactCount,
                applicationsReceived: applicationCount,
                newsletterSubscribers: newsletterCount,
                serverUptime: process.uptime(),
                timestamp: new Date().toISOString()
            }
        });
    } catch (error) {
        console.error('Error retrieving stats:', error);
        res.status(500).json({
            success: false,
            message: 'Error retrieving stats'
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    // This route is now handled by /api/health.js in Vercel
    // Keeping this for local development compatibility
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        nodeVersion: process.version,
        platform: process.platform,
        arch: process.arch
    });
});

// Robots.txt
app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send('User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: https://www.maxgreenskills.org/sitemap.xml');
});

// Sitemap
app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
   <url>
      <loc>https://www.maxgreenskills.org/</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>1.0</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/about.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.8</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/skills.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.8</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/projects.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.8</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/Events.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.7</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/OurTeam.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.6</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/OurPartners.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.6</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/gallery.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.7</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/contact.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.9</priority>
   </url>
   <url>
      <loc>https://www.maxgreenskills.org/ApplyNow.html</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.9</priority>
   </url>
</urlset>`);
});

// Create logs directory if it doesn't exist
if (!fs.existsSync('./logs')) {
    fs.mkdirSync('./logs', { recursive: true });
}

// 404 handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        error: 'Something went wrong!',
        message: process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message
    });
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

// Start server only if not in Vercel environment
if (process.env.VERCEL_ENV !== 'preview' && process.env.VERCEL_ENV !== 'production') {
    const server = app.listen(PORT, HOST, () => {
        console.log(`🚀 Server is running on http://${HOST}:${PORT}`);
        console.log(`📁 Serving files from: ${__dirname}`);
        console.log(`🌐 Max Green Skills Development Organisation`);
        console.log(`🔒 Environment: ${process.env.NODE_ENV || 'development'}`);
        console.log(`📊 Rate limiting: 100 requests per 15 minutes`);
        console.log(`🛡️  Security: Helmet enabled with CSP`);
        console.log(`📋 Logging: Enabled with Morgan`);
        console.log(`🔗 CORS: Enabled for ${process.env.ALLOWED_ORIGINS || '*'}`);
    });
}

// Export app for Vercel
module.exports = app;
