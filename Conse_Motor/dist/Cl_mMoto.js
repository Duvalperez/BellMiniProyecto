import Cl_mVehiculo from "./Cl_mVehiculo.js";
export default class Cl_mMoto extends Cl_mVehiculo {
    constructor({ placa, color, modelo }) {
        super({ placa, color });
        this._modelo = "";
        this.modelo = modelo;
    }
    set modelo(modelo) {
        this._modelo = modelo;
    }
    get modelo() {
        return this._modelo;
    }
    precioBase() {
        switch (this.modelo) {
            case "P":
                return 400;
                break;
            case "T":
                return 500;
                break;
            case "D":
                return 600;
                break;
            default:
                return 0;
                break;
        }
    }
    incremento() {
        if (this.color == "R") {
            return this.precioBase() * 0.15;
        }
        else {
            return 0;
        }
    }
    precioFinal() {
        return this.precioBase() + this.incremento();
    }
    comision() {
        return this.precioFinal() * 0.05;
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { modelo: this.modelo, precioBase: this.precioBase(), precioFinal: this.precioFinal() });
    }
}
