import sqlite3 from 'sqlite3';
import bcrypt from 'bcrypt';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath);

const password = 'admin123';
const saltRounds = 10;

console.log(`Resetting password for admin@sistema.com to: ${password}`);

bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
        console.error("Hashing error:", err);
        return;
    }

    db.run("UPDATE users SET password_hash = ? WHERE email = ?", [hash, 'admin@sistema.com'], function (err) {
        if (err) {
            console.error("Update error:", err);
        } else {
            console.log(`Password updated. Changes: ${this.changes}`);
        }
        db.close();
    });
});
