/*
Ejercicio 1: Validación de Formulario con RegExp (Tema 5)
Enunciado: Crea un script en JavaScript que intercepte el envío de un formulario con id miFormulario. El formulario contiene un input de texto para el código postal (id="cp"). Debes validar mediante una expresión regular que el código postal introducido tenga exactamente 5 dígitos numéricos. Si no es correcto, cancela el envío del formulario y muestra un mensaje de alerta.
JavaScript
document.getElementById('miFormulario').addEventListener('submit', function(event) {
    const cpInput = document.getElementById('cp').value;
    // Expresión regular: ^ (inicio), \d{5} (cinco dígitos), $ (fin)
    const regexCP = /^\d{5}$/;

    if (!regexCP.test(cpInput)) {
        // Cancelamos la acción por defecto del envío
        event.preventDefault();
        alert('Error: El código postal debe estar formado por exactamente 5 números.');
    }
});
*/

// Ejercicio 1: Validación de Formulario con RegExp (Tema 5)
document.getElementById('miFormulario').addEventListener('submit', function (event) {
    const cpInput = document.getElementById('cp').value;
    // Expresión regular: ^ (inicio), \d{5} (cinco dígitos), $ (fin)
    const regexCP = /^\d{5}$/;
    if (!regexCP.test(cpInput)) {
        // Cancelamos la acción por defecto del envío
        event.preventDefault();
        alert('Error: El código postal debe estar formado por exactamente 5 números.');
    }
});


