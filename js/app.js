
// CUENTA REGRESIVA

const fechaBoda = new Date("2027-01-09T17:00:00").getTime();

function actualizarContador() {

    const ahora = new Date().getTime();

    const diferencia = fechaBoda - ahora;

    if (diferencia <= 0) {

        document.querySelector(".contador").innerHTML =
            "¡Hoy es el gran día! ♥";

        clearInterval(intervalo);

        return;
    }

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferencia % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferencia % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const segundos = Math.floor(
        (diferencia % (1000 * 60)) / 1000
    );

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}

actualizarContador();

const intervalo = setInterval(actualizarContador, 1000);


// REPRODUCTOR DE MÚSICA

// const musica = document.getElementById("musica");
// const botonMusica = document.getElementById("botonMusica");

// botonMusica.addEventListener("click", () => {

//     if (musica.paused) {

//         musica.play();

//         botonMusica.textContent = "♫ Pausar música";

//     } else {

//         musica.pause();

//         botonMusica.textContent = "♫ Reproducir música";

//     }

// });
const musica = document.getElementById("musica");
const botonMusica = document.getElementById("botonMusica");

botonMusica.addEventListener("click", async () => {

    try {

        if (musica.paused) {

            await musica.play();

            botonMusica.textContent = "♫ Pausar música";

        } else {

            musica.pause();

            botonMusica.textContent = "♫ Reproducir música";

        }

    } catch (error) {

        console.error("Error al reproducir:", error);

        alert("No se pudo reproducir el audio. Revisa el archivo.");

    }

});