sXB => {
  Object.defineProperty(sXB, "__esModule", {
    value: true
  });
  sXB.TraceState = undefined;
  var pXB = lXB();
  var iXB = 32;
  var Ze6 = 512;
  var nXB = ",";
  var aXB = "=";
  class zE0 {
    _internalState = new Map();
    constructor(A) {
      if (A) {
        this._parse(A);
      }
    }
    set(A, B) {
      let Q = this._clone();
      if (Q._internalState.has(A)) {
        Q._internalState.delete(A);
      }
      Q._internalState.set(A, B);
      return Q;
    }
    unset(A) {
      let B = this._clone();
      B._internalState.delete(A);
      return B;
    }
    get(A) {
      return this._internalState.get(A);
    }
    serialize() {
      return this._keys().reduce((A, B) => {
        A.push(B + aXB + this.get(B));
        return A;
      }, []).join(nXB);
    }
    _parse(A) {
      if (A.length > Ze6) {
        return;
      }
      this._internalState = A.split(nXB).reverse().reduce((B, Q) => {
        let Z = Q.trim();
        let G = Z.indexOf(aXB);
        if (G !== -1) {
          let Y = Z.slice(0, G);
          let I = Z.slice(G + 1, Q.length);
          if (pXB.validateKey(Y) && pXB.validateValue(I)) {
            B.set(Y, I);
          }
        }
        return B;
      }, new Map());
      if (this._internalState.size > iXB) {
        this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, iXB));
      }
    }
    _keys() {
      return Array.from(this._internalState.keys()).reverse();
    }
    _clone() {
      let A = new zE0();
      A._internalState = new Map(this._internalState);
      return A;
    }
  }
  sXB.TraceState = zE0;
}