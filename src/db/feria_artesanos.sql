CREATE DATABASE IF NOT EXISTS facturacion;
USE facturacion;

-- Tabla de clientes
CREATE TABLE clientes (
    IdCliente INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    Nombre_Cliente VARCHAR(50),
    Documento_Cliente VARCHAR(20),
    Direccion_Cliente VARCHAR(100),
    Celular_Cliente VARCHAR(30)
);

-- Tabla de productos
CREATE TABLE productos (
    IdProducto INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    Nombre_Producto VARCHAR(100),
    Precio_Producto DECIMAL(10,2)
);

-- Tabla de ventas
CREATE TABLE ventas (
    IdVenta INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    IdCliente INT NOT NULL,
    Fecha_Venta DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    Tipo_Comprobante VARCHAR(100),
    Total_Venta DECIMAL(10,2),
    Tipo_Pago INT,
    FOREIGN KEY (IdCliente) REFERENCES clientes(IdCliente)
);

-- Tabla de detalle de ventas
CREATE TABLE detalle_ventas (
    IdDetalleVenta INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    IdVenta INT NOT NULL,
    IdProducto INT NOT NULL,
    Cantidad INT,
    Precio_Unitario DECIMAL(10,2),
    FOREIGN KEY (IdVenta) REFERENCES ventas(IdVenta),
    FOREIGN KEY (IdProducto) REFERENCES productos(IdProducto)
);