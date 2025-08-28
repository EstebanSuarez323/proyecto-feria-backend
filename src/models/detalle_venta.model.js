const pool = require('../config/conexion_db');

const DetalleVenta = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM detalle_ventas');
    return rows;
  },

  create: async ({ IdVenta, IdProducto, Cantidad, Precio_Unitario }) => {
    const [result] = await pool.query(
      'INSERT INTO detalle_ventas (IdVenta, IdProducto, Cantidad, Precio_Unitario) VALUES (?, ?, ?, ?)',
      [IdVenta, IdProducto, Cantidad, Precio_Unitario]
    );
    return result;
  }
};

module.exports = DetalleVenta;