import Cl_mVehiculo from "./Cl_mVehiculo.js";

export default class Cl_mAutoMovil extends Cl_mVehiculo{
    private _precioBase:number = 0;
    constructor({placa,color,precioBase}:{placa:string,color:string,precioBase:number}){
        //el Super trae al frente todos los elementos de la clase padre para poder reutilizarlos
        super({placa,color});
        this.precioBase = precioBase;
    }
    set precioBase(precioBase:number){
        this._precioBase = +precioBase;
    }
    get precioBase():number{
        return this._precioBase;
    }
    // la funcio debe de retornar un valor numerico inclusi si la condicion no cumple con los requisitos 
    incremento(): number {
        if (this.color == "R") {
            return this.precioBase * 0.15
        }
        else{
            return 0
        }
    }
    precioFinal(): number {
       return this.precioBase + this.incremento()
    }
    comision(): number {
       return this.precioFinal() * 0.07
    }
    //el toJSON lo que hace es importar elementos nuevos dentro de la clase hija...
    toJSON(){
        return{
            ...super.toJSON(),
            precioBase:this.precioBase,
            precioFinal:this.precioFinal()
        }
    }

}