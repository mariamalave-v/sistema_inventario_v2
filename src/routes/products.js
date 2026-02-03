import express from 'express';
import db from '../db/index.js';

const router = express.Router();

// GET All Products
router.get('/', async (req, res) => {
    try {
        const products = await db.query(`
            SELECT 
                p.*, 
                c.nombre as categoria_nombre, 
                m.nombre as marca_nombre,
                pr.nombre as proveedor_nombre,
                (SELECT MAX(fecha_vencimiento) FROM movimientos WHERE id_producto = p.id) as fecha_vencimiento
            FROM productos p
            LEFT JOIN categorias c ON p.id_categoria = c.id
            LEFT JOIN marcas m ON p.id_marca = m.id
            LEFT JOIN proveedores pr ON p.id_proveedor = pr.id
            ORDER BY p.id DESC
        `);
        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: 'Error al obtener productos' });
    }
});

// CREATE Product (Upgraded)
router.post('/', async (req, res) => {
    const {
        codigo_producto,
        nombre,
        id_categoria,
        id_marca,
        id_proveedor,
        unidad_medida,
        precio_costo,
        precio_venta,
        stock_actual,
        stock_minimo,
        tamano
    } = req.body;

    if (!codigo_producto || !nombre) {
        return res.status(400).json({ error: 'Código y nombre son requeridos' });
    }

    try {
        const result = await db.run(
            `INSERT INTO productos (
                codigo_producto, nombre, id_categoria, id_marca, id_proveedor, 
                unidad_medida, precio_costo, precio_venta, stock_actual, stock_minimo, tamano
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                codigo_producto,
                nombre,
                id_categoria || null,
                id_marca || null,
                id_proveedor || null,
                unidad_medida || 'unidades',
                precio_costo || 0,
                precio_venta || 0,
                stock_actual || 0,
                stock_minimo || 0,
                tamano || null
            ]
        );
        res.json({ success: true, id: result.id });
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ error: 'Error al crear producto' });
    }
});

// UPDATE Product
router.put('/:id', async (req, res) => {
    const {
        codigo_producto,
        nombre,
        id_categoria,
        id_marca,
        id_proveedor,
        unidad_medida,
        precio_costo,
        precio_venta,
        stock_actual,
        stock_minimo,
        tamano
    } = req.body;
    const { id } = req.params;

    try {
        await db.run(
            `UPDATE productos SET 
                codigo_producto = ?, 
                nombre = ?, 
                id_categoria = ?, 
                id_marca = ?, 
                id_proveedor = ?, 
                unidad_medida = ?, 
                precio_costo = ?, 
                precio_venta = ?, 
                stock_actual = ?, 
                stock_minimo = ?,
                tamano = ? 
             WHERE id = ?`,
            [
                codigo_producto,
                nombre,
                id_categoria || null,
                id_marca || null,
                id_proveedor || null,
                unidad_medida,
                precio_costo,
                precio_venta,
                stock_actual,
                stock_minimo,
                tamano,
                id
            ]
        );
        res.json({ success: true, message: 'Producto actualizado' });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ error: 'Error al actualizar producto' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await db.run('DELETE FROM productos WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar' });
    }
});

export default router;
