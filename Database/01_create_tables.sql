-- Script de creación de tablas para Registro de Reuniones de Gerencia
-- Base de datos: PostgreSQL (Neon)

-- Tabla de Categorías/Ejes ISO 9001
CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Reuniones
CREATE TABLE IF NOT EXISTS reuniones (
    id SERIAL PRIMARY KEY,
    fecha DATE NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Temas (items de agenda)
CREATE TABLE IF NOT EXISTS temas (
    id SERIAL PRIMARY KEY,
    reunion_id INTEGER NOT NULL REFERENCES reuniones(id) ON DELETE CASCADE,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    categoria_id INTEGER REFERENCES categorias(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Accionables
CREATE TABLE IF NOT EXISTS accionables (
    id SERIAL PRIMARY KEY,
    tema_id INTEGER NOT NULL REFERENCES temas(id) ON DELETE CASCADE,
    descripcion TEXT NOT NULL,
    responsable VARCHAR(255),
    fecha_limite DATE,
    estado VARCHAR(50) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'en_progreso', 'completado', 'cancelado')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_temas_reunion_id ON temas(reunion_id);
CREATE INDEX IF NOT EXISTS idx_temas_categoria_id ON temas(categoria_id);
CREATE INDEX IF NOT EXISTS idx_accionables_tema_id ON accionables(tema_id);
CREATE INDEX IF NOT EXISTS idx_accionables_estado ON accionables(estado);
CREATE INDEX IF NOT EXISTS idx_reuniones_fecha ON reuniones(fecha);

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_categorias_updated_at BEFORE UPDATE ON categorias
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reuniones_updated_at BEFORE UPDATE ON reuniones
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_temas_updated_at BEFORE UPDATE ON temas
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_accionables_updated_at BEFORE UPDATE ON accionables
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


