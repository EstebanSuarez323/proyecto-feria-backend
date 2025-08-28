const pool = require('../config/conexion_db');

const Producto = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM productos');
    return rows;
  },

  create: async ({ Nombre_Producto, Precio_Producto }) => {
    const [result] = await pool.query(
      'INSERT INTO productos (Nombre_Producto, Precio_Producto) VALUES (?, ?)',
      [Nombre_Producto, Precio_Producto]
    );
    return result;
  }
};

module.exports = Producto;