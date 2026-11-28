

// =====================================
// GALERÍA INTERACTIVA - SARAMBÍ MOTOS
// =====================================

const imagenes = document.querySelectorAll(".galeria-item img");
const visor = document.getElementById("visorImagen");
const imagenAmpliada = document.getElementById("imagenAmpliada");
const botonCerrar = document.getElementById("cerrarVisor");

// Comprobamos que los elementos de la galería existan
if (visor && imagenAmpliada && botonCerrar) {

    imagenes.forEach(function(imagen) {

        imagen.addEventListener("click", function() {

            imagenAmpliada.src = imagen.src;
            imagenAmpliada.alt = imagen.alt;

            visor.classList.add("activo");

        });

    });

    // Cerrar imagen
    botonCerrar.addEventListener("click", function() {
        visor.classList.remove("activo");
    });

    // Cerrar al hacer clic fuera de la imagen
    visor.addEventListener("click", function(evento) {

        if (evento.target === visor) {
            visor.classList.remove("activo");
        }

    });

}


// =====================================
// BOTONES LEER MÁS - CONTENIDOS
// =====================================

const botonesLeerMas = document.querySelectorAll(".leer-mas-btn");

botonesLeerMas.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const idDetalle = boton.getAttribute("aria-controls");
        const detalle = document.getElementById(idDetalle);

        if (!detalle) return;

        const estaAbierto = boton.getAttribute("aria-expanded") === "true";

        detalle.hidden = estaAbierto;

        boton.setAttribute("aria-expanded", String(!estaAbierto));

        boton.textContent = estaAbierto ? "Leer más" : "Leer menos";

    });

});
