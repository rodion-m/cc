class XzB {
    _processors;
    constructor(A) {
      this._processors = A;
    }
    process(A, B) {
      let Q = A;
      for (let Z of this._processors) {
        Q = Z.process(Q, B);
      }
      return Q;
    }
  }