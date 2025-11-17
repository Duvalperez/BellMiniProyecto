//se crean todos los elementos de la clase padre
export default class Cl_mVehiculo{
    public _placa:string = "";
    public _color:string = "";
    constructor({placa,color}:{placa:string;color:string}){
       this.placa = placa;
       this.color = color; 
    }
    set placa(placa:string){
        this._placa  = placa;
    }
    get placa():string{
        return this._placa;
    }
    set color(color:string){
        this._color = color;
    }
    get color():string{
        return this._color;
    }
    incremento():number{
        return 0;
    }
    precioFinal():number{
        return 0;
    }
    comision():number{
        return 0;
    }
    toJSON(){
            return{
                placa:this.placa,
                color:this.color,
                incremento:this.incremento(),
                comision:this.comision()
            }
    }
}