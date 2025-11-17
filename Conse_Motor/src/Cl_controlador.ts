import Cl_mAutoMovil from "./Cl_mAutoMovil.js";
import Cl_mConseMotor from "./Cl_mConseMotor.js";
import Cl_mMoto from "./Cl_mMoto.js";
import Cl_mVehiculo from "./Cl_mVehiculo.js";
import { iAutoMovil } from "./Cl_vAutoMovil.js";
import Cl_vConseMotor from "./Cl_vConseMotor.js";
import { iMoto } from "./Cl_vMoto.js";

export default class Cl_controlador{
    public modelo: Cl_mConseMotor;
    public vista:Cl_vConseMotor;

    constructor(modelo:Cl_mConseMotor,vista:Cl_vConseMotor){
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarAutoMovil(data: iAutoMovil){
        const mAutoMovil = new Cl_mAutoMovil({
            placa: data.placa,
            color:data.color,
            precioBase:data.precioBase,
        });
        this.modelo.procesarVehiculo(mAutoMovil);
        this.reportarVehiculo({mVehiculo:mAutoMovil})
    }
    procesarMoto(data:iMoto){
        const mMoto = new Cl_mMoto({
            placa: data.placa,
            color:data.color,
            modelo:data.modelo  ,
        });
        this.modelo.procesarVehiculo(mMoto);
        this.reportarVehiculo({mVehiculo:mMoto})
    }
    reportarVehiculo({ mVehiculo }: { mVehiculo: Cl_mVehiculo }) {
        this.vista.reportarConse({
            datVehiculos: mVehiculo.toJSON(),
            totalComisionC: this.modelo.comisionTotalAuto(),
            totalComisionM:this.modelo.comisionTotalMoto(),
            totalVentaC: this.modelo.precioFinalAuto(),
            totalVentaM:this.modelo.precioFinalMoto(),
            totalVentaConse: this.modelo.montoTotalVentas(),
            comisionTotal: this.modelo.comisionTotales(),
            porcentajeComision: this.modelo.porcentajeComision(),

        });
        this.vista.show(); // Vuelve a la vista principal después de procesar
    }
}