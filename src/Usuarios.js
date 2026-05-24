// Usamos Partial<Usuario> para que todas las propiedades de Usuario sean opcionales
function actualizarUsuario(usuarioOriginal, cambios) {
    // Combinamos el objeto original con los cambios usando el operador spread
    return { ...usuarioOriginal, ...cambios };
}
// Ejemplo de uso:
const user = { id: 1, nombre: "Ana", correo: "ana@correo.com" };
// Solo pasamos el correo, lo cual es válido gracias a Partial<T>
const userActualizado = actualizarUsuario(user, { correo: "nuevo_ana@correo.com" });
export {};
//# sourceMappingURL=Usuarios.js.map