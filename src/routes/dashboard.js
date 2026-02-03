import express from 'express';
import db from '../db/index.js';

const router = express.Router();

router.get('/summary', async (req, res) => {
    try {
        // Low Stock Alerts
        const lowStock = await db.query(
            `SELECT p.*, m.nombre as marca_nombre 
             FROM productos p 
             LEFT JOIN marcas m ON p.id_marca = m.id 
             WHERE p.stock_actual <= p.stock_minimo 
             LIMIT 5`
        );

        // Recent Movements
        const movements = await db.query(
            `SELECT m.id, p.nombre as producto, p.codigo_producto, m.tipo_movimiento as tipo, m.cantidad, m.fecha 
             FROM movimientos m 
             JOIN productos p ON m.id_producto = p.id 
             ORDER BY m.fecha DESC LIMIT 5`
        );

        res.json({
            lowStock: lowStock.map(p => ({
                id: p.id,
                name: p.nombre,
                brand: p.marca_nombre || 'Sin marca',
                code: p.codigo_producto,
                stock: p.stock_actual,
                min_stock: p.stock_minimo,
                presentation: p.unidad_medida
            })),
            recentMovements: movements.map(m => ({
                id: m.id,
                producto: m.producto,
                producto_codigo: m.codigo_producto,
                tipo: m.tipo,
                cantidad: m.cantidad,
                fecha: m.fecha
            })),
            salesSummary: [] // Sales logic would need update to match new schema if implemented
        });

    } catch (error) {
        console.error('Dashboard Stats Error:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

export default router;
