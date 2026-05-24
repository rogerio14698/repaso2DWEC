
/*
Enunciado: Tienes una interfaz llamada Usuario con campos obligatorios (id, nombre, correo). Crea una función genérica llamada actualizarUsuario que reciba el objeto usuario original y un segundo parámetro con los campos modificados. El segundo parámetro debe permitir pasar solo algunas de las propiedades de Usuario utilizando un Utility Type.
TypeScript
interface Usuario {
    id: number;
    nombre: string;
    correo: string;
}
// Usamos Partial<Usuario> para que todas las propiedades de Usuario sean opcionales
function actualizarUsuario(usuarioOriginal: Usuario, cambios: Partial<Usuario>): Usuario {
    // Combinamos el objeto original con los cambios usando el operador spread
    return { ...usuarioOriginal, ...cambios };
}
// Ejemplo de uso:
const user: Usuario = { id: 1, nombre: "Ana", correo: "ana@correo.com" };
// Solo pasamos el correo, lo cual es válido gracias a Partial<T>
const userActualizado = actualizarUsuario(user, { correo: "nuevo_ana@correo.com" });

*/
interface Usuario {
    id: number;
    nombre: string;
    correo: string;
}

// Usamos Partial<Usuario> para que todas las propiedades de Usuario sean opcionales
function actualizarUsuario(usuarioOriginal: Usuario, cambios: Partial<Usuario>): Usuario {
    // Combinamos el objeto original con los cambios usando el operador spread
    return { ...usuarioOriginal, ...cambios };
}

// Ejemplo de uso:
const user: Usuario = { id: 1, nombre: "Ana", correo: "ana@correo.com" };
// Solo pasamos el correo, lo cual es válido gracias a Partial<T>
const userActualizado = actualizarUsuario(user, { correo: "nuevo_ana@correo.com" });

