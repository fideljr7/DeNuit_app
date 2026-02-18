// LOGIN
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            window.location.href = "home.html";
        });
    }

});

// NAVEGACIÓN
function irARegistro() {
    window.location.href = "registro.html";
}

function verProducto() {
    window.location.href = "producto.html";
}

function agregarAlCarrito() {
    window.location.href = "carrito.html";
}

function irAPago() {
    window.location.href = "confirmacion.html";
}

function volverHome() {
    window.location.href = "home.html";
}

function cerrarSesion() {
    window.location.href = "login.html";
}
