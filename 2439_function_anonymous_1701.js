(o97, OBB) => {
  OBB.exports = {
    indexOf: function (A, B) {
      var Q;
      var Z;
      if (Array.prototype.indexOf) {
        return A.indexOf(B);
      }
      Q = 0;
      Z = A.length;
      for (; Q < Z; Q++) {
        if (A[Q] === B) {
          return Q;
        }
      }
      return -1;
    },
    forEach: function (A, B, Q) {
      var Z;
      var G;
      if (Array.prototype.forEach) {
        return A.forEach(B, Q);
      }
      Z = 0;
      G = A.length;
      for (; Z < G; Z++) {
        B.call(Q, A[Z], Z, A);
      }
    },
    trim: function (A) {
      if (String.prototype.trim) {
        return A.trim();
      }
      return A.replace(/(^\s*)|(\s*$)/g, "");
    },
    trimRight: function (A) {
      if (String.prototype.trimRight) {
        return A.trimRight();
      }
      return A.replace(/(\s*$)/g, "");
    }
  };
}