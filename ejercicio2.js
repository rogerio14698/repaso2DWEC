/*
Enunciado: Tienes una estructura HTML donde hay un elemento contenedor (<div id="padre">) 
y dentro de él un botón (<button id="hijo">). Configura mediante el modelo W3C un evento de click para ambos elementos. 
Asegúrate de que al hacer click exclusivamente en el botón (#hijo), el evento no se propague hacia el elemento #padre
 */

// Ejercicio 2: Eventos en JavaScript (Tema 5)
document.getElementById('hijo').addEventListener('click', function (event) {
    // Evento click
    console.log('Evento click');
});
document.getElementById('padre').addEventListener('click', function (event) {
    // Evento click
    console.log('Evento click');
});

// Ejercicio 2: Eventos en JavaScript (Tema 5)
document.getElementById('hijo').addEventListener('click', function (event) {
    // Evento click
    console.log('Evento click');
}, false);
document.getElementById('padre').addEventListener('click', function (event) {
    event.stopPropagation();
    console.log('Evento click (no se propaga)');
}, false);
