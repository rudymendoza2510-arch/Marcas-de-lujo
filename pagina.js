function validarAcceso() {
//Capturamos los valores de los inputs
    const user = document.getElementById('usuario').value;
    const pass = document.getElementById('password').value;
    const mensaje = document.getElementById('mensaje-error');

//Definimos los requerimientos (valores correctos)
const usuarioCorrecto = "Lujo";
const passwordCorrecto = "1218";


//Comparacion logica
if(user === usuarioCorrecto && pass === passwordCorrecto) {
//si es correcto, ocultamos el login y mostramos la bienvenida
    window.location.href="inicio.html";
}
 else {
    mensaje.innerText = "usuario o contraseña incorrectos. Intenta de nuevo";
}
}