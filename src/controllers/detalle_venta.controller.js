const DetalleVenta = require('../models/detalle_venta.model');

exports.listar = async (req, res) => {
  try {
    const detalles = await DetalleVenta.getAll();
    res.json(detalles);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar detalle de ventas' });
  }
};

exports.registrar = async (req, res) => {
  try {
    const resultado = await DetalleVenta.create(req.body);
    res.status(201).json({
      mensaje: 'Detalle de venta registrado',
      id: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al registrar detalle de venta' });
  }
};