import express from 'express';
import bcrypt from 'bcrypt';
import db from '../db/index.js';

const router = express.Router();

router.post('/login', async (req, res) => {
    const { identifier, password } = req.body;

    console.log(`Login attempt for: ${identifier}`);

    try {
        // Find user by email
        const user = await db.get('SELECT * FROM users WHERE email = ?', [identifier]);

        if (!user) {
            console.log('User not found in DB');
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // Verify password
        const match = await bcrypt.compare(password, user.password_hash);

        if (!match) {
            console.log('Password mismatch');
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        console.log('Login successful');
        // Return user info
        res.json({ success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } });

    } catch (error) {
        console.error('Login Exception:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

export default router;
