-- Mecánica Connect - SQL Schema

-- 1. Activos (Machinery)
CREATE TABLE activos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  serial TEXT UNIQUE NOT NULL,
  model TEXT,
  status TEXT CHECK (status IN ('CRÍTICO', 'PENDIENTE', 'OK')),
  hours INTEGER DEFAULT 0,
  zone TEXT,
  last_service_date DATE,
  last_revision_days INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Técnicos
CREATE TABLE tecnicos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Logs de Mantenimiento
CREATE TABLE logs_mantenimiento (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  activo_id UUID REFERENCES activos(id),
  tecnico_id UUID REFERENCES tecnicos(id),
  type TEXT,
  date DATE DEFAULT CURRENT_DATE,
  description TEXT,
  diagnosis_ia JSONB, -- Store the AI result { warning, diagnosis, steps, reference }
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Sample Data
INSERT INTO activos (name, serial, model, status, hours, zone, last_revision_days)
VALUES 
('EXCAVADORA CAT 320 GC', 'CAT-320-2019-001', 'Serie GC-2025', 'CRÍTICO', 8450, 'Zona Norte', 47),
('CARGADOR KOMATSU WA380', 'KOM-380-2021-042', 'Dash 6', 'PENDIENTE', 3120, 'Taller Principal', 12),
('MOTONIVELADORA JD 672G', 'JD-672-2022-015', 'Standard', 'OK', 1200, 'Zona Sur', 5);

INSERT INTO tecnicos (name, role)
VALUES ('Carlos Mendoza', 'Técnico Senior de Campo');
