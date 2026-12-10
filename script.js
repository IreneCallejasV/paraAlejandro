
/* ABRIR LA PORTADA */

function abrir() {
    document.getElementById("contenedor")
        .classList.add("abierto");
}


/* FUNCIÓN GENERAL PARA ABRIR VENTANAS */

function abrirVentana(idVentana) {

    const contenedor = document.getElementById("contenedor");

    // Cerrar cualquier ventana anterior
    const ventanas = document.querySelectorAll(
        ".ventanaCarta, .ventanaArbusto, .ventanaFlor, .ventanaFresa, .ventanaTarta, .ventanaCamara,.ventanaConf"
    );

    ventanas.forEach(ventana => {
        ventana.classList.remove("visible");
    });

    // Reiniciar elementos especiales del arbusto
    document.getElementById("dialogo1").classList.remove("visible");
    document.getElementById("dialogo2").classList.remove("visible");
    document.getElementById("panchito").classList.remove("visible");

    // Ocultar todos los iconos
    contenedor.classList.add("detalle-abierto");

    // Abrir la ventana seleccionada
    document.getElementById(idVentana).classList.add("visible");

    // Mostrar el botón volver
    document.getElementById("botonVolver")
        .classList.add("visible");
        
}


/* FUNCIONES DE CADA ELEMENTO */

function abrirFlor() {
    document.getElementById("botonConfirmar").classList.add("visible");
    abrirVentana("ventanaConf");
}

function abrirSobre2() {
    abrirVentana("ventanaFlor");
}

function abrirSobre3() {
    abrirVentana("ventanaFresa");
}

function abrirSobre1() {
    abrirVentana("ventanaTarta");
}

function abrirSello() {
    abrirVentana("ventanaCamara");
}

function abrirRegalo() {
    abrirVentana("ventanaArbusto");

    // Mostrar el primer diálogo
    document.getElementById("dialogo1")
        .classList.add("visible");
}

function abrirFinal() {
    const conf = document.getElementById("ventanaConf");
    conf.classList.remove("visible");
    abrirVentana("ventanaCarta");
}

/* INTERACCIÓN CON PANCHITO */

function mostrarPanchito() {

    const panchito = document.getElementById("panchito");
    const dialogo = document.getElementById("dialogo1");
    const dialogo2 = document.getElementById("dialogo2");

    panchito.classList.add("visible");
    dialogo2.classList.add("visible");
    dialogo.classList.remove("visible");
}


/* VOLVER A LA CUADRÍCULA PRINCIPAL */
function fotofinal() {
    document.getElementById("ventanaCarta")
        .classList.toggle("girada");
    lanzarConfeti();
}
function volverPrincipal() {

    const contenedor = document.getElementById("contenedor");

    // Cerrar todas las ventanas
    const ventanas = document.querySelectorAll(
        ".ventanaCarta, .ventanaArbusto, .ventanaFlor, .ventanaFresa, .ventanaTarta, .ventanaCamara,.ventanaConf"
    );

    ventanas.forEach(ventana => {
        ventana.classList.remove("visible");
    });

    // Cerrar diálogos y ocultar Panchito
    document.getElementById("dialogo1").classList.remove("visible");
    document.getElementById("dialogo2").classList.remove("visible");
    document.getElementById("panchito").classList.remove("visible");

    // Volver a mostrar los iconos
    contenedor.classList.remove("detalle-abierto");

    // Ocultar botón volver
    document.getElementById("botonVolver")
        .classList.remove("visible");
    document.getElementById("ventanaCarta").classList.remove("girada");
}
function lanzarConfeti() {
    const canvas = document.getElementById("confeti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colores = ["#683b55", "#acbd9c", "#f1ecd9", "#e8a4b8", "#d9b45b"];

    const particulas = [];

    // Crear los trocitos de confeti
    for (let i = 0; i < 150; i++) {
        particulas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            tamano: Math.random() * 8 + 4,
            velocidad: Math.random() * 3 + 2,
            color: colores[Math.floor(Math.random() * colores.length)],
            giro: Math.random() * 360
        });
    }

    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particulas.forEach(p => {
            ctx.save();

            ctx.translate(p.x, p.y);
            ctx.rotate(p.giro * Math.PI / 180);

            ctx.fillStyle = p.color;
            ctx.fillRect(-p.tamano / 2, -p.tamano / 2, p.tamano, p.tamano);

            ctx.restore();

            p.y += p.velocidad;
            p.giro += 2;

            if (p.y > canvas.height) {
                p.y = -10;
                p.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animar);
    }

    animar();

    // Detener la animación después de 5 segundos
    setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particulas.length = 0;
    }, 5000);
}