// Rutas para Accionables
const express = require('express');
const router = express.Router();
const accionableController = require('../controllers/accionableController');

router.post('/', accionableController.crear);
router.put('/:id', accionableController.actualizar);
router.delete('/:id', accionableController.eliminar);

module.exports = router;


