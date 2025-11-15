function addClass(containerDiv, className) {
    containerDiv.classList.add(className);
}


let cajasObjetivo = [];  
let clicksHabilitados = false;
let aciertos = 0;
let errores = 0;

// Generar números aleatorios únicos para las cajas objetivo
function caja(cantidad, maxNumero) {
    cajasObjetivo = [];
    while (cajasObjetivo.length < cantidad) {
        let randomNum = Math.floor(Math.random() * maxNumero) + 1;
        if (!cajasObjetivo.includes(randomNum)) {
            cajasObjetivo.push(randomNum);
        }
    }
    console.log("Objetivos:", cajasObjetivo); 
}


function actualizarContadores() {
    document.getElementById("aciertos").textContent = aciertos;
    document.getElementById("errores").textContent  = errores;
}


function createMatrix(dimension, container, cantidadCajas,tiempoAmarillo) {
    container.innerHTML = "";
    let counter = 1;
    let totalCeldas = dimension * dimension;

    // Reiniciar contadores
    aciertos = 0;
    errores = 0;
    actualizarContadores();

    // generar posiciones objetivo
    caja(cantidadCajas, totalCeldas);
    clicksHabilitados = true;

    for (let i = 0; i < dimension; i++) {
        const div = document.createElement("div");
        addClass(div, "demo");

        for (let j = 0; j < dimension; j++) {
            const content = document.createElement("div");
            addClass(content, "content");
            content.dataset.numero = counter;

 
            if (cajasObjetivo.includes(counter)) {
                addClass(content, "amarillo");


                setTimeout(() => {
                    if (!content.classList.contains("usado")) {
                        content.classList.remove("amarillo");
                    }
                }, tiempoAmarillo);
            }

         
            content.addEventListener("click", function () {
                if (!clicksHabilitados) return;

                let num = parseInt(this.dataset.numero);

                // Si ya se clickeó antes, no contar nuevamente
                if (this.classList.contains("usado")) return;
                this.classList.add("usado");

                // Verificar si es caja objetivo
                if (cajasObjetivo.includes(num)) {
                    this.classList.remove("amarillo");
                    addClass(this, "acierto");
                    aciertos++;
                } else {
                    addClass(this, "error");   
                    errores++;
                }

                actualizarContadores();

                // Verificar si ganó
                if (aciertos === cajasObjetivo.length) {
                    setTimeout(() => {
                        alert("¡Felicidades! Encontraste todas las cajas correctas.");
                        clicksHabilitados = false;
                    }, 100);
                }
            });

            div.appendChild(content);
            counter++;
        }

        container.appendChild(div);
    }
}


function buttonClicked() {
    const dimensionInput   = document.getElementById("size");
    const cajaInput        = document.getElementById("caja-cantidad");
    const tiempoInput      = document.getElementById("time");

    const dimension      = parseInt(dimensionInput.value);
    const cantidadCajas  = parseInt(cajaInput.value);
    const tiempoAmarillo = parseInt(tiempoInput.value) * 1000;

    if (cantidadCajas > dimension * dimension) {
        alert("La cantidad de cajas correctas no puede ser mayor que el número total de celdas.");
        return;
    }

    const container = document.querySelector(".container");
    createMatrix(dimension, container, cantidadCajas,tiempoAmarillo);
}

// Inicialización
document.addEventListener("DOMContentLoaded", function () {
    const btnGenerate = document.getElementById("generate-btn");
    btnGenerate.addEventListener("click", buttonClicked);
});
