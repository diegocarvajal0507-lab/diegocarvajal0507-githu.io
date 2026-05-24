const carrito = [];

function agregarCarrito(producto) {
    carrito.push(producto);

    const lista = document.getElementById('lista-carrito');

    const item = document.createElement('li');
    item.textContent = producto;

    lista.appendChild(item);
}