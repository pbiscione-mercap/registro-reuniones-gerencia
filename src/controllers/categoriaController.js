// Controller para Categorías
const CategoriaModel = require('../models/CategoriaModel');

const listar = async (req, res) => {
    try {
        const categorias = await CategoriaModel.obtenerTodas();
        res.render('pages/categorias/listar', {
            title: 'Categorías ISO 9001',
            activeMenu: 'categorias',
            categorias
        });
    } catch (error) {
        console.error('Error al listar categorías:', error);
        res.status(500).render('pages/500', {
            title: 'Error',
            error: process.env.NODE_ENV === 'development' ? error : {}
        });
    }
};

const crear = async (req, res) => {
    try {
        const nuevaCategoria = await CategoriaModel.crear(req.body);
        res.json({ success: true, data: nuevaCategoria });
    } catch (error) {
        console.error('Error al crear categoría:', error);
        res.status(500).json({ success: false, error: 'Error al crear categoría' });
    }
};

const actualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const categoriaActualizada = await CategoriaModel.actualizar(id, req.body);
        res.json({ success: true, data: categoriaActualizada });
    } catch (error) {
        console.error('Error al actualizar categoría:', error);
        res.status(500).json({ success: false, error: 'Error al actualizar categoría' });
    }
};

const eliminar = async (req, res) => {
    try {
        const { id } = req.params;
        await CategoriaModel.eliminar(id);
        res.json({ success: true });
    } catch (error) {
        console.error('Error al eliminar categoría:', error);
        res.status(500).json({ success: false, error: 'Error al eliminar categoría' });
    }
};

module.exports = {
    listar,
    crear,
    actualizar,
    eliminar
};


