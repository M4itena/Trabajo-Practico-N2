
// NAVEGACIÓN RESPONSIVA

const botonLateral = document.querySelector("#botonLateral");
const navegador = document.querySelector("#navegador");
const contenedorNavegador = document.querySelector(".encabezado .navbar");

if (botonLateral && navegador && contenedorNavegador) {
    botonLateral.addEventListener("click", () => {
        const menuAbierto = navegador.classList.toggle("menuAbierto");
        contenedorNavegador.classList.toggle("menuAbierto", menuAbierto);
        botonLateral.textContent = menuAbierto ? "✕ Cerrar menú" : "☰ Menú";
    });
}

// FAVORITOS

const enlaceActual = document.querySelector("#navegador .nav-link.active");
const listaFavoritos = document.querySelector("#listaFavoritos");
const mensajeVacio = document.querySelector("#favoritosVacios");
const botonFavorito = document.querySelector("#botonFavorito");

if (enlaceActual && listaFavoritos && mensajeVacio && botonFavorito) {
    const tituloActual = enlaceActual.textContent.trim();
    const claveFavoritos = "mundoLivieFavoritos";
    const elementosFavoritos = listaFavoritos.querySelectorAll("li");

    function leerFavoritos() {
        return JSON.parse(localStorage.getItem(claveFavoritos) || "[]");
    }

    function actualizarFavoritos() {
        const favoritos = leerFavoritos();
        let paginaActualGuardada = false;

        for (let i = 0; i < elementosFavoritos.length; i++) {
            const elemento = elementosFavoritos[i];
            const enlace = elemento.querySelector("a");
            const titulo = enlace.textContent.trim();
            let estaGuardado = false;

            for (let i = 0; i < favoritos.length; i++) {
                if (favoritos[i] === titulo) {
                    estaGuardado = true;
                    break;
                }
            }

            elemento.hidden = !estaGuardado;

            if (titulo === tituloActual && estaGuardado) {
                paginaActualGuardada = true;
            }
        }

        mensajeVacio.hidden = favoritos.length > 0;
        botonFavorito.textContent = paginaActualGuardada ? "★" : "☆";
        botonFavorito.title = paginaActualGuardada
            ? "Quitar de favoritos"
            : "Agregar a favoritos";
    }

    for (let i = 0; i < elementosFavoritos.length; i++) {
        const elemento = elementosFavoritos[i];
        const enlace = elemento.querySelector("a");
        const botonQuitar = elemento.querySelector(".botonQuitarFavorito");

        botonQuitar.addEventListener("click", () => {
            const favoritos = leerFavoritos();
            const titulo = enlace.textContent.trim();

            for (let j = 0; j < favoritos.length; j++) {
                if (favoritos[j] === titulo) {
                    favoritos.splice(j, 1);
                    break;
                }
            }

            localStorage.setItem(claveFavoritos, JSON.stringify(favoritos));
            actualizarFavoritos();
        });
    }

    botonFavorito.addEventListener("click", () => {
        const favoritos = leerFavoritos();
        let yaEstabaGuardada = false;

        for (let i = 0; i < favoritos.length; i++) {
            if (favoritos[i] === tituloActual) {
                favoritos.splice(i, 1);
                yaEstabaGuardada = true;
                break;
            }
        }

        if (!yaEstabaGuardada) {
            favoritos.push(tituloActual);
        }

        localStorage.setItem(claveFavoritos, JSON.stringify(favoritos));
        actualizarFavoritos();
    });

    actualizarFavoritos();
}

// VALIDACIÓN DEL FORMULARIO

const formulario = document.querySelector(".formulario form");

if (formulario) {
    const campoNombre = formulario.querySelector("#nombre");
    const avisoErrores = formulario.querySelector(".avisoErrores");

    formulario.addEventListener("submit", (event) => {
        event.preventDefault();
        const nombre = campoNombre.value.trim();
        //expresiones regulares
        const nombreValido = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '’-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/.test(nombre);

        if (nombre.length > 0 && !nombreValido) {
            avisoErrores.textContent =
                "El nombre solo puede contener letras, espacios, guiones o apóstrofes.";
            avisoErrores.hidden = false;
            return;
        }

        if (nombre.length > 0 && nombre.length < 2) {
            avisoErrores.textContent =
                "El nombre debe tener al menos 2 caracteres.";
            avisoErrores.hidden = false;
            return;
        }

        avisoErrores.textContent = "";
        avisoErrores.hidden = true;
    });

    formulario.addEventListener("reset", () => {
        avisoErrores.textContent = "";
        avisoErrores.hidden = true;
    });
}
//GALERIA INTERACTIVA
lightGallery(document.getElementById('animated-thumbnails-gallery'), {
    plugins: [lgThumbnail, lgZoom],

    speed: 500,

    thumbnail: {
        animateThumb: true,
        showThumbByDefault: true,
        thumbWidth: 100,
        thumbHeight: '80px',
        thumbMargin: 5
    }
});
const galeria = document.getElementById('animated-thumbnails-gallery');

lightGallery(galeria, {
    plugins: [lgThumbnail, lgZoom],

    speed: 500,

    // Flechas de navegación
    controls: true,
    loop: true,
    enableSwipe: true,
    enableDrag: true,

    // Miniaturas animadas
    thumbnail: true,
    animateThumb: true,
    showThumbByDefault: true,
    thumbWidth: 100,
    thumbHeight: '80px',
    thumbMargin: 5,

    // Navegación táctil
    enableSwipe: true,
    enableDrag: true,

    // Configuración para celulares
    mobileSettings: {
        controls: true,
        showCloseIcon: true,
        download: false,
        showGestureButtons: false
    }
});
