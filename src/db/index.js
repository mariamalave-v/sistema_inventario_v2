import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '../../database.db');
const sqlite = sqlite3.verbose();
const db = new sqlite.Database(dbPath);

export function initializeDB() {
    console.log('Initializing Database with NEW Schema...');
    const schemaPath = path.join(__dirname, 'schema.sql');

    try {
        const schema = fs.readFileSync(schemaPath, 'utf-8');
        db.exec(schema, (err) => {
            if (err) {
                console.error('Schema initialization failed:', err);
                return;
            }
            console.log('Database Schema Applied.');
            seedData();
        });
    } catch (e) {
        console.error('Error reading schema file:', e);
    }
}

async function seedData() {
    db.get("SELECT count(*) as count FROM usuarios", async (err, row) => {
        if (err || (row && row.count > 0)) return;

        console.log('Seeding administrative data...');

        try {
            // Roles
            db.run("INSERT OR IGNORE INTO roles (id, nombre, descripcion) VALUES (1, 'Administrador', 'Acceso completo')");
            db.run("INSERT OR IGNORE INTO roles (id, nombre, descripcion) VALUES (2, 'Operador', 'Registro y reportes')");

            // Admin User (Admin123!)
            const hash = await bcrypt.hash('Admin123!', 10);
            db.run(
                "INSERT INTO usuarios (nombres, apellidos, username, email, password_hash) VALUES (?, ?, ?, ?, ?)",
                ["María", "Alejandra", "admin", "admin@sistema.com", hash],
                function (err) {
                    if (err) console.error("Seed admin error:", err);
                    else {
                        const userId = this.lastID;
                        console.log('Admin user seeded: admin / Admin123!');
                        // Link to role
                        db.run("INSERT INTO usuario_roles (id_usuario, id_rol) VALUES (?, 1)", [userId]);
                    }
                }
            );
        } catch (e) {
            console.error('Seed process error:', e);
        }
    });
}

export const query = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

export const get = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
};

export const run = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) reject(err);
            else resolve({ id: this.lastID, changes: this.changes });
        });
    });
};

export default { query, get, run, initializeDB };
