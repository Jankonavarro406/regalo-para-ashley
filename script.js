
// =====================================
// CUENTA REGRESIVA
// =====================================

const destino = new Date("2026-12-23T15:00:00-05:00").getTime();

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");
const mensaje = document.getElementById("mensaje");

function actualizarContador() {

    if (!dias || !horas || !minutos || !segundos || !mensaje) {
        console.error("Faltan elementos del contador en index.html");
        return;
    }

    const ahora = Date.now();
    const diferencia = destino - ahora;

    if (diferencia <= 0) {

    dias.textContent = "00";
    horas.textContent = "00";
    minutos.textContent = "00";
    segundos.textContent = "00";

    mensaje.textContent = "EL MOMENTO HA LLEGADO";

    document.querySelector(".contador").classList.add("contador-finalizado");

    return;
}

    const d = Math.floor(diferencia / 86400000);
    const h = Math.floor((diferencia / 3600000) % 24);
    const m = Math.floor((diferencia / 60000) % 60);
    const s = Math.floor((diferencia / 1000) % 60);

    dias.textContent = String(d).padStart(2, "0");
    horas.textContent = String(h).padStart(2, "0");
    minutos.textContent = String(m).padStart(2, "0");
    segundos.textContent = String(s).padStart(2, "0");
}

actualizarContador();

setInterval(actualizarContador, 1000);


// =====================================
// PARTICULAS DORADAS
// =====================================

const canvas = document.getElementById("particulas");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let particulas = [];
    let animacionActiva = true;

    function ajustarCanvas() {

        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * ratio;
        canvas.height = window.innerHeight * ratio;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function crearParticulas() {

        particulas = [];

        for (let i = 0; i < 65; i++) {

            particulas.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                radio: Math.random() * 1.5 + 0.5,
                velocidad: Math.random() * 0.35 + 0.1,
                opacidad: Math.random() * 0.5 + 0.2
            });

        }
    }

    function animarParticulas() {

        if (!animacionActiva) return;

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        particulas.forEach(p => {

            ctx.beginPath();

            ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(218, 183, 110, ${p.opacidad})`;

            ctx.shadowBlur = 10;
            ctx.shadowColor = "#d9b76e";

            ctx.fill();

            p.y -= p.velocidad;

            if (p.y < -5) {

                p.y = window.innerHeight + 5;
                p.x = Math.random() * window.innerWidth;

            }

        });

        ctx.shadowBlur = 0;

        requestAnimationFrame(animarParticulas);
    }

    ajustarCanvas();
    crearParticulas();
    animarParticulas();

    window.addEventListener("resize", () => {

        ajustarCanvas();
        crearParticulas();

    });

    document.addEventListener("visibilitychange", () => {

        animacionActiva = !document.hidden;

        if (animacionActiva) {
            animarParticulas();
        }

    });

} else {

    console.warn("No se encontró el canvas con id 'particulas'.");

}
