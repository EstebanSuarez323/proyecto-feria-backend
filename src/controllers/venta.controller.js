const Venta = require('../models/venta.model');

exports.listar = async (req, res) => {
  try {
    const ventas = await Venta.getAll();
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar ventas' });
  }
};

exports.registrar = async (req, res) => {
  try {
    const resultado = await Venta.create(req.body);
    res.status(201).json({
      mensaje: 'Venta registrada exitosamente',
      id: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al registrar venta' });
  }
};