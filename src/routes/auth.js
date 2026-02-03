import express from 'express';
import bcrypt from 'bcrypt';
import db from '../db/index.js';

const router = express.Router();

router.post('/login', async (req, res) => {
    const { identifier, password } = req.body;

    console.log(`Login attempt for: ${identifier}`);

    try {
        // Find user by email or username (new requirement)
        const user = await db.get(
            'SELECT * FROM usuarios WHERE email = ? OR username = ?',
            [identifier, identifier]
        );

        if (!user) {
            console.log('User not found');
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        if (!user.activo) {
            return res.status(401).json({ error: 'Usuario inactivo' });
        }

        const match = await bcrypt.compare(password, user.password_hash);

        if (!match) {
            console.log('Password mismatch');
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // Update last access
        await db.run('UPDATE usuarios SET ultimo_acceso = datetime("now") WHERE id = ?', [user.id]);

        console.log('Login successful');
        res.json({
            success: true,
            user: { id: user.id, name: user.nombres, email: user.email, username: user.username }
        });

    } catch (error) {
        console.error('Login Exception:', error);
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

export default router;
