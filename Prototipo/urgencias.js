const chat =
document.getElementById("chat");

const respuesta =
document.getElementById("respuesta");

const errorBox =
document.getElementById("errorBox");

const opciones =
document.getElementById("opciones");



// VARIABLES

let paso = 0;

let datos = {};



// PREGUNTAS

const preguntas = [

"🚑 Bienvenido al sistema TRIAGE. ¿Cuál es su nombre?",

"¿Qué edad tiene?",

"¿Cuál es su nivel de dolor de 1 a 10?",

"¿Presenta dificultad para respirar?",

"¿Presenta sangrado?",

"¿Tiene dolor en el pecho?",

"¿Ha perdido el conocimiento?",

"¿Presenta convulsiones?",

"¿Cuál es su temperatura corporal?",

"¿Cuál es su saturación de oxígeno? (Ejemplo: 95)",

"¿Cuál es su frecuencia cardíaca?"

];



// INICIAR CHAT

agregarBot(preguntas[0]);



// ENTER

respuesta.addEventListener(
"keypress",
function(e){

if(e.key === "Enter"){

e.preventDefault();

enviarRespuesta();

}

});



// ENVIAR

function enviarRespuesta(){

let texto =
respuesta.value.trim();

if(texto === "") return;

limpiarError();

agregarUsuario(texto);

validarPaso(texto);

}



// VALIDACIONES

function validarPaso(texto){

switch(paso){

// NOMBRE

case 0:

let regexNombre =
/^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/;

if(!regexNombre.test(texto)){

mostrarError(
"El nombre no puede contener números"
);

return;

}

datos.nombre = texto;

paso++;

agregarBot(preguntas[1]);

break;



// EDAD

case 1:

if(isNaN(texto)){

mostrarError(
"Edad inválida"
);

return;

}

if(texto < 1 || texto > 120){

mostrarError(
"Edad inválida"
);

return;

}

datos.edad =
parseInt(texto);

paso++;

agregarBot(preguntas[2]);

break;



// DOLOR

case 2:

if(isNaN(texto)){

mostrarError(
"Ingrese un número del 1 al 10"
);

return;

}

if(texto < 1 || texto > 10){

mostrarError(
"Nivel de dolor inválido"
);

return;

}

datos.dolor =
parseInt(texto);

paso++;

agregarPreguntaSiNo(
preguntas[3]
);

break;



// RESPIRACIÓN

case 3:

datos.respiracion =
texto.toLowerCase();

paso++;

agregarPreguntaSiNo(
preguntas[4]
);

break;



// SANGRADO

case 4:

datos.sangrado =
texto.toLowerCase();

paso++;

agregarPreguntaSiNo(
preguntas[5]
);

break;



// PECHO

case 5:

datos.pecho =
texto.toLowerCase();

paso++;

agregarPreguntaSiNo(
preguntas[6]
);

break;



// CONOCIMIENTO

case 6:

datos.conocimiento =
texto.toLowerCase();

paso++;

agregarPreguntaSiNo(
preguntas[7]
);

break;



// CONVULSIONES

case 7:

datos.convulsiones =
texto.toLowerCase();

paso++;

agregarBot(preguntas[8]);

break;



// TEMPERATURA

case 8:

if(isNaN(texto)){

mostrarError(
"Temperatura inválida"
);

return;

}

datos.temperatura =
parseFloat(texto);

paso++;

agregarBot(preguntas[9]);

break;



// SATURACIÓN

case 9:

if(isNaN(texto)){

mostrarError(
"Saturación inválida"
);

return;

}

datos.saturacion =
parseInt(texto);

paso++;

agregarBot(preguntas[10]);

break;



// FRECUENCIA

case 10:

if(isNaN(texto)){

mostrarError(
"Frecuencia cardíaca inválida"
);

return;

}

datos.frecuencia =
parseInt(texto);

calcularTriage();

break;

}

respuesta.value = "";

}



// BOTONES SI/NO

function agregarPreguntaSiNo(texto){

agregarBot(texto);

opciones.classList.remove("d-none");

opciones.innerHTML = `

<button class="btn btn-outline-danger w-100"
onclick="seleccionarOpcion('sí')">

Sí

</button>

<button class="btn btn-outline-secondary w-100"
onclick="seleccionarOpcion('no')">

No

</button>

`;

}



// OPCIÓN

function seleccionarOpcion(valor){

agregarUsuario(valor);

opciones.classList.add("d-none");

validarPaso(valor);

}



// TRIAGE

function calcularTriage(){

let prioridad = "";
let mensaje = "";
let tiempo = "";



// PRIORIDAD ALTA

if(

datos.saturacion < 90 ||

datos.dolor >= 9 ||

datos.respiracion === "sí" ||

datos.sangrado === "sí" ||

datos.pecho === "sí" ||

datos.conocimiento === "sí" ||

datos.convulsiones === "sí" ||

datos.frecuencia > 130 ||

datos.temperatura >= 40

){

prioridad = "alta";

mensaje = "Atención inmediata";

tiempo = "0 - 5 minutos";

}



// PRIORIDAD MEDIA

else if(

datos.dolor >= 5 ||

datos.edad > 75 ||

datos.edad < 5 ||

datos.saturacion < 95 ||

datos.temperatura >= 38

){

prioridad = "media";

mensaje = "Atención en breve";

tiempo = "15 - 30 minutos";

}



// PRIORIDAD BAJA

else{

prioridad = "baja";

mensaje = "Espere turno normal";

tiempo = "60 - 120 minutos";

}



// GUARDAR DATOS

localStorage.setItem(
"prioridad",
prioridad
);

localStorage.setItem(
"mensaje",
mensaje
);

localStorage.setItem(
"tiempo",
tiempo
);



// REDIRECCIÓN

window.location.href =
"resultadoUrgencias.html";

}



// MENSAJES

function agregarBot(texto){

let div =
document.createElement("div");

div.classList.add("bot");

div.innerText = texto;

chat.appendChild(div);

bajarChat();

}



function agregarUsuario(texto){

let div =
document.createElement("div");

div.classList.add("user");

div.innerText = texto;

chat.appendChild(div);

bajarChat();

}



// BAJAR CHAT

function bajarChat(){

setTimeout(() => {

chat.scrollTop =
chat.scrollHeight;

}, 100);

}



// ERRORES

function mostrarError(texto){

errorBox.innerHTML = `

<div class="alert alert-danger">

${texto}

</div>

`;

}



function limpiarError(){

errorBox.innerHTML = "";

}