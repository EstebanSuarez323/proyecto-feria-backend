const pool = require('../config/conexion_db');

const Venta = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM ventas');
    return rows;
  },

  create: async ({ IdCliente, Tipo_Comprobante, Total_Venta, Tipo_Pago }) => {
    const [result] = await pool.query(
      'INSERT INTO ventas (IdCliente, Tipo_Comprobante, Total_Venta, Tipo_Pago) VALUES (?, ?, ?, ?)',
      [IdCliente, Tipo_Comprobante, Total_Venta, Tipo_Pago]
    );
    return result;
  }
};

module.exports = Venta;