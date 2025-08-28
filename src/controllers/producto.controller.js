const Producto = require('../models/producto.model');

exports.listar = async (req, res) => {
  try {
    const productos = await Producto.getAll();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al listar productos' });
  }
};

exports.registrar = async (req, res) => {
  try {
    const resultado = await Producto.create(req.body);
    res.status(201).json({
      mensaje: 'Producto registrado exitosamente',
      id: resultado.insertId
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al registrar producto' });
  }
};