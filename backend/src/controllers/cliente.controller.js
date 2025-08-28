const Cliente = require('../models/cliente.model');

exports.listar = async (req, res) => {
  try {
    const datos = await Cliente.getAll();
    res.json(datos);
  } catch (err) {
    res.status(500).json({ error: 'Error al listar clientes' });
  }
};

exports.registrar = async (req, res) => {
  try {
    const resultado = await Cliente.create(req.body);
    res.status(201).json({ mensaje: 'Cliente registrado', id: resultado.insertId });
  } catch (err) {
    res.status(500).json({ error: 'Error al registrar cliente' });
  }
};