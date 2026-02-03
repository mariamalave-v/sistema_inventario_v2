import express from 'express';
import db from '../db/index.js';

const router = express.Router();

// GET All Suppliers
router.get('/', async (req, res) => {
    try {
        const suppliers = await db.query('SELECT * FROM proveedores ORDER BY id DESC');
        res.json(suppliers);
    } catch (error) {
        console.error('Error fetching suppliers:', error);
        res.status(500).json({ error: 'Error al obtener proveedores' });
    }
});

// CREATE Supplier
router.post('/', async (req, res) => {
    const { nombre, contacto, telefono, correo, direccion } = req.body;

    if (!nombre) {
        return res.status(400).json({ error: 'El nombre comercial es obligatorio' });
    }

    try {
        const result = await db.run(
            `INSERT INTO proveedores (nombre, contacto, telefono, correo, direccion) 
             VALUES (?, ?, ?, ?, ?)`,
            [nombre, contacto, telefono, correo || '', direccion || '']
        );
        res.json({ success: true, id: result.id, message: 'Proveedor registrado correctamente' });
    } catch (error) {
        console.error('Error creating supplier:', error);
        res.status(500).json({ error: 'Error al registrar el proveedor' });
    }
});

// UPDATE Supplier
router.put('/:id', async (req, res) => {
    const { nombre, contacto, telefono, correo, direccion } = req.body;
    const { id } = req.params;

    try {
        await db.run(
            `UPDATE proveedores 
             SET nombre = ?, contacto = ?, telefono = ?, correo = ?, direccion = ? 
             WHERE id = ?`,
            [nombre, contacto, telefono, correo, direccion, id]
        );
        res.json({ success: true, message: 'Proveedor actualizado correctamente' });
    } catch (error) {
        console.error('Error updating supplier:', error);
        res.status(500).json({ error: 'Error al actualizar el proveedor' });
    }
});

// DELETE Supplier
router.delete('/:id', async (req, res) => {
    try {
        await db.run('DELETE FROM proveedores WHERE id = ?', [req.params.id]);
        res.json({ success: true, message: 'Proveedor eliminado' });
    } catch (error) {
        console.error('Error deleting supplier:', error);
        res.status(500).json({ error: 'Error al eliminar el proveedor' });
    }
});

export default router;
