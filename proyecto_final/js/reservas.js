$(document).ready(function () {

    $("#form-reserva").submit(function (e) {
        e.preventDefault();

        const reserva = {
            nombre: $("#nombre").val(),
            fecha: $("#fecha").val(),
            hora: $("#hora").val(),
            personas: $("#personas").val()
        };

        let reservas = JSON.parse(localStorage.getItem("reservas")) || [];
        reservas.push(reserva);
        localStorage.setItem("reservas", JSON.stringify(reservas));

        alert("🍃 Reserva registrada correctamente!");
        $("#form-reserva")[0].reset();
    });

});
