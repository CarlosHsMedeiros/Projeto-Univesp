-- Create neighborhoods table
CREATE TABLE IF NOT EXISTS neighborhoods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create residences table
CREATE TABLE IF NOT EXISTS residences (
  id SERIAL PRIMARY KEY,
  address VARCHAR(500) NOT NULL,
  neighborhood_id INTEGER REFERENCES neighborhoods(id) ON DELETE CASCADE,
  type VARCHAR(100),
  area_sqm DECIMAL(10, 2),
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  cpf VARCHAR(14) UNIQUE NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  position VARCHAR(100),
  hire_date DATE,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create tenants table
CREATE TABLE IF NOT EXISTS tenants (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  cpf VARCHAR(14) UNIQUE NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  residence_id INTEGER REFERENCES residences(id) ON DELETE SET NULL,
  move_in_date DATE,
  move_out_date DATE,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create consumption records table
CREATE TABLE IF NOT EXISTS consumption_records (
  id SERIAL PRIMARY KEY,
  residence_id INTEGER REFERENCES residences(id) ON DELETE CASCADE,
  record_date DATE NOT NULL,
  water_consumption DECIMAL(10, 2),
  water_cost DECIMAL(10, 2),
  energy_consumption DECIMAL(10, 2),
  energy_cost DECIMAL(10, 2),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_residences_neighborhood ON residences(neighborhood_id);
CREATE INDEX IF NOT EXISTS idx_tenants_residence ON tenants(residence_id);
CREATE INDEX IF NOT EXISTS idx_consumption_residence ON consumption_records(residence_id);
CREATE INDEX IF NOT EXISTS idx_consumption_date ON consumption_records(record_date);
