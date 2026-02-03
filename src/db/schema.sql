-- Database Schema for Inventory System (Translated to SQLite)

-- Categories
CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE
);

-- Brands
CREATE TABLE IF NOT EXISTS marcas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE
);

-- Units / Presentations
CREATE TABLE IF NOT EXISTS unidades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    abreviatura TEXT
);

-- Providers
CREATE TABLE IF NOT EXISTS proveedores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    contacto TEXT,
    telefono TEXT,
    correo TEXT,
    direccion TEXT
);

-- Warehouses
CREATE TABLE IF NOT EXISTS almacenes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    ubicacion TEXT,
    capacidad_maxima INTEGER,
    responsable TEXT
);

-- Products
CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo_producto TEXT UNIQUE NOT NULL,
    nombre TEXT NOT NULL,
    id_categoria INTEGER REFERENCES categorias(id),
    id_marca INTEGER REFERENCES marcas(id),
    unidad_medida TEXT DEFAULT 'unidades',
    stock_minimo INTEGER DEFAULT 0,
    stock_actual INTEGER DEFAULT 0,
    precio_costo DECIMAL(12, 2) DEFAULT 0.00,
    precio_venta DECIMAL(12, 2) DEFAULT 0.00,
    id_proveedor INTEGER REFERENCES proveedores(id),
    es_combo INTEGER DEFAULT 0, -- 0: False, 1: True
    tamano TEXT
);

-- Bundle Composition (Combos)
CREATE TABLE IF NOT EXISTS composicion_combo (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_producto_padre INTEGER REFERENCES productos(id) ON DELETE CASCADE,
    id_producto_hijo INTEGER REFERENCES productos(id),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0)
);

-- Movements
CREATE TABLE IF NOT EXISTS movimientos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    id_producto INTEGER REFERENCES productos(id),
    tipo_movimiento TEXT CHECK (tipo_movimiento IN ('Entrada', 'Salida')),
    cantidad INTEGER NOT NULL,
    id_almacen_origen INTEGER REFERENCES almacenes(id),
    id_almacen_destino INTEGER REFERENCES almacenes(id),
    documento_asociado TEXT,
    responsable TEXT,
    id_usuario_responsable INTEGER REFERENCES usuarios(id),
    fecha_vencimiento DATE,
    costo_unitario DECIMAL(12, 2),
    precio_venta DECIMAL(12, 2),
    tamano TEXT
);

-- Users
CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombres TEXT NOT NULL,
    apellidos TEXT,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    telefono TEXT,
    activo INTEGER DEFAULT 1, -- 1: True, 0: False
    ultimo_acceso DATETIME,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Roles
CREATE TABLE IF NOT EXISTS roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    descripcion TEXT
);

-- Permissions
CREATE TABLE IF NOT EXISTS permisos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    clave TEXT NOT NULL UNIQUE,
    descripcion TEXT
);

-- User <-> Role mapping
CREATE TABLE IF NOT EXISTS usuario_roles (
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    id_rol INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    asignado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id_usuario, id_rol)
);

-- Role <-> Permission mapping
CREATE TABLE IF NOT EXISTS rol_permisos (
    id_rol INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    id_permiso INTEGER NOT NULL REFERENCES permisos(id) ON DELETE CASCADE,
    concedido_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    concedido_por INTEGER REFERENCES usuarios(id),
    PRIMARY KEY (id_rol, id_permiso)
);

-- User Sessions Audit
CREATE TABLE IF NOT EXISTS sesiones_usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    token TEXT NOT NULL UNIQUE,
    ip_inicial TEXT,
    user_agent TEXT,
    creada_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    expira_en DATETIME NOT NULL
);

-- Password reset requests
CREATE TABLE IF NOT EXISTS recuperaciones_password (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    token TEXT NOT NULL UNIQUE,
    solicitado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    usado INTEGER DEFAULT 0,
    usado_en DATETIME
);
