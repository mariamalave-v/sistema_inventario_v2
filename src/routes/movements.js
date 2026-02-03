import express from 'express';
import db from '../db/index.js';

const router = express.Router();

router.post('/entry', async (req, res) => {
    const {
        product_id,
        quantity,
        reference,
        notes,
        costo_unitario,
        fecha_vencimiento,
        precio_venta,
        tamano
    } = req.body;

    if (!product_id || !quantity) return res.status(400).json({ error: 'Requerido' });

    try {
        await db.run(
            `INSERT INTO movimientos (id_producto, tipo_movimiento, cantidad, documento_asociado, responsable, fecha_vencimiento, costo_unitario, precio_venta, tamano, fecha) 
             VALUES (?, 'Entrada', ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
            [product_id, quantity, reference || '', notes || 'Manual', fecha_vencimiento || null, costo_unitario || 0, precio_venta || 0, tamano || null]
        );

        await db.run(
            'UPDATE productos SET stock_actual = stock_actual + ? WHERE id = ?',
            [quantity, product_id]
        );

        // Update costs, prices and size if provided
        if (costo_unitario && costo_unitario > 0) {
            await db.run(
                'UPDATE productos SET precio_costo = ? WHERE id = ?',
                [costo_unitario, product_id]
            );
        }

        if (precio_venta && precio_venta > 0) {
            await db.run(
                'UPDATE productos SET precio_venta = ? WHERE id = ?',
                [precio_venta, product_id]
            );
        }

        if (tamano) {
            await db.run(
                'UPDATE productos SET tamano = ? WHERE id = ?',
                [tamano, product_id]
            );
        }

        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error' });
    }
});

// Register Exit (Salida)
router.post('/exit', async (req, res) => {
    const { items } = req.body; // Array of { product_id, quantity, reason, reference, notes, price, currency, payment_method }

    if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Se requiere al menos un producto' });
    }

    try {
        // Simple transaction simulation (in SQLite one by one is risky but okay for this scale)
        // Ideally use db.run('BEGIN TRANSACTION')

        for (const item of items) {
            const { product_id, quantity, reason, reference, notes, price, currency, payment_method } = item;

            if (!product_id || !quantity) continue;

            // Check stock first
            const product = await db.get('SELECT stock_actual, nombre FROM productos WHERE id = ?', [product_id]);
            if (!product) throw new Error(`Producto ID ${product_id} no encontrado`);
            if (product.stock_actual < quantity) {
                throw new Error(`Stock insuficiente para ${product.nombre}. Actual: ${product.stock_actual}, Solicitado: ${quantity}`);
            }

            // 1. Insert Movement
            // We use 'documento_asociado' for reference and combine notes/price in notes or separate logic
            const extendedNotes = `${notes || ''} [Motivo: ${reason}] [Precio: ${price || 0} ${currency || ''}] [Pago: ${payment_method || ''}]`.trim();

            await db.run(
                `INSERT INTO movimientos (id_producto, tipo_movimiento, cantidad, documento_asociado, responsable, fecha) 
                 VALUES (?, 'Salida', ?, ?, ?, datetime('now'))`,
                [product_id, quantity, reference || '', extendedNotes]
            );

            // 2. Update Stock
            await db.run(
                'UPDATE productos SET stock_actual = stock_actual - ? WHERE id = ?',
                [quantity, product_id]
            );
        }

        res.json({ success: true, message: 'Salida registrada correctamente' });
    } catch (error) {
        console.error('Exit Error:', error);
        res.status(500).json({ error: error.message || 'Error al registrar la salida' });
    }
});

router.get('/search', async (req, res) => {
    const { code } = req.query;
    try {
        const product = await db.get('SELECT * FROM productos WHERE codigo_producto = ?', [code]);
        if (!product) return res.status(404).json({ error: 'No' });

        res.json({
            success: true, product: {
                id: product.id,
                nombre: product.nombre,
                presentacion: product.unidad_medida,
                stock_actual: product.stock_actual,
                tamano: product.tamano
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
});

export default router;
