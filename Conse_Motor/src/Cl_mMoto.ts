import Cl_mVehiculo from "./Cl_mVehiculo.js";

export default class Cl_mMoto extends Cl_mVehiculo{
    private _modelo:string = "";
    constructor({placa,color,modelo}:{placa:string;color:string;modelo:string}){
        super({placa,color});
        this.modelo = modelo;
    }
    set modelo(modelo:string){
        this._modelo = modelo;
    }
    get modelo():string{
        return this._modelo
    }
    precioBase():number{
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
                return 0
                break;
        }
    }
    incremento(): number {
        if (this.color == "R") {
           return this.precioBase() * 0.15
            
        }
        else{
            return 0;
        }
    }
    precioFinal(): number {
        return this.precioBase() + this.incremento()
    }
    comision(): number {
        return this.precioFinal() * 0.05
    }
    toJSON(){
        return{
            ...super.toJSON(),
            modelo:this.modelo,
            precioBase:this.precioBase(),
            precioFinal:this.precioFinal(),
        }
    }
}