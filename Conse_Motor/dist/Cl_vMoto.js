import Cl_vVehiculo from "./Cl_vVehiculo.js";
export default class Cl_vMoto extends Cl_vVehiculo {
    constructor() {
        super();
        this.stringModelo = this.crearHTMLInputElement({ elementName: "stringModelo" });
        this.divModelo = this.crearHTMLElement({ elementName: "divInModelo" });
        this.btnAceptarMoto = this.crearHTMLButtonElement({ elementName: "btAceptarMoto",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarMoto({
                    placa: this.placa,
                    color: this.color,
                    modelo: this.modelo,
                });
            },
        });
    }
    get modelo() {
        return this.stringModelo.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Moto" });
        this.stringModelo.value = "";
        this.divModelo.hidden = ver === false;
        this.btnAceptarMoto.hidden = ver === false;
    }
}
