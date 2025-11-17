import Cl_mAutoMovil from "./Cl_mAutoMovil.js";
import Cl_mMoto from "./Cl_mMoto.js";
export default class Cl_mConseMotor {
    constructor() {
        this._acmPrecioFinalAuto = 0;
        this._acmComisionesAuto = 0;
        this._acmPrecioFinalMoto = 0;
        this._acmComisionesMoto = 0;
    }
    procesarVehiculo(mVehiculo) {
        if (mVehiculo instanceof Cl_mAutoMovil) {
            this._acmPrecioFinalAuto += mVehiculo.precioFinal();
            this._acmComisionesAuto += mVehiculo.comision();
        }
        else if (mVehiculo instanceof Cl_mMoto) {
            this._acmPrecioFinalMoto += mVehiculo.precioFinal();
            this._acmComisionesMoto += mVehiculo.comision();
        }
    }
    precioFinalAuto() {
        return this._acmPrecioFinalAuto;
    }
    precioFinalMoto() {
        return this._acmPrecioFinalMoto;
    }
    comisionTotalAuto() {
        return this._acmComisionesAuto;
    }
    comisionTotalMoto() {
        return this._acmComisionesMoto;
    }
    montoTotalVentas() {
        return this._acmPrecioFinalAuto + this._acmPrecioFinalMoto;
    }
    comisionTotales() {
        return this._acmComisionesMoto + this._acmComisionesAuto;
    }
    porcentajeComision() {
        return this.comisionTotales() / this.montoTotalVentas() * 100;
    }
}
