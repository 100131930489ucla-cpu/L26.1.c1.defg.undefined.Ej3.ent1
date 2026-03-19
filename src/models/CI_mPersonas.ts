import CI_mPersona from "./CI_mPersona.js";

export default class CI_mPersonas {
    private promedioEdad: number = 0;
    private contEdad: number = 0;
    private acumEdad: number = 0.0;
    private contRegistros: number = 0;
    private contMenorEdad: number = 0;
    private contMayorEdad: number = 0;

    procesarEdad(persona: CI_mPersona): void {
        this.acumEdad += persona.edad;
        this.contEdad++;
        this.promedioEdad = this.acumEdad / this.contEdad;
        this.contRegistros++;

        if (persona.edad >= 18) {
            this.contMayorEdad++;
        } else if(persona.edad>1) {
            this.contMenorEdad++;
        }
    }

    PromedioEdad(): number {
        return this.promedioEdad;
    }

    cantidadRegistros(): number {
        return this.contRegistros;
    }

    mostrarEdadMayor(): number {
        return this.contMayorEdad;
    }

    mostrarEdadMenor(): number {
        return this.contMenorEdad;
    }
}