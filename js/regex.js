
//Mis elementos
const inputCampoexpresion = document.querySelector("#campoExpresion");
const inputCampobanderas = document.querySelector("#campoBanderas");
const selectorVariable = document.querySelector("#selectorEjemplo");

const botonBuscar  = document.querySelector("#botonBuscar");
const campoTexto = document.querySelector("#campoTexto");
const resultadoBusqueda = document.querySelector("#resultadoBusqueda");
const listaCoincidencias = document.querySelector("#listaCoincidencias");
const botonLimpiar = document.querySelector("#botonLimpiar");

//Ejemplos de las expresiones
const ejemplos = {
telefono: {
expresion: /^(\+?503[-\s]?)?[267]\d{3}[-\s]?\d{4}$/,
descripcion: "Teléfono de El Salvador: 8 dígitos que empiezan con 2, 6 o 7. El código 503 es opcional."
},
correo: {
expresion: /^[\w.-]+@[\w-]+(\.[\w-]+)+$/,
descripcion: "Correo con formato usuario@dominio.com"
},
dui: {
expresion: /^\d{8}-\d$/,
descripcion: "DUI: 8 dígitos, un guion y 1 dígito."
},
clave: {
expresion: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
descripcion: "Contraseña de mínimo 8 caracteres con mayúscula, minúscula y número."
}
};

const parrafoDescripcion = document.querySelector("#descripcionEjemplo");


selectorVariable.addEventListener("change", function () {
    const clave = selectorVariable.value;

    if (clave === "") {
        ponerBloqueo(true, true, true);
        inputCampoexpresion.readOnly = true;
        inputCampoexpresion.value = "";
        inputCampobanderas.value = "";
        parrafoDescripcion.textContent = "";
        return;
    }

    if (clave === "libre") {
        ponerBloqueo(false, false, false);
        inputCampoexpresion.readOnly = false;
        inputCampoexpresion.value = "";
        inputCampobanderas.value = "";
        parrafoDescripcion.textContent = "Sandbox: escribe tu propia expresión regular y tus banderas.";
        return;
    }

    ponerBloqueo(true, false, false);
    inputCampoexpresion.readOnly = true;
    inputCampoexpresion.value = ejemplos[clave].expresion.source;
    inputCampobanderas.value = ejemplos[clave].expresion.flags;
    parrafoDescripcion.textContent = ejemplos[clave].descripcion;
});

console.log(ejemplos.correo.descripcion)
console.log(ejemplos.telefono.expresion)


botonBuscar.addEventListener("click", function(){
   listaCoincidencias.innerHTML = "";
   
   
   
    if (inputCampoexpresion.value === ""){
        resultadoBusqueda.textContent = "Escribe o elige una expresión regular";
        resultadoBusqueda.className = "resultado incorrecto";
        return;
    }

    try {
        let banderas = inputCampobanderas.value;
        if (!banderas.includes("g")){
            banderas += "g";
        }
    

    const patron = new RegExp(inputCampoexpresion.value, banderas)
    const coincidencias = campoTexto.value.match(patron);

    if (coincidencias === null){
        resultadoBusqueda.textContent = "No se encontraron coincidencias"
        resultadoBusqueda.className="resultado incorrecto";
    }else{
        resultadoBusqueda.textContent = "Coincidencias encontradas: "
        resultadoBusqueda.className="resultado correcto";

        coincidencias.forEach(function (coincidencia){
            const elemento = document.createElement("li")
            elemento.textContent = coincidencia;
            listaCoincidencias.appendChild(elemento);
        })
    }
    }catch (error){
        resultadoBusqueda.textContent = "La expresión o las banderas no son válidas"
        resultadoBusqueda.className = "resultado incorrecto";
    }
});


botonLimpiar.addEventListener("click", function (){
    selectorVariable.value = "";
    inputCampoexpresion.value = "";
    inputCampobanderas.value = "";
    campoTexto.value = "";
    parrafoDescripcion.textContent ="";
    resultadoBusqueda.textContent = "";
    resultadoBusqueda.className = "resultado";
    listaCoincidencias.innerHTML = "";
    ponerBloqueo(true, true, true);
});

function ponerBloqueo(expresion, banderas, texto) {
    inputCampoexpresion.readOnly = expresion;
    inputCampobanderas.readOnly = banderas;
    campoTexto.readOnly = texto;
}