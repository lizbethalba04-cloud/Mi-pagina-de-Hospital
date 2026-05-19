const chat =
document.getElementById("chat");

const respuesta =
document.getElementById("respuesta");

const errorBox =
document.getElementById("errorBox");

const prioridadOpciones =
document.getElementById("prioridadOpciones");



let paso = 0;

let datos = {};



const preguntas = [

"👋 Cordial saludo, ¿en qué te puedo ayudar?",

"¿Cuál es su nombre completo?",

"Ingrese su cédula",

"Ingrese código de cita",

"Ingrese su edad",

"¿Tiene prioridad médica? (Sí o No)"

];



agregarBot(preguntas[0]);



respuesta.addEventListener(
"keypress",
function(e){

if(e.key === "Enter"){

e.preventDefault();

enviarRespuesta();

}

});



function enviarRespuesta(){

let texto =
respuesta.value.trim();

if(texto === "") return;

limpiarError();

agregarUsuario(texto);

validarPaso(texto);

}



function validarPaso(texto){

switch(paso){

case 0:

paso++;

agregarBot(preguntas[1]);

break;



case 1:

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

agregarBot(preguntas[2]);

break;



case 2:

if(isNaN(texto)){

mostrarError(
"La cédula solo debe contener números"
);

return;

}

datos.cedula = texto;

paso++;

agregarBot(preguntas[3]);

break;



case 3:

const codigosValidos = [
"1234",
"5678",
"9010",
"4567",
"1765",
"1278",
"1789"
];

if(
!codigosValidos.includes(texto)
){

window.location.href =
"error.html";

return;

}

datos.codigo = texto;

paso++;

agregarBot(preguntas[4]);

break;



case 4:

if(isNaN(texto)){

mostrarError(
"Edad inválida"
);

return;

}

datos.edad = texto;

paso++;

agregarBot(preguntas[5]);

break;



case 5:

texto =
texto.toLowerCase();

if(
texto !== "si" &&
texto !== "sí" &&
texto !== "no"
){

mostrarError(
"Responda Sí o No"
);

return;

}

datos.prioridad = texto;

if(
texto === "si" ||
texto === "sí"
){

agregarBot(
"Seleccione el tipo de prioridad"
);

prioridadOpciones
.classList.remove("d-none");

}else{

guardarCitaNormal();

}

break;

}

respuesta.value = "";

}



function seleccionarPrioridad(tipo){

datos.tipoPrioridad = tipo;

agregarUsuario(tipo);

prioridadOpciones
.classList.add("d-none");

guardarCitaPrioritaria();

}



function guardarCitaPrioritaria(){

localStorage.setItem(
"fecha",
"Mañana"
);

localStorage.setItem(
"hora",
"08:00 AM"
);

localStorage.setItem(
"prioridad",
datos.tipoPrioridad
);

window.location.href =
"resultado.html";

}



function guardarCitaNormal(){

localStorage.setItem(
"fecha",
"25 Mayo 2026"
);

localStorage.setItem(
"hora",
"03:00 PM"
);

localStorage.setItem(
"prioridad",
"No prioritaria"
);

window.location.href =
"resultado.html";

}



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



function bajarChat(){

setTimeout(() => {

chat.scrollTop =
chat.scrollHeight;

}, 100);

}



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