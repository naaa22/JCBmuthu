-- JCB Rental Website - PostgreSQL Schema
-- Run this script to create the leads table

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    work_location VARCHAR(200),
    machinery_type VARCHAR(100),
    service_type VARCHAR(100),
    message TEXT,
    source VARCHAR(50) DEFAULT 'website',
    status VARCHAR(20) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);

-- Sample insert for testing
-- INSERT INTO leads (name, phone, work_location, machinery_type, service_type)
-- VALUES ('Test User', '9876543210', 'Chennai', 'JCB 3DX', 'Site Cleaning');

-- View all leads
-- SELECT * FROM leads ORDER BY created_at DESC;

-- Status values: 'new', 'contacted', 'quoted', 'booked', 'completed', 'cancelled'
