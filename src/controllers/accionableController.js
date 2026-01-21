// Controller para Accionables
const AccionableModel = require('../models/AccionableModel');

const crear = async (req, res) => {
    try {
        const nuevoAccionable = await AccionableModel.crear(req.body);
        res.json({ success: true, data: nuevoAccionable });
    } catch (error) {
        console.error('Error al crear accionable:', error);
        res.status(500).json({ success: false, error: 'Error al crear accionable' });
    }
};

const actualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const accionableActualizado = await AccionableModel.actualizar(id, req.body);
        res.json({ success: true, data: accionableActualizado });
    } catch (error) {
        console.error('Error al actualizar accionable:', error);
        res.status(500).json({ success: false, error: 'Error al actualizar accionable' });
    }
};

const eliminar = async (req, res) => {
    try {
        const { id } = req.params;
        await AccionableModel.eliminar(id);
        res.json({ success: true });
    } catch (error) {
        console.error('Error al eliminar accionable:', error);
        res.status(500).json({ success: false, error: 'Error al eliminar accionable' });
    }
};

module.exports = {
    crear,
    actualizar,
    eliminar
};


