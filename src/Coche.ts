import { Vehiculo } from "./Vehiculo";

export class Coche implements Vehiculo {

    public velocidad: number = 0;
    public marca: string;
    public modelo: string;

    constructor(marca: string, modelo: string) {
        this.marca = marca;
        this.modelo = modelo;
    }

    public acelerar(incremento: number): void {
        this.velocidad += incremento;
    }
    

}