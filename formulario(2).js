

const datoServicio = document.querySelector('#datoServicio');
const datoMarca = document.querySelector('#datoMarca');
const datoModelo = document.querySelector('#datoModelo');
const datoAño = document.querySelector('#datoAño');

const btnEnviar = document.querySelector('#btnEnviar');

var mensaje;

function enviar (){
    mensaje = `https://api.whatsapp.com/send?phone=593983738769&text=${datoServicio.value}%20${datoMarca.value}%20${datoModelo.value}%20${datoAño.value} `;
btnEnviar.href= mensaje;    
}