/*
Enunciado: Escribe una función en JavaScript llamada agregarElementoLista(texto) que cree dinámicamente un elemento de lista (<li>), 
le inserte un nodo de texto con el valor del argumento recibido y, finalmente, 
lo anide dentro de una lista desordenada existente en el HTML con el id miLista.
*/

const btn_evento = document.getElementById('agregar');

btn_evento.addEventListener('click', function (event) {
    const lista = document.getElementById('milista');
    const texto = document.getElementById('lista').value;

    // Creamos el elemento
    const li = document.createElement('li');
    li.innerText = texto;
    lista.appendChild(li);

    // Borramos el input
    document.getElementById('lista').value = '';

});

//Ahora la funcion solo se encarga de agregar el elemento
function agregarElementoLista(texto) {
    const lista = document.getElementById('milista');
    const li = document.createElement('li');
    li.innerText = texto;
    lista.appendChild(li);
}





