/*3.	EDAD PERSONAS
3. Conociendo la edad de varias personas, indicar la edad promedio. 
Ej. Edades de las personas es: 15, 14, 19, 20, 16 y 18
La salida requerida presenta el siguiente formato:

La edad promedio es 17

*/

import CI_mPersonas from "../models/CI_mPersonas.js";
import { I_vPersonas } from "../interfaces/I_vPersonas.js";
import CI_cPersona from "./CI_cPersona.js";

export default class CI_cPersonas {
    private mPersonas: CI_mPersonas = new CI_mPersonas();
    private vPersonas: I_vPersonas;
    private cPersona: CI_cPersona;

    constructor(vistaPersonas: I_vPersonas, controladorPersona: CI_cPersona) {
        this.vPersonas = vistaPersonas;
        this.cPersona = controladorPersona;
        this.vPersonas.onProcesarEdad(() => this.procesarEdad());
    }

    private procesarEdad(): void {
        this.cPersona.solicitarEdad((edad) => {
            if (edad !== null && edad.edad >1) {
                this.mPersonas.procesarEdad(edad);
                this.vPersonas.reportar({ 
                    persona: edad, 
                    personas: this.mPersonas 
                });
            }
            

        });
    }
}