const pool = require('../config/conexion_db');

const Cliente = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM clientes');
    return rows;
  },
  create: async (datos) => {
    const { Nombre_Cliente, Documento_Cliente, Direccion_Cliente, Celular_Cliente } = datos;
    const [result] = await pool.query(
      'INSERT INTO clientes (Nombre_Cliente, Documento_Cliente, Direccion_Cliente, Celular_Cliente) VALUES (?, ?, ?, ?)',
      [Nombre_Cliente, Documento_Cliente, Direccion_Cliente, Celular_Cliente]
    );
    return result;
  }
};

module.exports = Cliente;