class NH0 {
    constructor(A) {
      let B = {};
      let Q = this._getOverriddenMethods(this, B);
      for (let Z of Object.keys(Q)) {
        if (typeof Q[Z] === "function") {
          B[Z] = A[Z];
          A[Z] = Q[Z];
        }
      }
    }
    _getOverriddenMethods() {
      throw new Error("Not implemented");
    }
  }