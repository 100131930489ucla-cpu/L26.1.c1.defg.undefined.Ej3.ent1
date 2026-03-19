export default class CI_mPersona {
    _edad = 0;
    constructor(edad) {
        this.edad = edad;
    }
    set edad(e) {
        this._edad = +e;
    }
    get edad() {
        return this._edad;
    }
}
//# sourceMappingURL=CI_mPersona.js.map