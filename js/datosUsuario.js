
var nick;
var dificultad;
var geolocalizacionTxt;
/** 
 * Guarda los datos del formulario en sessionStorage
 * @param {HTMLElement} nick - Input del nick
 * @param {HTMLElement} dificultad - Input del dificultad
 */
function datosUsuario(nick, dificultad) {
    sessionStorage.setItem('nick', nick.value);
    sessionStorage.setItem('dificultad', dificultad.value);
    sessionStorage.setItem('geolocalizacionTxt', geolocalizacionTxt); // ← también tenías un bug aquí (getItem en vez de setItem)
}

function getDatosUsuario(){
    nick = sessionStorage.getItem('nick');
    dificultad = sessionStorage.getItem('dificultad');
}

function comprobacionDatosUsuario(){

    if(nick == null || dificultad == null){

        sessionStorage.setItem(
            'error',
            'No se ha rellenado correctamente el formulario'
        );

        return false;
    }

    return true;
}

function datoGeolocalizacion(){
    if(!navigator.geolocation){
        geolocalizacionTxt="El navegador no es compatible con API Geolocation";
    }else{
        navigator.geolocation.getCurrentPosition(
            //Exito
            (position)=>{geolocalizacionTxt='Latitud:'+position.coords.latitude+',longitud:'+position.coords.longitude},
            //Error
            ()=>{geolocalizacionTxt="la geolocalización no se ha podido realizar";}
        )
    }
}
//localStorage
function historicoUsuarios(nick){
    let historicoStorage=localStorage.getItem('historico');
    let historico;
    if(historicoStorage==null){
        historico=[];
    }else{
        historico=JSON.parse(historicoStorage);
    }
    let registroUsuraio={
        nick:nick.value,
        fecha:Date.now()
    }
    historico.push(registroUsuraio)
    localStorage.setItem('historico',JSON.stringify(historico));
}