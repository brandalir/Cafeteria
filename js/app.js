// Menú de productos
const menu = [
    { id: 1, categoria: 'Café', nombre: 'Café Americano', descripcion: 'Café suave y aromático.', precio: 12, imagen: 'assets/Cafe Americano.jpg' },
    { id: 2, categoria: 'Café', nombre: 'Café Espresso', descripcion: 'Café intenso y concentrado.', precio: 15, imagen: 'assets/Cafe Expreso.jpg' },
    { id: 3, categoria: 'Café', nombre: 'Café Latte', descripcion: 'Café con leche cremoso.', precio: 16, imagen: 'assets/Cafe Latte.jpg' },
    { id: 4, categoria: 'Masitas Dulces', nombre: 'Brownie', descripcion: 'Brownie de chocolate.', precio: 10, imagen: 'assets/Brownie.jpg' },
    { id: 5, categoria: 'Masitas Dulces', nombre: 'Alfajor', descripcion: 'Alfajor relleno de dulce de leche.', precio: 8, imagen: 'assets/alfajor.jpg' },
    { id: 6, categoria: 'Masitas Saladas', nombre: 'Empanada', descripcion: 'Empanada de jamón y queso.', precio: 9, imagen: 'assets/empanada.jpg' },
    { id: 7, categoria: 'Masitas Saladas', nombre: 'Quiche', descripcion: 'Quiche de verduras.', precio: 11, imagen: 'assets/quiche.jpg' },
    { id: 8, categoria: 'Agua', nombre: 'Agua Mineral', descripcion: 'Botella de agua mineral.', precio: 6, imagen: 'assets/agua.jpg' },
    { id: 9, categoria: 'Gaseosas', nombre: 'Coca-Cola', descripcion: 'Gaseosa clásica.', precio: 7, imagen: 'assets/coca-cola.jpg' },
    { id: 10, categoria: 'Gaseosas', nombre: 'Sprite', descripcion: 'Gaseosa de limón.', precio: 7, imagen: 'assets/sprite.jpg' }
];

let carrito = [];

function renderMenu() {
    $('#menu-cards').empty();
    menu.forEach(item => {
        const card = $(`
            <div class="card" data-id="${item.id}">
                <img src="${item.imagen}" alt="${item.nombre}">
                <h3>${item.nombre}</h3>
                <p>${item.descripcion}</p>
                <div class="price">Bs ${item.precio}</div>
                <button class="add-cart">Agregar al carrito</button>
            </div>
        `);
        card.find('.add-cart').on('click', function(e) {
            e.stopPropagation();
            agregarAlCarrito(item.id);
        });
        card.on('click', function(e) {
            if (!$(e.target).hasClass('add-cart')) {
                mostrarModalDetalles(item.id);
            }
        });
        $('#menu-cards').append(card);
    });
}

function agregarAlCarrito(id, cantidad = 1) {
    const producto = menu.find(p => p.id === id);
    const enCarrito = carrito.find(p => p.id === id);
    if (enCarrito) {
        enCarrito.cantidad += cantidad;
    } else {
        carrito.push({ ...producto, cantidad });
    }
    actualizarCarrito();
}

function mostrarModalDetalles(id) {
    const producto = menu.find(p => p.id === id);
    $('#modal-info').html(`
        <img src="${producto.imagen}" alt="${producto.nombre}" style="width:120px;height:120px;border-radius:50%;margin-bottom:1rem;">
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <div class="price">Bs ${producto.precio}</div>
        <button id="modal-add-cart" class="add-cart modal-green-btn" style="width:100%;margin-top:1.2rem;">Agregar al carrito</button>
    `);
    $('#modal-details').removeClass('hidden');
    $('#modal-add-cart').on('click', function() {
        agregarAlCarrito(producto.id);
        $('#modal-details').addClass('hidden');
    });
}

function actualizarCarrito() {
    $('#cart-count').text(carrito.reduce((acc, p) => acc + p.cantidad, 0));
}

function mostrarCarrito() {
    let html = '';
    carrito.forEach(item => {
        html += `
            <div class="cart-item" data-id="${item.id}">
                <img src="${item.imagen}" alt="${item.nombre}">
                <div class="item-info">
                    <strong>${item.nombre}</strong><br>
                    <span>Bs ${item.precio}</span>
                </div>
                <div class="item-actions">
                    <input type="number" min="1" value="${item.cantidad}" class="item-qty">
                    <button class="remove-item">Eliminar</button>
                </div>
            </div>
        `;
    });
    $('#cart-items').html(html);
    let total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    $('#cart-total').text('Total: Bs ' + total);
    $('#modal-cart').removeClass('hidden');
}

function modificarCantidad(id, cantidad) {
    const item = carrito.find(p => p.id === id);
    if (item) {
        item.cantidad = cantidad > 0 ? cantidad : 1;
        actualizarCarrito();
        mostrarCarrito();
    }
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(p => p.id !== id);
    actualizarCarrito();
    mostrarCarrito();
}

$(document).ready(function() {
    renderMenu();
    actualizarCarrito();

    // Abrir carrito
    $('#cart-btn').on('click', mostrarCarrito);

    // Cerrar modales
    $('.close-modal').on('click', function() {
        $(this).closest('.modal').addClass('hidden');
    });

    // Modificar cantidad y eliminar en carrito
    $('#cart-items').on('change', '.item-qty', function() {
        const id = parseInt($(this).closest('.cart-item').data('id'));
        const cantidad = parseInt($(this).val());
        modificarCantidad(id, cantidad);
    });
    $('#cart-items').on('click', '.remove-item', function() {
        const id = parseInt($(this).closest('.cart-item').data('id'));
        eliminarDelCarrito(id);
    });

    // Confirmar pedido
    $('#confirm-order').on('click', function() {
        if (carrito.length === 0) return;
        carrito = [];
        actualizarCarrito();
        $('#modal-cart').addClass('hidden');
        $('#modal-confirm').removeClass('hidden');
    });
});
