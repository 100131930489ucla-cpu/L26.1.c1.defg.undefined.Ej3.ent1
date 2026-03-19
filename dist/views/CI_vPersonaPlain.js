export default class CI_vPersonaPlain {
    inEdad;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("persona");
        this.inEdad = document.getElementById("persona_inEdad");
        this.btCancelar = document.getElementById("persona_btCancelar");
        this.btAceptar = document.getElementById("persona_btAceptar");
    }
    get edad() {
        return +this.inEdad.value;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inEdad.value = "";
        if (this.vista)
            this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista)
            this.vista.hidden = true;
    }
}
//# sourceMappingURL=CI_vPersonaPlain.js.map