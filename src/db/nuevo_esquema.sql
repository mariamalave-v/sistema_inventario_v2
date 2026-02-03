-- Database Schema for Inventory System (PostgreSQL)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Categories
CREATE TABLE categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE
);

-- Brands
CREATE TABLE marcas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE
);

-- Providers
CREATE TABLE proveedores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    contacto VARCHAR(100),
    telefono VARCHAR(20),
    correo VARCHAR(100),
    direccion TEXT
);

-- Warehouses
CREATE TABLE almacenes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ubicacion VARCHAR(255),
    capacidad_maxima INTEGER,
    responsable VARCHAR(150)
);

-- Products
CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    codigo_producto VARCHAR(50) UNIQUE NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    id_categoria INTEGER REFERENCES categorias(id),
    id_marca INTEGER REFERENCES marcas(id),
    unidad_medida VARCHAR(20) DEFAULT 'unidades',
    stock_minimo INTEGER DEFAULT 0,
    stock_actual INTEGER DEFAULT 0,
    precio_costo DECIMAL(12, 2) DEFAULT 0.00,
    precio_venta DECIMAL(12, 2) DEFAULT 0.00,
    id_proveedor INTEGER REFERENCES proveedores(id),
    es_combo BOOLEAN DEFAULT FALSE
);

-- Bundle Composition (Combos)
CREATE TABLE composicion_combo (
    id SERIAL PRIMARY KEY,
    id_producto_padre INTEGER REFERENCES productos(id) ON DELETE CASCADE,
    id_producto_hijo INTEGER REFERENCES productos(id),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0)
);

-- Movements
CREATE TABLE movimientos (
    id SERIAL PRIMARY KEY,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_producto INTEGER REFERENCES productos(id),
    tipo_movimiento VARCHAR(20) CHECK (tipo_movimiento IN ('Entrada', 'Salida')),
    cantidad INTEGER NOT NULL,
    id_almacen_origen INTEGER REFERENCES almacenes(id),
    id_almacen_destino INTEGER REFERENCES almacenes(id),
    documento_asociado VARCHAR(100),
    responsable VARCHAR(150)
);

-- Users
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombres VARCHAR(150) NOT NULL,
    apellidos VARCHAR(150),
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    telefono VARCHAR(30),
    activo BOOLEAN DEFAULT TRUE,
    ultimo_acceso TIMESTAMPTZ,
    creado_en TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Roles
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT
);

-- Permissions
CREATE TABLE permisos (
    id SERIAL PRIMARY KEY,
    clave VARCHAR(150) NOT NULL UNIQUE,
    descripcion TEXT
);

-- User <-> Role mapping
CREATE TABLE usuario_roles (
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    id_rol INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    asignado_en TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_usuario, id_rol)
);

-- Role <-> Permission mapping
CREATE TABLE rol_permisos (
    id_rol INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    id_permiso INTEGER NOT NULL REFERENCES permisos(id) ON DELETE CASCADE,
    concedido_en TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    concedido_por INTEGER REFERENCES usuarios(id),
    PRIMARY KEY (id_rol, id_permiso)
);

-- User Sessions Audit
CREATE TABLE sesiones_usuarios (
    id SERIAL PRIMARY KEY,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    ip_inicial INET,
    user_agent TEXT,
    creada_en TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    expira_en TIMESTAMPTZ NOT NULL
);

-- Password reset requests
CREATE TABLE recuperaciones_password (
    id SERIAL PRIMARY KEY,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    solicitado_en TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    usado BOOLEAN DEFAULT FALSE,
    usado_en TIMESTAMPTZ
);

-- Link inventory movements to system users when available
ALTER TABLE movimientos
    ADD COLUMN id_usuario_responsable INTEGER REFERENCES usuarios(id),
    ADD CONSTRAINT movimientos_responsable_coherencia CHECK (
        responsable IS NOT NULL OR id_usuario_responsable IS NOT NULL
    );

-- Seed Data -------------------------------------------------------------

INSERT INTO roles (nombre, descripcion) VALUES
    ('Administrador', 'Acceso completo al sistema de inventario'),
    ('Operador', 'Puede registrar movimientos y consultar reportes')
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO permisos (clave, descripcion) VALUES
    ('dashboard.view', 'Acceso al tablero principal'),
    ('inventory.manage', 'Gestionar registros de inventario'),
    ('reports.view', 'Consultar informes financieros')
ON CONFLICT (clave) DO NOTHING;

INSERT INTO usuarios (nombres, apellidos, username, email, password_hash, telefono, activo)
VALUES
    ('María', 'Alejandra', 'admin', 'admin@sistema.com', crypt('Admin123!', gen_salt('bf', 10)), '0412-0000000', TRUE),
    ('Carlos', 'Pérez', 'operador', 'operador@sistema.com', crypt('Operador123!', gen_salt('bf', 10)), '0424-1112233', TRUE)
ON CONFLICT (username) DO NOTHING;

INSERT INTO usuario_roles (id_usuario, id_rol)
SELECT u.id, r.id
FROM usuarios u
JOIN roles r ON (
    (u.username = 'admin' AND r.nombre = 'Administrador') OR
    (u.username = 'operador' AND r.nombre = 'Operador')
)
ON CONFLICT (id_usuario, id_rol) DO NOTHING;

INSERT INTO rol_permisos (id_rol, id_permiso, concedido_por)
SELECT r.id, p.id, u.id
FROM roles r
JOIN permisos p ON (
        (r.nombre = 'Administrador')
    OR  (r.nombre = 'Operador' AND p.clave IN ('dashboard.view', 'inventory.manage'))
)
JOIN usuarios u ON u.username = 'admin'
ON CONFLICT (id_rol, id_permiso) DO NOTHING;
