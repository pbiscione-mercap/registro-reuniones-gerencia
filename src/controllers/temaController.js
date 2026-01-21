// Controller para Temas
const TemaModel = require('../models/TemaModel');
const CategoriaModel = require('../models/CategoriaModel');

const crear = async (req, res) => {
    try {
        const nuevoTema = await TemaModel.crear(req.body);
        res.json({ success: true, data: nuevoTema });
    } catch (error) {
        console.error('Error al crear tema:', error);
        res.status(500).json({ success: false, error: 'Error al crear tema' });
    }
};

const actualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const temaActualizado = await TemaModel.actualizar(id, req.body);
        res.json({ success: true, data: temaActualizado });
    } catch (error) {
        console.error('Error al actualizar tema:', error);
        res.status(500).json({ success: false, error: 'Error al actualizar tema' });
    }
};

const eliminar = async (req, res) => {
    try {
        const { id } = req.params;
        await TemaModel.eliminar(id);
        res.json({ success: true });
    } catch (error) {
        console.error('Error al eliminar tema:', error);
        res.status(500).json({ success: false, error: 'Error al eliminar tema' });
    }
};

module.exports = {
    crear,
    actualizar,
    eliminar
};


