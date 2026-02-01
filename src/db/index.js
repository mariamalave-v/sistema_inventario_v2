import sqlite3 from 'sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '../../database.db');

// Enable verbose mode
const sqlite = sqlite3.verbose();
const db = new sqlite.Database(dbPath);

export function initializeDB() {
    console.log('Initializing Database...');
    const schemaPath = path.join(__dirname, 'schema.sql');

    try {
        const schema = fs.readFileSync(schemaPath, 'utf-8');

        // sqlite3 exec runs all queries in the string
        db.exec(schema, (err) => {
            if (err) {
                console.error('Schema initialization failed:', err);
                return;
            }
            console.log('Database Initialized.');
            seedAdmin();
        });
    } catch (e) {
        console.error('Error reading schema file:', e);
    }
}

function seedAdmin() {
    db.get("SELECT count(*) as count FROM users", (err, row) => {
        if (err) {
            console.error('Error querying users:', err);
            return;
        }

        if (row.count === 0) {
            console.log('Seeding admin user...');
            const password = 'admin123';
            const saltRounds = 10;

            bcrypt.hash(password, saltRounds, (err, hash) => {
                if (err) {
                    console.error('Error hashing password:', err);
                    return;
                }

                const stmt = db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)");
                stmt.run("Administrador", "admin@sistema.com", hash, "admin", (err) => {
                    if (err) {
                        console.error('Error inserting admin:', err);
                    } else {
                        console.log('Admin user seeded: admin@sistema.com / admin123');
                    }
                    stmt.finalize();
                });
            });
        }
    });
}

// Convert common methods to promises for easier async/await usage in controllers
// This is a minimal wrapper.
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

export default { query, get, run };
