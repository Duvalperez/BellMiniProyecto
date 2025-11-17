import { autoMovil, moto } from "./_dat.js";
import Cl_controlador from "./Cl_controlador.js";
import Cl_mAutoMovil from "./Cl_mAutoMovil.js";
import Cl_mConseMotor from "./Cl_mConseMotor.js";
import Cl_mMoto from "./Cl_mMoto.js";
import Cl_vConseMotor from "./Cl_vConseMotor.js";

export default class Cl_index {
    private controlador: Cl_controlador;
    constructor() {
        let vista = new Cl_vConseMotor();
        let modelo = new Cl_mConseMotor();

        this.controlador = new Cl_controlador(modelo, vista);
        vista.controlador = this.controlador;
        this.iniciarDatos();
    }
    iniciarDatos() {
        this.controlador.procesarAutoMovil(new Cl_mAutoMovil(autoMovil[0]));
        this.controlador.procesarAutoMovil(new Cl_mAutoMovil(autoMovil[1]));
        this.controlador.procesarAutoMovil(new Cl_mAutoMovil(autoMovil[2]));
        this.controlador.procesarAutoMovil(new Cl_mAutoMovil(autoMovil[3]));
        this.controlador.procesarMoto(new Cl_mMoto(moto[0]))
        this.controlador.procesarMoto(new Cl_mMoto(moto[1]))
        this.controlador.procesarMoto(new Cl_mMoto(moto[2]))
        this.controlador.procesarMoto(new Cl_mMoto(moto[3]))
    }
}
