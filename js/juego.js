getDatosUsuario();

if(!comprobacionDatosUsuario()){
    location="index.html";
}

document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("nickJugador").innerText = nick;

    const tablero = document.getElementById("tablero");
    const contenedorFichas = document.getElementById("fichas");
    const reiniciar = document.getElementById("reiniciar");

    // CREAR 20 CASILLAS (4x5)
    for(let i=0; i<20; i++){

        const celda = document.createElement("div");
        celda.classList.add("celda");
        celda.id = "celda_" + i;

        tablero.appendChild(celda);
    }

    const fichas = document.querySelectorAll(".ficha");
    const celdas = document.querySelectorAll(".celda");

    // EVENTOS FICHAS
    fichas.forEach(function(ficha){

        ficha.addEventListener("dragstart", function(e){

            e.dataTransfer.setData("id", this.id);
            this.classList.add("dragging");

        });

        ficha.addEventListener("dragend", function(){

            this.classList.remove("dragging");

        });

    });

    // EVENTOS CELDAS
    celdas.forEach(function(celda){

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

            // SOLO UNA FICHA POR CELDA
            if(this.children.length === 0){

                this.appendChild(ficha);

            }

        });

    });

    // BOTON REINICIAR
    reiniciar.addEventListener("click", function(){

        fichas.forEach(function(ficha){

            contenedorFichas.appendChild(ficha);

        });

    });

});