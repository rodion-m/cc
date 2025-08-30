class FzB {
    _allowedAttributeNames;
    constructor(A) {
      this._allowedAttributeNames = A;
    }
    process(A, B) {
      let Q = {};
      Object.keys(A).filter(Z => this._allowedAttributeNames.includes(Z)).forEach(Z => Q[Z] = A[Z]);
      return Q;
    }
  }