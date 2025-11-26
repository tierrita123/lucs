// MENÚ DE PLATOS VEGANOS
const platos = [
    { id: 1, nombre: "Bowl Energético", precio: 25, categoria: "Desayuno" },
    { id: 2, nombre: "Hamburguesa Vegana", precio: 35, categoria: "Almuerzo" },
    { id: 3, nombre: "Ensalada Detox", precio: 20, categoria: "Almuerzo" },
    { id: 4, nombre: "Smoothie Verde", precio: 15, categoria: "Bebidas" },
    { id: 5, nombre: "Brownie Vegano", precio: 12, categoria: "Postres" }
];

$(document).ready(function () {

    // Mostrar el menú en pantalla
    platos.forEach(function (plato) {
        $("#lista-menu").append(`
            <div class="plato">
                <h3>${plato.nombre}</h3>
                <p>Categoría: ${plato.categoria}</p>
                <p>Precio: Bs. ${plato.precio}</p>
                <button class="agregar" data-id="${plato.id}">Agregar al carrito</button>
            </div>
        `);
    });

    // Agregar al carrito
    $(document).on("click", ".agregar", function () {
        const id = $(this).data("id");
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        const plato = platos.find(p => p.id === id);

        carrito.push(plato);

        localStorage.setItem("carrito", JSON.stringify(carrito));

        alert("🍃 Plato agregado al carrito!");
    });

});
