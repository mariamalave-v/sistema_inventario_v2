import express from 'express';
import db from '../db/index.js';

const router = express.Router();

// Aux endpoint for Units (Presentaciones)
// Since we don't have a table yet, we can either create one or mock it.
// I'll create a simple table-like behavior using a specific table or just managing the distinct values from products?
// Better: Let's create a real table 'unidades' in database.

router.get('/', async (req, res) => {
    try {
        const rows = await db.query('SELECT * FROM unidades ORDER BY nombre ASC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

router.post('/', async (req, res) => {
    const { nombre, abreviatura } = req.body;
    try {
        const result = await db.run('INSERT INTO unidades (nombre, abreviatura) VALUES (?, ?)', [nombre, abreviatura]);
        res.json({ success: true, id: result.id });
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

router.put('/:id', async (req, res) => {
    const { nombre, abreviatura } = req.body;
    try {
        await db.run('UPDATE unidades SET nombre = ?, abreviatura = ? WHERE id = ?', [nombre, abreviatura, req.params.id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.run('DELETE FROM unidades WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

export default router;
