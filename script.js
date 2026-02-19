// Arreglo global para almacenar los números procesados con éxito
let numerosEvaluados = [];

/**
 * Función encargada exclusivamente de la lógica de categorización.
 * Separa la "decisión" de la "visualización".
 */
function evaluarNumero(numero) {
    // Caso: Menor a 0
    if (numero < 0) {
        return { mensaje: "Número negativo", color: "red" };
    } 
    // Caso: Entre 0 y 10 (inclusive)
    else if (numero >= 0 && numero <= 10) {
        return { mensaje: "Número pequeño", color: "blue" };
    } 
    // Caso: Entre 11 y 50 (inclusive)
    else if (numero >= 11 && numero <= 50) {
        return { mensaje: "Número mediano", color: "orange" };
    } 
    // Caso: Mayor a 50 (pero menor o igual a 1000, validado antes)
    else {
        return { mensaje: "Número grande", color: "green" };
    }
}

// Evento principal al hacer clic en "Evaluar"
document.getElementById("btnEvaluar").addEventListener("click", function() {
    // 1. Captura de elementos del DOM y limpieza de espacios en blanco
    const input = document.getElementById("numeroInput").value.trim();
    const resultado = document.getElementById("resultado");
    const historial = document.getElementById("historial");
    const contador = document.getElementById("contador");
    const mayorNumero = document.getElementById("mayorNumero");

    // --- SECCIÓN DE VALIDACIONES ---

    // A. Validación: Campo vacío
    if (input === "") {
        resultado.textContent = "Por favor ingresa un número";
        resultado.style.color = "black";
        return; // Detiene la ejecución
    }

    // B. Validación: No es un número (isNaN)
    if (isNaN(input)) {
        resultado.textContent = "Entrada no válida";
        resultado.style.color = "black";
        return;
    }

    // Convertimos el string a un número real para cálculos
    const numero = Number(input);

    // C. Validación: Límite superior (1000)
    if (numero > 1000) {
        resultado.textContent = "Número demasiado alto";
        resultado.style.color = "purple";
        return;
    }

    // --- SECCIÓN DE PROCESAMIENTO ---

    // Ejecutamos la función de evaluación y obtenemos el objeto de respuesta
    const evaluacion = evaluarNumero(numero);

    // Mostramos el resultado visual
    resultado.textContent = evaluacion.mensaje;
    resultado.style.color = evaluacion.color;

    // Actualizamos el estado (Arreglo)
    numerosEvaluados.push(numero);

    // --- ACTUALIZACIÓN DE INTERFAZ ---

    // Creamos un nuevo elemento de lista para el historial
    const li = document.createElement("li");
    li.textContent = `Evaluado: ${numero}`;
    historial.appendChild(li);

    // Actualizamos el contador de intentos
    contador.textContent = `Cantidad de números evaluados: ${numerosEvaluados.length}`;

    // Calculamos el máximo usando el operador 'spread' (...)
    const maximo = Math.max(...numerosEvaluados);
    mayorNumero.textContent = `Número mayor ingresado: ${maximo}`;
});

// Evento para reiniciar la aplicación
document.getElementById("btnLimpiar").addEventListener("click", function() {
    // Limpiamos los valores de los elementos
    document.getElementById("numeroInput").value = "";
    document.getElementById("resultado").textContent = "";
    document.getElementById("historial").innerHTML = "";
    document.getElementById("contador").textContent = "";
    document.getElementById("mayorNumero").textContent = "";

    // Reiniciamos el arreglo para que el historial empiece de cero
    numerosEvaluados = [];
});