import Cl_controlador from "./Cl_controlador.js";
import Cl_vAutoMovil from "./Cl_vAutoMovil.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
import Cl_vMoto from "./Cl_vMoto.js";
interface iConse {
    placa: string,
    color: string,
    modelo?: string,
    precioBase?: number,
    incremento?: number,
    comision: number,
    precioFinal?: number;
    totalVenta?: number,
    totalComisionC?: number,
}
export default class Cl_vConseMotor extends Cl_vGeneral {
    private _vAutoMovil: Cl_vAutoMovil;
    private _vMoto: Cl_vMoto;
    private datVehiculos: HTMLElement;
    private lbTotalVentas: HTMLElement;
    private lbComisionesTotales: HTMLElement;
    private lbPorcentajeComisiones: HTMLElement;
    private lbTotalCarros: HTMLElement;
    private lbTotalComisionCMoto: HTMLElement;
    private lbTotalComisionCCarro: HTMLElement;
    private lbTotalMotos: HTMLElement;
    private btnAgregarAutoMovil: HTMLElement;
    private btnAgregarMoto: HTMLElement;
    constructor() {
        super({ formName: "mainForm" });
        this._vAutoMovil = new Cl_vAutoMovil();
        this._vMoto = new Cl_vMoto();
        this.datVehiculos = this.crearHTMLElement({ elementName: "dataConse" });
        this.lbTotalVentas = this.crearHTMLElement({ elementName: "lbTotalVentas" });
        this.lbComisionesTotales = this.crearHTMLElement({ elementName: "lbTotalComisiones" });
        this.lbPorcentajeComisiones = this.crearHTMLElement({ elementName: "lbPorcentajeComisiones" });
        this.lbTotalCarros = this.crearHTMLElement({ elementName: "lbTotalCarros" });
        this.lbTotalComisionCCarro = this.crearHTMLElement({ elementName: "lbTotalComisionCarros" });
        this.lbTotalMotos = this.crearHTMLElement({ elementName: "lbTotalMotos" });
        this.lbTotalComisionCMoto = this.crearHTMLElement({ elementName: "lbTotalComisionMoto" });
        this.btnAgregarAutoMovil = this.crearHTMLButtonElement({
            elementName: "btAgregarAutoMovil",
            onclick: () => {
                this.show({ ver: false });
                this.vAutoMovil.show();
            },
        });
        this.btnAgregarMoto = this.crearHTMLButtonElement({
            elementName: "btAgregarMoto",
            onclick: () => {
                this.show({ ver: false });
                this.vMoto.show();
            },
        });
        this.datVehiculos.innerHTML = "";
        this.vAutoMovil.show({ ver: false });
        this.vMoto.show({ ver: false });
    }
    set controlador(controlador: Cl_controlador) {
        super.controlador = controlador;
        this.vAutoMovil.controlador = controlador;
        this.vMoto.controlador = controlador;

    }
    get vAutoMovil() {
        return this._vAutoMovil;
    }
    get vMoto() {
        return this._vMoto;
    }
    reportarConse({
        datVehiculos,
        porcentajeComision,
        comisionTotal,
        totalVentaConse,
        totalComisionC,
        totalVentaC,
        totalComisionM,
        totalVentaM,
    }: {
        datVehiculos: iConse;
        porcentajeComision: number;
        comisionTotal: number;
        totalVentaConse:number;
        totalComisionC: number;
        totalVentaC: number;
        totalComisionM: number;
        totalVentaM: number;
    }): void {
        this.datVehiculos.innerHTML += `
      <tr>
        <td class="colString">${datVehiculos.placa}</td>
        <td class="colString">${datVehiculos.color}</td>
        <td class="colNumber">${datVehiculos.modelo ? datVehiculos.modelo : "--"}</td>
        <td class="colNumber">${datVehiculos.precioBase}</td>
        <td class="colNumber">${datVehiculos.incremento ? datVehiculos.incremento : "--"}</td>
        <td class="colNumber">${datVehiculos.precioFinal}</td>
        <td class="colNumber">${datVehiculos.comision}</td>
      </tr>
    `;
        this.lbTotalCarros.innerHTML = totalVentaC.toFixed(2);
        this.lbTotalComisionCCarro.innerHTML = totalComisionC.toFixed(2);
        this.lbTotalMotos.innerHTML = totalVentaM.toFixed(2);
        this.lbTotalComisionCMoto.innerHTML = totalComisionM.toFixed(2);
        this.lbTotalVentas.innerHTML = totalVentaConse.toFixed(2);
        this.lbComisionesTotales.innerHTML = comisionTotal.toFixed(2);
        this.lbPorcentajeComisiones.innerHTML = porcentajeComision.toFixed(2);
    }
    show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver });
    if (ver) {
      this.vAutoMovil.show({ ver: false });
      this.vMoto.show({ ver: false });
    }
   }

}