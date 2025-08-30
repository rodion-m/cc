j6B => {
  Object.defineProperty(j6B, "__esModule", {
    value: true
  });
  j6B.TraceStateImpl = undefined;
  var R6B = O6B();
  var T6B = 32;
  var Ag6 = 512;
  var P6B = ",";
  var S6B = "=";
  class MU0 {
    constructor(A) {
      this._internalState = new Map();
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
        A.push(B + S6B + this.get(B));
        return A;
      }, []).join(P6B);
    }
    _parse(A) {
      if (A.length > Ag6) {
        return;
      }
      this._internalState = A.split(P6B).reverse().reduce((B, Q) => {
        let Z = Q.trim();
        let G = Z.indexOf(S6B);
        if (G !== -1) {
          let Y = Z.slice(0, G);
          let I = Z.slice(G + 1, Q.length);
          if (R6B.validateKey(Y) && R6B.validateValue(I)) {
            B.set(Y, I);
          }
        }
        return B;
      }, new Map());
      if (this._internalState.size > T6B) {
        this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, T6B));
      }
    }
    _keys() {
      return Array.from(this._internalState.keys()).reverse();
    }
    _clone() {
      let A = new MU0();
      A._internalState = new Map(this._internalState);
      return A;
    }
  }
  j6B.TraceStateImpl = MU0;
}