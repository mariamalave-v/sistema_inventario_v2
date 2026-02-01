import express from 'express';
import db from '../db/index.js';

const router = express.Router();

router.get('/summary', async (req, res) => {
    try {
        // Low Stock Alerts
        const lowStock = await db.query(
            'SELECT * FROM products WHERE stock <= min_stock LIMIT 5'
        );

        // Recent Movements
        const movements = await db.query(
            `SELECT m.id, p.name as producto, p.code as producto_codigo, m.type as tipo, m.quantity as cantidad, m.date as fecha 
             FROM movements m 
             JOIN products p ON m.product_id = p.id 
             ORDER BY m.date DESC LIMIT 5`
        );

        // Sales Summary (Mock/Real)
        const sales = await db.query(
            'SELECT * FROM sales ORDER BY date DESC LIMIT 5'
        );

        res.json({
            lowStock,
            recentMovements: movements,
            salesSummary: sales
        });

    } catch (error) {
        console.error('Dashboard Stats Error:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

export default router;
