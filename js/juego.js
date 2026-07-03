getDatosUsuario();

console.log("Dificultad guardada:", dificultad);

if(!comprobacionDatosUsuario()){
    location = "index.html";
}

/* VARIABLES GLOBALES */

let puntuacionAzul = 0;
let puntuacionRojo = 0;

let valoresColumnas = [];
let valoresFilas = [];

let grid = [];


/* ==========================
    CARGA INICIAL
========================== */

document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("nickJugador").innerText = nick;

    iniciarJuego();

    document.getElementById("reiniciar")
        .addEventListener("click", iniciarJuego);
});


/* ==========================
    INICIAR JUEGO
========================== */

function iniciarJuego(){

    puntuacionAzul = 0;
    puntuacionRojo = 0;

    document.getElementById("puntosAzul").innerText = 0;
    document.getElementById("puntosRojo").innerText = 0;
    document.getElementById("ganador").innerText = "";

    document.getElementById("tablero").innerHTML = "";
    document.getElementById("fichas").innerHTML = "";
    document.getElementById("ejeSuperior").innerHTML = "";
    document.getElementById("ejeIzquierdo").innerHTML = "";

    grid = [];

    generarEjes();
    crearTablero();
    crearFichas();
}


/* ==========================
    GENERAR EJES
========================== */

function generarEjes(){

    valoresColumnas = [];
    valoresFilas = [];

    // columnas (4)
    for(let i=0; i<4; i++){

        let num = Math.floor(Math.random() * 5) + 1;

        valoresColumnas.push(num);

        const div = document.createElement("div");

        div.classList.add("ejeNumero");
        div.innerText = num;

        document.getElementById("ejeSuperior")
            .appendChild(div);
    }

    // filas (5)
    for(let i=0; i<5; i++){

        let num = Math.floor(Math.random() * 5) + 1;

        valoresFilas.push(num);

        const div = document.createElement("div");

        div.classList.add("ejeNumero");
        div.innerText = num;

        document.getElementById("ejeIzquierdo")
            .appendChild(div);
    }
}


/* ==========================
    GENERAR VALORES INTERNOS
========================== */

function generarValoresInternos(){

    let numeros = [];

    let minimo;
    let maximo;

    if(dificultad === "facil"){

        minimo = 5;
        maximo = 25;
    }
    else if(dificultad === "medio"){

        minimo = 45;
        maximo = 65;
    }
    else{

        minimo = 75;
        maximo = 95;
    }

    for(let i=0; i<20; i++){

        numeros.push(

            Math.floor(
                Math.random() * (maximo - minimo + 1)
            ) + minimo
        );
    }

    numeros.sort(() => Math.random() - 0.5);

    return numeros;
}


/* ==========================
    CREAR TABLERO
========================== */

function crearTablero(){

    const tablero = document.getElementById("tablero");

    let valores = generarValoresInternos();

    let index = 0;

    for(let fila=0; fila<5; fila++){

        let filaGrid = [];

        for(let col=0; col<4; col++){

            let valor = valores[index];

            const celda = document.createElement("div");

            celda.classList.add("celda");

            celda.dataset.fila = fila;
            celda.dataset.columna = col;

            celda.innerHTML =
                `<span class="numeroInterno">${valor}</span>`;

            tablero.appendChild(celda);

            filaGrid.push({

                valor: valor,
                ocupada: false
            });

            agregarEventosCelda(celda);

            index++;
        }

        grid.push(filaGrid);
    }
}


/* ==========================
    CREAR FICHAS
========================== */

function crearFichas(){

    const contenedor = document.getElementById("fichas");

    // jugador azul
    for(let i=1; i<=10; i++){

        const ficha = document.createElement("div");

        ficha.classList.add("ficha","fichaAzul");

        ficha.id = "azul_" + i;

        ficha.draggable = true;

        ficha.innerText = "●";

        agregarEventosFicha(ficha);

        contenedor.appendChild(ficha);
    }

    // jugador rojo
    for(let i=1; i<=10; i++){

        const ficha = document.createElement("div");

        ficha.classList.add("ficha","fichaRoja");

        ficha.id = "rojo_" + i;

        ficha.draggable = true;

        ficha.innerText = "●";

        agregarEventosFicha(ficha);

        contenedor.appendChild(ficha);
    }
}


/* ==========================
    EVENTOS FICHAS
========================== */

function agregarEventosFicha(ficha){

    ficha.addEventListener("dragstart", function(e){

        e.dataTransfer.setData("id", this.id);

        this.classList.add("dragging");
    });

    ficha.addEventListener("dragend", function(){

        this.classList.remove("dragging");
    });
}


/* ==========================
    EVENTOS CELDA
========================== */

function agregarEventosCelda(celda){

    celda.addEventListener("dragover", function(e){

        e.preventDefault();

        this.classList.add("dragover");
    });


    celda.addEventListener("dragleave", function(){

        this.classList.remove("dragover");
    });


    celda.addEventListener("drop", function(e){

        e.preventDefault();

        this.classList.remove("dragover");

        const id = e.dataTransfer.getData("id");

        const ficha = document.getElementById(id);

        // ya tiene numeroInterno como hijo = 1
        if(this.children.length === 1){

            const fila = parseInt(this.dataset.fila);
            const columna = parseInt(this.dataset.columna);

            const valorInterno = grid[fila][columna].valor;
            const valorFila = valoresFilas[fila];
            const valorColumna = valoresColumnas[columna];

            let puntos =
                valorInterno - (valorFila + valorColumna);

            // jugador azul
            if(ficha.classList.contains("fichaAzul")){

                puntuacionAzul += puntos;

                document.getElementById("puntosAzul")
                    .innerText = puntuacionAzul;
            }

            // jugador rojo
            else{

                puntuacionRojo += puntos;

                document.getElementById("puntosRojo")
                    .innerText = puntuacionRojo;
            }

            this.appendChild(ficha);

            grid[fila][columna].ocupada = true;

            verificarFinJuego();
        }
    });
}


/* ==========================
    FIN DEL JUEGO
========================== */

function verificarFinJuego(){

    const fichasRestantes =
        document.querySelectorAll("#fichas .ficha").length;

    if(fichasRestantes === 0){

        mostrarGanador();
    }
}


/* ==========================
    MOSTRAR GANADOR
========================== */

function mostrarGanador(){

    const ganador =
        document.getElementById("ganador");

    if(puntuacionAzul > puntuacionRojo){

        ganador.innerText =
            "🏆 GANA JUGADOR AZUL";

        ganador.style.color = "#2563eb";
    }

    else if(puntuacionRojo > puntuacionAzul){

        ganador.innerText =
            "🏆 GANA JUGADOR ROJO";

        ganador.style.color = "#e11d48";
    }

    else{

        ganador.innerText =
            "🤝 EMPATE";

        ganador.style.color = "#222";
    }
}