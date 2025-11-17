import Cl_vVehiculo from "./Cl_vVehiculo.js";
interface iAutoMovil {
    placa: string,
    color: string,
    precioBase: number,


}
export default class Cl_vAutoMovil extends Cl_vVehiculo {
    private floatPrecioBase: HTMLInputElement;
    private divAutoMovil: HTMLElement;
    private btnAutoMovil: HTMLButtonElement;

    constructor() {
        super()
        this.floatPrecioBase = this.crearHTMLInputElement({ elementName: "floatPrecioBase" })
        this.divAutoMovil = this.crearHTMLElement({ elementName: "divPrecioBase" });
        this.btnAutoMovil = this.crearHTMLButtonElement({
            elementName: "btAceptarVehiculo",
            onclick: () => this.controlador?.procesarAutoMovil({
                placa: this.placa,
                color: this.color,
                precioBase: this.precioBase,
            }),
        });


    }
    get precioBase(): number {
        return +this.floatPrecioBase.value
    }
    show({ ver = true }: { ver?: boolean } = { ver: true }) {
        super.show({ ver, nombreTipo: "AutoMovil" });
        this.floatPrecioBase.value = "";
        this.divAutoMovil.hidden = ver === false;
        this.btnAutoMovil.hidden = ver === false;
    }
}
export{iAutoMovil}