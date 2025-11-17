import Cl_vVehiculo from "./Cl_vVehiculo.js";
interface iMoto {
    placa: string,
    color: string,
    modelo: string,

}
export default class Cl_vMoto extends Cl_vVehiculo{
    private stringModelo:HTMLInputElement;
    private divModelo:HTMLElement;
    private btnAceptarMoto:HTMLButtonElement;
    
    constructor(){
        super()
        this.stringModelo = this.crearHTMLInputElement({elementName:"stringModelo"});
        this.divModelo = this.crearHTMLElement({elementName:"divInModelo"});
        this.btnAceptarMoto = this.crearHTMLButtonElement({elementName:"btAceptarMoto",
            onclick: ()=>this.controlador?.procesarMoto({
                placa:this.placa,
                color: this.color,
                modelo:this.modelo,
               
           }),
        })
    }
    get modelo():string{
        return this.stringModelo.value
    }
    show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreTipo: "Moto" });
    this.stringModelo.value = "";
    this.divModelo.hidden = ver === false;
    this.btnAceptarMoto.hidden = ver === false;
  }

}
export{iMoto}
