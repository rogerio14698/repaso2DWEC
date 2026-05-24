export class Coche {
    velocidad = 0;
    marca;
    modelo;
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
    acelerar(incremento) {
        this.velocidad += incremento;
    }
}
//# sourceMappingURL=Coche.js.map