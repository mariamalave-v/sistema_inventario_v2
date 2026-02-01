import express from 'express';
import db from '../db/index.js';

const router = express.Router();

// GET All Products
router.get('/', async (req, res) => {
    try {
        const products = await db.query('SELECT * FROM products ORDER BY created_at DESC');
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Error al obtener productos' });
    }
});

// GET Single Product
router.get('/:id', async (req, res) => {
    try {
        const product = await db.get('SELECT * FROM products WHERE id = ?', [req.params.id]);
        if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
});

// CREATE Product
router.post('/', async (req, res) => {
    const { code, name, presentation, price, stock, min_stock } = req.body;

    // Basic validation
    if (!code || !name || !price) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    try {
        const result = await db.run(
            `INSERT INTO products (code, name, presentation, price, stock, min_stock) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [code, name, presentation, price, stock || 0, min_stock || 5]
        );
        res.json({ success: true, id: result.id, message: 'Producto creado correctamente' });
    } catch (error) {
        console.error('Error creating product:', error);
        if (error.code === 'SQLITE_CONSTRAINT') {
            return res.status(400).json({ error: 'El código del producto ya existe' });
        }
        res.status(500).json({ error: 'Error al crear el producto' });
    }
});

// UPDATE Product
router.put('/:id', async (req, res) => {
    const { code, name, presentation, price, stock, min_stock } = req.body;
    const { id } = req.params;

    try {
        await db.run(
            `UPDATE products 
             SET code = ?, name = ?, presentation = ?, price = ?, stock = ?, min_stock = ? 
             WHERE id = ?`,
            [code, name, presentation, price, stock, min_stock, id]
        );
        res.json({ success: true, message: 'Producto actualizado correctamente' });
    } catch (error) {
        console.error('Error updating product:', error);
        if (error.code === 'SQLITE_CONSTRAINT') {
            return res.status(400).json({ error: 'El código del producto ya existe en otro registro' });
        }
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
});

// DELETE Product
router.delete('/:id', async (req, res) => {
    try {
        // Optional: Check for movement history logic could prevent deletion
        await db.run('DELETE FROM products WHERE id = ?', [req.params.id]);
        res.json({ success: true, message: 'Producto eliminado' });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
});

export default router;
