import Cl_mVehiculo from "./Cl_mVehiculo.js";
export default class Cl_mAutoMovil extends Cl_mVehiculo {
    constructor({ placa, color, precioBase }) {
        //el Super trae al frente todos los elementos de la clase padre para poder reutilizarlos
        super({ placa, color });
        this._precioBase = 0;
        this.precioBase = precioBase;
    }
    set precioBase(precioBase) {
        this._precioBase = +precioBase;
    }
    get precioBase() {
        return this._precioBase;
    }
    // la funcio debe de retornar un valor numerico inclusi si la condicion no cumple con los requisitos 
    incremento() {
        if (this.color == "R") {
            return this.precioBase * 0.15;
        }
        else {
            return 0;
        }
    }
    precioFinal() {
        return this.precioBase + this.incremento();
    }
    comision() {
        return this.precioFinal() * 0.07;
    }
    //el toJSON lo que hace es importar elementos nuevos dentro de la clase hija...
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { precioBase: this.precioBase, precioFinal: this.precioFinal() });
    }
}
