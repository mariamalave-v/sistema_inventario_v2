import express from 'express';
import db from '../db/index.js';

const router = express.Router();

// GET All
router.get('/', async (req, res) => {
    try {
        const rows = await db.query('SELECT * FROM categorias ORDER BY nombre ASC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

// CREATE
router.post('/', async (req, res) => {
    const { nombre } = req.body;
    if (!nombre) return res.status(400).json({ error: 'Requerido' });
    try {
        const result = await db.run('INSERT INTO categorias (nombre) VALUES (?)', [nombre]);
        res.json({ success: true, id: result.id, nombre });
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

// UPDATE
router.put('/:id', async (req, res) => {
    const { nombre } = req.body;
    const { id } = req.params;
    try {
        await db.run('UPDATE categorias SET nombre = ? WHERE id = ?', [nombre, id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    try {
        await db.run('DELETE FROM categorias WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

export default router;
