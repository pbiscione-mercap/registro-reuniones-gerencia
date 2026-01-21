// Rutas para Temas
const express = require('express');
const router = express.Router();
const temaController = require('../controllers/temaController');

router.post('/', temaController.crear);
router.put('/:id', temaController.actualizar);
router.delete('/:id', temaController.eliminar);

module.exports = router;


