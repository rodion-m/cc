(Se8, Kt2) => {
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
  NH0.install = function (A, B, Q) {
    if (!A.__mixins) {
      A.__mixins = [];
    }
    for (let G = 0; G < A.__mixins.length; G++) {
      if (A.__mixins[G].constructor === B) {
        return A.__mixins[G];
      }
    }
    let Z = new B(A, Q);
    A.__mixins.push(Z);
    return Z;
  };
  Kt2.exports = NH0;
}