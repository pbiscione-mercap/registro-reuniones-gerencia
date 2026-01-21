// Rutas para Reuniones
const express = require('express');
const router = express.Router();
const reunionController = require('../controllers/reunionController');

router.get('/', reunionController.listar);
router.get('/crear', reunionController.mostrarFormularioCrear);
router.post('/crear', reunionController.crear);
router.get('/:id', reunionController.detalle);
router.get('/:id/editar', reunionController.mostrarFormularioEditar);
router.put('/:id', reunionController.actualizar);
router.delete('/:id', reunionController.eliminar);

module.exports = router;


