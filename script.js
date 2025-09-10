// Mensaje de bienvenida
alert("Bienvenido a TM Kaoos");
console.log("Página de la tienda de zapatillas cargada.");

document.addEventListener("DOMContentLoaded", () => {
    const headerTitle = document.querySelector("header h1");
    if (headerTitle) {
        headerTitle.textContent = "TM Kaoos - Tienda de Zapatillas";
    }

    const btnCambiarFondo = document.querySelector("button");
    if (btnCambiarFondo) {
        btnCambiarFondo.addEventListener("click", () => {
            document.body.style.backgroundColor = "#111";
        });
    }

    // Carrito
    let carrito = [];

    function actualizarCarrito() {
        const lista = document.getElementById('carrito-lista');
        const total = document.getElementById('carrito-total');
        if (!lista || !total) return;
        lista.innerHTML = '';
        let suma = 0;
        carrito.forEach((item, idx) => {
            const li = document.createElement('li');
            li.textContent = `${item.nombre} - $${item.precio}`;
            // Botón para eliminar producto
            const btnEliminar = document.createElement('button');
            btnEliminar.textContent = 'Eliminar';
            btnEliminar.onclick = () => {
                carrito.splice(idx, 1);
                actualizarCarrito();
            };
            li.appendChild(btnEliminar);
            lista.appendChild(li);
            suma += item.precio;
        });
        total.textContent = `Total: $${suma}`;
    }

    document.querySelectorAll('.agregar-carrito').forEach(btn => {
        btn.addEventListener('click', () => {
            const nombre = btn.getAttribute('data-nombre');
            const precio = parseInt(btn.getAttribute('data-precio'));
            carrito.push({ nombre, precio });
            actualizarCarrito();
        });
    });

    const btnVaciar = document.getElementById('vaciar-carrito');
    if (btnVaciar) {
        btnVaciar.addEventListener('click', () => {
            carrito = [];
            actualizarCarrito();
        });
    }

    // Botón comprar
    const btnComprar = document.getElementById('comprar-carrito');
    if (btnComprar) {
        btnComprar.addEventListener('click', () => {
            document.getElementById('form-compra').style.display = 'block';
            document.getElementById('compra-exito').style.display = 'none';
        });
    }

    // Opciones según método de pago
    const metodoPago = document.getElementById('metodo-pago');
    if (metodoPago) {
        metodoPago.addEventListener('change', function() {
            const opciones = document.getElementById('opciones-pago');
            opciones.innerHTML = '';
            if (this.value === 'Efectivo') {
                opciones.innerHTML = `
                    <div style="background:#eee; padding:10px; border-radius:5px; margin-bottom:8px;">
                        <strong>Factura simulada:</strong><br>
                        ${carrito.length === 0 ? 'Sin productos' : carrito.map(item => `${item.nombre} - $${item.precio}`).join('<br>')}
                        <br>Total: <span id="total-factura">${document.getElementById('carrito-total').textContent.replace('Total: ', '')}</span>
                    </div>
                `;
            }
            if (this.value === 'Transferencia') {
                opciones.innerHTML = `
                    <div style="background:#eee; padding:10px; border-radius:5px; margin-bottom:8px;">
                        <strong>Alias:</strong> TK.shooes<br>
                        <strong>Teléfono:</strong> 11-1234-5678
                    </div>
                `;
            }
            if (this.value === 'Tarjeta') {
                opciones.innerHTML = `
                    <label>Número de tarjeta:</label>
                    <input type="text" name="numero-tarjeta" required>
                    <label>Nombre en la tarjeta:</label>
                    <input type="text" name="nombre-tarjeta" required>
                    <label>Vencimiento:</label>
                    <input type="text" name="vencimiento" placeholder="MM/AA" required>
                    <label>Código de seguridad:</label>
                    <input type="text" name="codigo" required>
                `;
            }
        });
    }

    // Formulario de compra
    const formCompra = document.getElementById('compra-form');
    if (formCompra) {
        formCompra.addEventListener('submit', function(e) {
            e.preventDefault();
            document.getElementById('form-compra').style.display = 'none';
            document.getElementById('compra-exito').style.display = 'block';
            carrito = [];
            actualizarCarrito();
        });
    }

    // Inicializa el carrito al cargar
    actualizarCarrito();
});

// Filtrar por marca
function filtrarMarca(marca) {
    document.querySelectorAll(".producto").forEach(el => {
        el.style.display = el.classList.contains(marca) ? "block" : "none";
    });
}

// Mostrar todos