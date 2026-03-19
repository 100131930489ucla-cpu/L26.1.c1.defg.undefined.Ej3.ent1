import { I_vPersona } from "../interfaces/I_vPersona.js";
declare var bootstrap: any;

export default class CI_vPersonaBootstrap implements I_vPersona {
    private inEdad: HTMLInputElement;
    private btCancelar: HTMLButtonElement;
    private btAceptar: HTMLButtonElement;
    private modal: any;

    constructor() {
        this.inEdad = document.getElementById("persona_inEdad") as HTMLInputElement;
        this.btCancelar = document.getElementById("persona_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("persona_btAceptar") as HTMLButtonElement;
        const elementoModal = document.getElementById("persona");
        this.modal = new bootstrap.Modal(elementoModal);
    }

    get edad(): number {
        return +this.inEdad.value;
    }

    onAceptar(callback: () => void): void {
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void {
        this.btCancelar.onclick = callback;
    }

    mostrar(): void {
        this.inEdad.value = "";
        this.modal.show();
    }

    ocultar(): void {
        this.modal.hide();
    }
}