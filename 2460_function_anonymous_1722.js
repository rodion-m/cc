I4B => {
  Object.defineProperty(I4B, "__esModule", {
    value: true
  });
  I4B.BaggageImpl = undefined;
  class le {
    constructor(A) {
      this._entries = A ? new Map(A) : new Map();
    }
    getEntry(A) {
      let B = this._entries.get(A);
      if (!B) {
        return;
      }
      return Object.assign({}, B);
    }
    getAllEntries() {
      return Array.from(this._entries.entries()).map(([A, B]) => [A, B]);
    }
    setEntry(A, B) {
      let Q = new le(this._entries);
      Q._entries.set(A, B);
      return Q;
    }
    removeEntry(A) {
      let B = new le(this._entries);
      B._entries.delete(A);
      return B;
    }
    removeEntries(...A) {
      let B = new le(this._entries);
      for (let Q of A) {
        B._entries.delete(Q);
      }
      return B;
    }
    clear() {
      return new le();
    }
  }
  I4B.BaggageImpl = le;
}