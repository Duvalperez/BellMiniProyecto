import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vVehiculo extends Cl_vGeneral {
    constructor() {
        super({ formName: "conseForm" });
        this.stringPlaca = this.crearHTMLInputElement({ elementName: "inPlaca" });
        this.stringColor = this.crearHTMLInputElement({ elementName: "inColor" });
        this.tipoId = this.crearHTMLElement({ elementName: "lblTipo" });
        this.btnCancelar = this.crearHTMLButtonElement({ elementName: "btCancelar",
            onclick: () => {
                var _a;
                this.show({ ver: false });
                (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.vista.show();
            },
        });
    }
    get placa() {
        return this.stringPlaca.value;
    }
    get color() {
        return this.stringColor.value;
    }
    show({ ver = true, nombreTipo = "", }) {
        super.show({ ver });
        this.tipoId.innerHTML = nombreTipo;
        this.stringPlaca.value = "";
        this.stringColor.value = "";
        this.stringPlaca.focus();
    }
}
