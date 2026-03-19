export default class CI_mPersonas {
    promedioEdad = 0;
    contEdad = 0;
    acumEdad = 0.0;
    contRegistros = 0;
    contMenorEdad = 0;
    contMayorEdad = 0;
    procesarEdad(persona) {
        this.acumEdad += persona.edad;
        this.contEdad++;
        this.promedioEdad = this.acumEdad / this.contEdad;
        this.contRegistros++;
        if (persona.edad >= 18) {
            this.contMayorEdad++;
        }
        else if (persona.edad > 1) {
            this.contMenorEdad++;
        }
    }
    PromedioEdad() {
        return this.promedioEdad;
    }
    cantidadRegistros() {
        return this.contRegistros;
    }
    mostrarEdadMayor() {
        return this.contMayorEdad;
    }
    mostrarEdadMenor() {
        return this.contMenorEdad;
    }
}
//# sourceMappingURL=CI_mPersonas.js.map