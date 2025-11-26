$(document).ready(function () {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    function mostrarCarrito() {
        $("#lista-carrito").empty();

        carrito.forEach((item, index) => {
            $("#lista-carrito").append(`
                <div class="item-carrito">
                    <p><strong>${item.nombre}</strong> – Bs. ${item.precio}</p>
                    <button class="eliminar" data-index="${index}">❌</button>
                </div>
            `);
        });

        // total
        const total = carrito.reduce((acc, item) => acc + item.precio, 0);
        $("#total").text("Total: Bs. " + total);
    }

    mostrarCarrito();

    // Eliminar item
    $(document).on("click", ".eliminar", function () {
        const index = $(this).data("index");
        carrito.splice(index, 1);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarCarrito();
    });

    // Simular compra
    $("#finalizar").click(function () {
        if (carrito.length === 0) {
            alert("El carrito está vacío.");
            return;
        }

        alert("Gracias por tu compra 💚 Tu pedido será preparado.");
        localStorage.removeItem("carrito");
        location.reload();
    });

});
