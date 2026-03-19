import CI_mPersona from "../models/CI_mPersona.js";
import CI_mPersonas from "../models/CI_mPersonas.js";
import { I_vPersonas } from "../interfaces/I_vPersonas.js";

export default class CI_vPersonasBootstrap implements I_vPersonas {
    private lblPromedio: HTMLElement;
    private lblCantRegistros: HTMLElement;
    private lblEdadesPersonas: HTMLElement;
    private btnProcesarEdad: HTMLButtonElement;

    constructor() {
        this.btnProcesarEdad = document.getElementById("body_btnProcesarEdad") as HTMLButtonElement;
        this.lblPromedio = document.getElementById("body_lblPromedio") as HTMLElement;
        this.lblCantRegistros = document.getElementById("body_lblCantRegistros") as HTMLElement;
        this.lblEdadesPersonas = document.getElementById("body_lblEdadesPersonas") as HTMLElement;
    }

    onProcesarEdad(callback: () => void): void {
        this.btnProcesarEdad.onclick = callback;
    }

    reportar({ persona, personas }: { persona: CI_mPersona; personas: CI_mPersonas }): void {
        this.lblPromedio.innerHTML = personas.PromedioEdad().toFixed(2);
        this.lblCantRegistros.innerHTML = personas.cantidadRegistros().toString();
        this.lblEdadesPersonas.innerHTML = `edad menor: ${personas.mostrarEdadMenor()}
                                        <br>edad mayor: ${personas.mostrarEdadMayor()}`;
    }
}