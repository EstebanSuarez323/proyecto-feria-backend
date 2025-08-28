function cargarClientes() {
  fetch('http://localhost:3000/api/clientes')
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById('lista-clientes');
      lista.innerHTML = '';
      data.forEach(cliente => {
        const item = document.createElement('li');
        item.textContent = `${cliente.Nombre_Cliente} - ${cliente.Documento_Cliente}`;
        lista.appendChild(item);
      });
    })
    .catch(err => console.error('Error al cargar clientes:', err));
}