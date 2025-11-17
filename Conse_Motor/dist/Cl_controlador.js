import Cl_mAutoMovil from "./Cl_mAutoMovil.js";
import Cl_mMoto from "./Cl_mMoto.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarAutoMovil(data) {
        const mAutoMovil = new Cl_mAutoMovil({
            placa: data.placa,
            color: data.color,
            precioBase: data.precioBase,
        });
        this.modelo.procesarVehiculo(mAutoMovil);
        this.reportarVehiculo({ mVehiculo: mAutoMovil });
    }
    procesarMoto(data) {
        const mMoto = new Cl_mMoto({
            placa: data.placa,
            color: data.color,
            modelo: data.modelo,
        });
        this.modelo.procesarVehiculo(mMoto);
        this.reportarVehiculo({ mVehiculo: mMoto });
    }
    reportarVehiculo({ mVehiculo }) {
        this.vista.reportarConse({
            datVehiculos: mVehiculo.toJSON(),
            totalComisionC: this.modelo.comisionTotalAuto(),
            totalComisionM: this.modelo.comisionTotalMoto(),
            totalVentaC: this.modelo.precioFinalAuto(),
            totalVentaM: this.modelo.precioFinalMoto(),
            totalVentaConse: this.modelo.montoTotalVentas(),
            comisionTotal: this.modelo.comisionTotales(),
            porcentajeComision: this.modelo.porcentajeComision(),
        });
        this.vista.show(); // Vuelve a la vista principal después de procesar
    }
}
