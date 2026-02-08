/**
 * JCB Rental Website - Main Server
 * Lead-generation website for Heavy Machinery & Earthmover Rental Services
 */

require('dotenv').config();
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Business configuration from environment
const config = {
    businessName: process.env.BUSINESS_NAME || 'JCBMUTHU Earthmovers',
    cityName: process.env.CITY_NAME || 'Chennai',
    phoneNumber: process.env.PHONE_NUMBER || '+91-9876543210',
    whatsappNumber: process.env.WHATSAPP_NUMBER || '919876543210'
};

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// In-memory leads storage (used when PostgreSQL is not configured)
let leadsStore = [];

// PostgreSQL connection (optional)
let pool = null;
const { Pool } = require('pg');

if (process.env.DATABASE_URL) {
    pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });
    console.log('📦 PostgreSQL connected');
} else {
    console.log('⚠️  Running in demo mode (no database). Leads stored in memory.');
}

// Services data
const services = [
    {
        id: 'site-cleaning',
        name: 'Site Cleaning',
        description: 'Complete land clearing and debris removal for construction sites',
        icon: '🏗️',
        image: '/images/site-cleaning.jpg'
    },
    {
        id: 'foundation-digging',
        name: 'Foundation Digging',
        description: 'Precise excavation for building foundations of any size',
        icon: '🏠',
        image: '/images/foundation.jpg'
    },
    {
        id: 'demolition',
        name: 'Demolition',
        description: 'Safe and efficient demolition of structures and buildings',
        icon: '💥',
        image: '/images/demolition.jpg'
    },
    {
        id: 'trenching',
        name: 'Trenching',
        description: 'Cable laying, pipeline installation, and drainage trenches',
        icon: '🔧',
        image: '/images/trenching.jpg'
    },
    {
        id: 'road-leveling',
        name: 'Road Leveling',
        description: 'Land grading and road surface preparation',
        icon: '🛣️',
        image: '/images/road-leveling.jpg'
    }
];

// Machinery types
const machineryTypes = [
    'JCB 3DX Backhoe Loader',
    'JCB 4DX Backhoe Loader',
    'Excavator (Mini)',
    'Excavator (Large)',
    'Tipper Truck',
    'Road Roller',
    'Bulldozer',
    'Other'
];

// =====================
// ROUTES
// =====================

// Home page
app.get('/', (req, res) => {
    res.render('index', {
        title: `Affordable JCB & Earthmover Rental Services in ${config.cityName}`,
        description: `Professional JCB rental, excavator hire, and earthmoving services in ${config.cityName}. 24/7 availability, experienced operators, best rates. Call now!`,
        keywords: 'JCB rental, earthmovers near me, construction equipment hire, excavator rental, backhoe loader, site cleaning, foundation digging',
        config,
        services,
        machineryTypes
    });
});

// Services page
app.get('/services', (req, res) => {
    res.render('services', {
        title: `Our Services - JCB & Heavy Machinery Rental | ${config.cityName}`,
        description: `Explore our range of heavy machinery rental services including site cleaning, foundation digging, demolition, and more in ${config.cityName}.`,
        keywords: 'JCB services, earthmoving services, heavy machinery rental services',
        config,
        services,
        machineryTypes
    });
});

// Individual service page (SEO-friendly URLs)
app.get('/services/:serviceId', (req, res) => {
    const service = services.find(s => s.id === req.params.serviceId);
    if (!service) {
        return res.status(404).render('404', { config, title: 'Page Not Found' });
    }
    res.render('service-detail', {
        title: `${service.name} Services in ${config.cityName} | ${config.businessName}`,
        description: `${service.description}. Professional ${service.name.toLowerCase()} services in ${config.cityName}. Get a free quote today!`,
        keywords: `${service.name.toLowerCase()}, ${service.name.toLowerCase()} services ${config.cityName}`,
        config,
        service,
        machineryTypes
    });
});

// API: Submit lead
app.post('/api/submit-lead', async (req, res) => {
    try {
        const { name, phone, workLocation, machineryType, serviceType, message } = req.body;

        // Validate required fields
        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Name and phone number are required'
            });
        }

        const lead = {
            name,
            phone,
            work_location: workLocation || '',
            machinery_type: machineryType || '',
            service_type: serviceType || '',
            message: message || '',
            source: 'website',
            status: 'new',
            created_at: new Date().toISOString()
        };

        // Save to database or memory
        if (pool) {
            const result = await pool.query(
                `INSERT INTO leads (name, phone, work_location, machinery_type, service_type, message, source, status)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
                 RETURNING id`,
                [lead.name, lead.phone, lead.work_location, lead.machinery_type, lead.service_type, lead.message, lead.source, lead.status]
            );
            lead.id = result.rows[0].id;
            console.log(`✅ New lead saved to DB: #${lead.id} - ${lead.name} (${lead.phone})`);
        } else {
            lead.id = leadsStore.length + 1;
            leadsStore.push(lead);
            console.log(`✅ New lead saved to memory: #${lead.id} - ${lead.name} (${lead.phone})`);
        }

        // TODO: Send email/SMS notification to owner
        // sendNotification(lead);

        res.json({
            success: true,
            message: 'Thank you! We will contact you shortly.',
            leadId: lead.id
        });

    } catch (error) {
        console.error('Error saving lead:', error);
        res.status(500).json({
            success: false,
            message: 'Something went wrong. Please call us directly.'
        });
    }
});

// API: Get leads (admin endpoint - add authentication in production)
app.get('/api/leads', async (req, res) => {
    try {
        if (pool) {
            const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC LIMIT 100');
            res.json({ success: true, leads: result.rows });
        } else {
            res.json({ success: true, leads: leadsStore });
        }
    } catch (error) {
        console.error('Error fetching leads:', error);
        res.status(500).json({ success: false, message: 'Error fetching leads' });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: 'Page Not Found',
        config
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   🚜 JCB RENTAL WEBSITE RUNNING                               ║
║                                                               ║
║   Local:   http://localhost:${PORT}                            ║
║   Mode:    ${pool ? 'PostgreSQL Connected' : 'Demo (In-Memory)'}                        ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
    `);
});
