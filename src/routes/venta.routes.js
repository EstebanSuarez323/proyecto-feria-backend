const express = require('express');
const router = express.Router();
const controlador = require('../controllers/venta.controller');

router.get('/', controlador.listar);
router.post('/', controlador.registrar);

module.exports = router;