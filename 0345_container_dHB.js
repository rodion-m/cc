class dHB {
    _backingStorages;
    constructor(A) {
      this._backingStorages = A;
    }
    record(A, B, Q, Z) {
      this._backingStorages.forEach(G => {
        G.record(A, B, Q, Z);
      });
    }
  }