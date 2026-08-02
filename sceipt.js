// ===============================
// ROLAGEM SUAVE
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {

            destino.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// ANIMAÇÃO AO ROLAR A PÁGINA
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("mostrar");

        }

    });

});

document.querySelectorAll("section").forEach(secao => {

    observer.observe(secao);

});

// ===============================
// BOTÃO VOLTAR AO TOPO
// ===============================

const topo = document.createElement("button");

topo.innerHTML = "↑";

topo.className = "btn-topo";

document.body.appendChild(topo);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topo.style.display = "block";

    } else {

        topo.style.display = "none";

    }

});

topo.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// ===============================
// FORMULÁRIO
// ===============================

const formulario = document.getElementById("formContato");

if (formulario) {

    formulario.addEventListener("submit", (e) => {

        e.preventDefault();

        alert("Sua mensagem foi enviada com sucesso!");

        formulario.reset();

    });

}

// ===============================
// CONTADOR ANIMADO
// ===============================

const numeros = document.querySelectorAll(".numero h2");

numeros.forEach(numero => {

    const valor = numero.innerText.replace(/\D/g, '');

    let atual = 0;

    const tempo = setInterval(() => {

        atual += Math.ceil(valor / 80);

        if (atual >= valor) {

            atual = valor;

            clearInterval(tempo);

        }

        numero.innerText = atual + "+";

    }, 25);

});

/* ==========================
   BOTÃO WHATSAPP
========================== */

.whatsapp - float{

    position: fixed;

    bottom: 25px;

    right: 25px;

    width: 65px;

    height: 65px;

    background:#25D366;

    border - radius: 50 %;

    display: flex;

    justify - content: center;

    align - items: center;

    box - shadow: 0 8px 20px rgba(0, 0, 0, .3);

    z - index: 9999;

    transition: .3s;

}

.whatsapp - float:hover{

    transform: scale(1.1);

}

.whatsapp - float img{

    width: 38px;

    height: 38px;

}

// Espera o site carregar totalmente
document.addEventListener("DOMContentLoaded", function () {

    // Animação ao rolar a página (Scroll Animation)
    const elementos = document.querySelectorAll(".card, .info-box, .hero-texto");

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("aparecer");
            }
        });
    }, { threshold: 0.2 });

    elementos.forEach((el) => observador.observe(el));
});
