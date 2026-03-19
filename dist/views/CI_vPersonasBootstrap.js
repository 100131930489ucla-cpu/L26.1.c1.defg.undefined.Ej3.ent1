export default class CI_vPersonasBootstrap {
    lblPromedio;
    lblCantRegistros;
    lblEdadesPersonas;
    btnProcesarEdad;
    constructor() {
        this.btnProcesarEdad = document.getElementById("body_btnProcesarEdad");
        this.lblPromedio = document.getElementById("body_lblPromedio");
        this.lblCantRegistros = document.getElementById("body_lblCantRegistros");
        this.lblEdadesPersonas = document.getElementById("body_lblEdadesPersonas");
    }
    onProcesarEdad(callback) {
        this.btnProcesarEdad.onclick = callback;
    }
    reportar({ persona, personas }) {
        this.lblPromedio.innerHTML = personas.PromedioEdad().toFixed(2);
        this.lblCantRegistros.innerHTML = personas.cantidadRegistros().toString();
        this.lblEdadesPersonas.innerHTML = `edad menor: ${personas.mostrarEdadMenor()}
                                        <br>edad mayor: ${personas.mostrarEdadMayor()}`;
    }
}
//# sourceMappingURL=CI_vPersonasBootstrap.js.map