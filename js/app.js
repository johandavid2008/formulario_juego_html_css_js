// JS para la comprobación de datos del formulario de entrada
document.addEventListener('DOMContentLoaded', function(){
// Inicializacion de var, objetos, DOM
const nickInput=document.getElementById("name");
const dificultadInput=document.getElementById("dificultad");
const formInput=document.getElementById("formEntrada");
const error=document.getElementById("error");

//Comprobar si hay algun error de juego.html
if(sessionStorage.getItem('error')!=null)
{
    error.innerText=sessionStorage.getItem('error');
    sessionStorage.removeItem('error');
}

// Funciones de evento
function comprobarForm(event){
    // comprobar cambios
    if(nickInput.value.match(/(?<!\S)[0-9]/))
    {
        console.log("no hay nick");
        nickInput.focus();
        event.preventDefault();
        error.innerText="El campo de de nick no puede comenzar por un numero";
        return false;
    }else if(dificultadInput.value==""){
        console.log("No se a seleccionado la dificultad del juego");
        dificultadInput.focus();
        event.preventDefault();
        return false;
    }
    datosUsuario(nickInput, dificultadInput);
    return true;
}

//Inicio de carga de eventos
formInput.addEventListener('submit',comprobarForm);

//geolocalizacion
datoGeolocalizacion();
});