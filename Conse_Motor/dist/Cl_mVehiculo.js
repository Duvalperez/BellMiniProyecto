//se crean todos los elementos de la clase padre
export default class Cl_mVehiculo {
    constructor({ placa, color }) {
        this._placa = "";
        this._color = "";
        this.placa = placa;
        this.color = color;
    }
    set placa(placa) {
        this._placa = placa;
    }
    get placa() {
        return this._placa;
    }
    set color(color) {
        this._color = color;
    }
    get color() {
        return this._color;
    }
    incremento() {
        return 0;
    }
    precioFinal() {
        return 0;
    }
    comision() {
        return 0;
    }
    toJSON() {
        return {
            placa: this.placa,
            color: this.color,
            incremento: this.incremento(),
            comision: this.comision()
        };
    }
}
