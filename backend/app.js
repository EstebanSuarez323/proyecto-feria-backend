const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Rutas
app.use('/api/clientes', require('./src/routes/cliente.routes'));

const productoRoutes = require('./src/routes/producto.routes');
app.use('/api/productos', productoRoutes);

const ventaRoutes = require('./src/routes/venta.routes');
app.use('/api/ventas', ventaRoutes);

const detalleVentaRoutes = require('./src/routes/detalle_venta.routes');
app.use('/api/detalle_ventas', detalleVentaRoutes);

module.exports = app;
