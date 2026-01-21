// Controller para Reuniones
const ReunionModel = require('../models/ReunionModel');
const TemaModel = require('../models/TemaModel');
const CategoriaModel = require('../models/CategoriaModel');

const listar = async (req, res) => {
    try {
        const reuniones = await ReunionModel.obtenerTodas();
        res.render('pages/reuniones/listar', {
            title: 'Reuniones de Gerencia',
            activeMenu: 'reuniones',
            reuniones
        });
    } catch (error) {
        console.error('Error al listar reuniones:', error);
        res.status(500).render('pages/500', {
            title: 'Error',
            error: process.env.NODE_ENV === 'development' ? error : {}
        });
    }
};

const detalle = async (req, res) => {
    try {
        const { id } = req.params;
        const reunion = await ReunionModel.obtenerPorId(id);
        const categorias = await CategoriaModel.obtenerTodas();
        
        if (!reunion) {
            return res.status(404).render('pages/404', {
                title: 'Reunión no encontrada'
            });
        }
        
        res.render('pages/reuniones/detalle', {
            title: reunion.titulo,
            activeMenu: 'reuniones',
            reunion,
            categorias
        });
    } catch (error) {
        console.error('Error al obtener reunión:', error);
        res.status(500).render('pages/500', {
            title: 'Error',
            error: process.env.NODE_ENV === 'development' ? error : {}
        });
    }
};

const mostrarFormularioCrear = async (req, res) => {
    try {
        res.render('pages/reuniones/crear', {
            title: 'Nueva Reunión',
            activeMenu: 'reuniones'
        });
    } catch (error) {
        console.error('Error al mostrar formulario:', error);
        res.status(500).render('pages/500', {
            title: 'Error',
            error: process.env.NODE_ENV === 'development' ? error : {}
        });
    }
};

const crear = async (req, res) => {
    try {
        const nuevaReunion = await ReunionModel.crear(req.body);
        res.json({ success: true, data: nuevaReunion });
    } catch (error) {
        console.error('Error al crear reunión:', error);
        res.status(500).json({ success: false, error: 'Error al crear reunión' });
    }
};

const mostrarFormularioEditar = async (req, res) => {
    try {
        const { id } = req.params;
        const reunion = await ReunionModel.obtenerPorId(id);
        
        if (!reunion) {
            return res.status(404).render('pages/404', {
                title: 'Reunión no encontrada'
            });
        }
        
        res.render('pages/reuniones/editar', {
            title: 'Editar Reunión',
            activeMenu: 'reuniones',
            reunion
        });
    } catch (error) {
        console.error('Error al mostrar formulario:', error);
        res.status(500).render('pages/500', {
            title: 'Error',
            error: process.env.NODE_ENV === 'development' ? error : {}
        });
    }
};

const actualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const reunionActualizada = await ReunionModel.actualizar(id, req.body);
        res.json({ success: true, data: reunionActualizada });
    } catch (error) {
        console.error('Error al actualizar reunión:', error);
        res.status(500).json({ success: false, error: 'Error al actualizar reunión' });
    }
};

const eliminar = async (req, res) => {
    try {
        const { id } = req.params;
        await ReunionModel.eliminar(id);
        res.json({ success: true });
    } catch (error) {
        console.error('Error al eliminar reunión:', error);
        res.status(500).json({ success: false, error: 'Error al eliminar reunión' });
    }
};

module.exports = {
    listar,
    detalle,
    mostrarFormularioCrear,
    crear,
    mostrarFormularioEditar,
    actualizar,
    eliminar
};


