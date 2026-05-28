-- Initialize schemas and tables

CREATE TABLE IF NOT EXISTS environments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE IF NOT EXISTS applications (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    business_unit VARCHAR(100),
    description TEXT
);

CREATE TABLE IF NOT EXISTS owners (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    department VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS servers (
    id SERIAL PRIMARY KEY,
    hostname VARCHAR(255) UNIQUE NOT NULL,
    ip_address VARCHAR(45),
    os VARCHAR(100),
    location VARCHAR(100),
    support_group VARCHAR(100),
    source VARCHAR(50) DEFAULT 'manual',
    environment_id INTEGER REFERENCES environments(id),
    application_id INTEGER REFERENCES applications(id),
    owner_id INTEGER REFERENCES owners(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    user_email VARCHAR(100),
    action VARCHAR(255) NOT NULL,
    query TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sync_status (
    id SERIAL PRIMARY KEY,
    source VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    records_processed INTEGER DEFAULT 0,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

-- Insert some default reference data
INSERT INTO environments (name, description) VALUES
('PROD', 'Production Environment'),
('UAT', 'User Acceptance Testing'),
('QA', 'Quality Assurance'),
('DEV', 'Development'),
('DR', 'Disaster Recovery')
ON CONFLICT DO NOTHING;

INSERT INTO applications (name, business_unit) VALUES
('Payments Gateway', 'Finance'),
('Booking Engine', 'Operations'),
('CRM System', 'Sales')
ON CONFLICT DO NOTHING;

INSERT INTO owners (name, email, department) VALUES
('Alice Smith', 'alice@travelport.com', 'IT Infra'),
('Bob Jones', 'bob@travelport.com', 'Finance IT'),
('Charlie Brown', 'charlie@travelport.com', 'Ops IT')
ON CONFLICT DO NOTHING;

-- Sample Mock Server Data
INSERT INTO servers (hostname, ip_address, os, location, support_group, source, environment_id, application_id, owner_id) VALUES
('APP-PROD-001', '10.0.1.10', 'Linux RHEL 8', 'Ashburn', 'Linux-L2', 'ServiceNow', 1, 1, 1),
('DB-PROD-001', '10.0.1.20', 'Windows Server 2022', 'Ashburn', 'DBA-L3', 'ServiceNow', 1, 1, 2),
('APP-DEV-001', '10.0.2.10', 'Linux RHEL 8', 'Pune', 'Linux-L1', 'Excel', 4, 2, 3),
('APP-DR-001', '10.0.3.10', 'Linux RHEL 8', 'Pune', 'Linux-L2', 'ServiceNow', 5, 2, 1)
ON CONFLICT DO NOTHING;
