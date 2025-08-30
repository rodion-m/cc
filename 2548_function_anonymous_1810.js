gXB => {
  Object.defineProperty(gXB, "__esModule", {
    value: true
  });
  gXB.CompositePropagator = undefined;
  var fXB = F9();
  class hXB {
    _propagators;
    _fields;
    constructor(A = {}) {
      this._propagators = A.propagators ?? [];
      this._fields = Array.from(new Set(this._propagators.map(B => typeof B.fields === "function" ? B.fields() : []).reduce((B, Q) => B.concat(Q), [])));
    }
    inject(A, B, Q) {
      for (let Z of this._propagators) {
        try {
          Z.inject(A, B, Q);
        } catch (G) {
          fXB.diag.warn(`Failed to inject with ${Z.constructor.name}. Err: ${G.message}`);
        }
      }
    }
    extract(A, B, Q) {
      return this._propagators.reduce((Z, G) => {
        try {
          return G.extract(Z, B, Q);
        } catch (Y) {
          fXB.diag.warn(`Failed to extract with ${G.constructor.name}. Err: ${Y.message}`);
        }
        return Z;
      }, A);
    }
    fields() {
      return this._fields.slice();
    }
  }
  gXB.CompositePropagator = hXB;
}