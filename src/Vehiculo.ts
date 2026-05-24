
/*
Enunciado: Define una interfaz en TypeScript llamada Vehiculo con las propiedades marca: string y modelo: string. 
Luego, crea una clase llamada Coche que implemente dicha interfaz. 
La clase debe tener una propiedad privada velocidad: number inicializada en 0 
en su constructor y un método público acelerar(incremento: number):
void que aumente la velocidad. 
*/
export interface  Vehiculo {
    marca: string;
    modelo: string;
}