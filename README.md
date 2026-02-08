# JCB Rental Website

A lead-generation website for Heavy Machinery & Earthmover Rental Services built with Node.js, Express, and EJS.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment (optional):**
   Edit `.env` file to update your business details:
   ```
   BUSINESS_NAME=Your Business Name
   CITY_NAME=Your City
   PHONE_NUMBER=+91-XXXXXXXXXX
   WHATSAPP_NUMBER=91XXXXXXXXXX
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Features

- 🎨 **Modern Design** - Dark theme with glassmorphism effects
- 📱 **Mobile-First** - Fully responsive for all devices
- 💬 **WhatsApp Integration** - Sticky WhatsApp button for instant contact
- 📝 **Lead Capture** - Forms with PostgreSQL storage (or in-memory demo mode)
- 🔍 **SEO Optimized** - Meta tags, Schema.org markup, semantic HTML
- ⚡ **Fast Loading** - Optimized assets via Tailwind CDN

## Project Structure

```
├── server.js           # Express server
├── package.json        # Dependencies
├── .env                # Environment configuration
├── db/
│   └── schema.sql      # PostgreSQL schema
├── views/
│   ├── layouts/
│   │   └── main.ejs    # Base layout with SEO
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── footer.ejs
│   │   └── whatsapp.ejs
│   ├── index.ejs       # Landing page
│   ├── services.ejs    # Services page
│   └── 404.ejs         # Error page
└── public/
    ├── css/
    │   └── styles.css
    └── js/
        └── main.js
```

## PostgreSQL Setup (Optional)

1. Create a database called `jcb_leads`
2. Run the schema:
   ```bash
   psql -d jcb_leads -f db/schema.sql
   ```
3. Update `.env` with your database URL:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/jcb_leads
   ```

Without PostgreSQL, the app runs in demo mode with in-memory lead storage.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Landing page |
| GET | `/services` | Services page |
| GET | `/services/:id` | Individual service |
| POST | `/api/submit-lead` | Submit lead form |
| GET | `/api/leads` | Get all leads (admin) |

## Customization

### Update Business Info
Edit `.env` file with your actual:
- Business name
- City name
- Phone number
- WhatsApp number

### Add Project Images
Add your actual project photos to `public/images/` and update the gallery section in `views/index.ejs`.

## License

ISC
