class VzB {
    _deniedAttributeNames;
    constructor(A) {
      this._deniedAttributeNames = A;
    }
    process(A, B) {
      let Q = {};
      Object.keys(A).filter(Z => !this._deniedAttributeNames.includes(Z)).forEach(Z => Q[Z] = A[Z]);
      return Q;
    }
  }