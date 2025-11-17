import Cl_vVehiculo from "./Cl_vVehiculo.js";
export default class Cl_vAutoMovil extends Cl_vVehiculo {
    constructor() {
        super();
        this.floatPrecioBase = this.crearHTMLInputElement({ elementName: "floatPrecioBase" });
        this.divAutoMovil = this.crearHTMLElement({ elementName: "divPrecioBase" });
        this.btnAutoMovil = this.crearHTMLButtonElement({
            elementName: "btAceptarVehiculo",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarAutoMovil({
                    placa: this.placa,
                    color: this.color,
                    precioBase: this.precioBase,
                });
            },
        });
    }
    get precioBase() {
        return +this.floatPrecioBase.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "AutoMovil" });
        this.floatPrecioBase.value = "";
        this.divAutoMovil.hidden = ver === false;
        this.btnAutoMovil.hidden = ver === false;
    }
}
