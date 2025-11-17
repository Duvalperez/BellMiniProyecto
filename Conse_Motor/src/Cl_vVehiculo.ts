import Cl_vGeneral from "./Cl_vGeneral.js";

export default class Cl_vVehiculo extends Cl_vGeneral{
    private stringPlaca:HTMLInputElement;
    private stringColor:HTMLInputElement;
    private tipoId:HTMLElement;
    private btnCancelar:HTMLButtonElement;

    constructor(){
        super({formName:"conseForm"});
        this.stringPlaca = this.crearHTMLInputElement({elementName:"inPlaca"});
        this.stringColor = this.crearHTMLInputElement({elementName:"inColor"});
        this.tipoId = this.crearHTMLElement({elementName:"lblTipo"});
        this.btnCancelar = this.crearHTMLButtonElement({elementName:"btCancelar",
            onclick: () => {
        this.show({ ver: false });
        this.controlador?.vista.show();
      },
        });

    }
    get placa():string{
        return this.stringPlaca.value;
    }
    get color():string{
        return this.stringColor.value;
    }
      show({
    ver = true,
    nombreTipo = "",
  }: {
    ver?: boolean;
    nombreTipo?: string;
  }): void {
    super.show({ ver });
    this.tipoId.innerHTML = nombreTipo;
    this.stringPlaca.value = "";
    this.stringColor.value = "";
    this.stringPlaca.focus();
  }
}