(o27, x0B) => {
  x0B.exports = function A(B, Q) {
    if (B === Q) {
      return true;
    }
    if (B && Q && typeof B == "object" && typeof Q == "object") {
      if (B.constructor !== Q.constructor) {
        return false;
      }
      var Z;
      var G;
      var Y;
      if (Array.isArray(B)) {
        Z = B.length;
        if (Z != Q.length) {
          return false;
        }
        for (G = Z; G-- !== 0;) {
          if (!A(B[G], Q[G])) {
            return false;
          }
        }
        return true;
      }
      if (B.constructor === RegExp) {
        return B.source === Q.source && B.flags === Q.flags;
      }
      if (B.valueOf !== Object.prototype.valueOf) {
        return B.valueOf() === Q.valueOf();
      }
      if (B.toString !== Object.prototype.toString) {
        return B.toString() === Q.toString();
      }
      Y = Object.keys(B);
      Z = Y.length;
      if (Z !== Object.keys(Q).length) {
        return false;
      }
      for (G = Z; G-- !== 0;) {
        if (!Object.prototype.hasOwnProperty.call(Q, Y[G])) {
          return false;
        }
      }
      for (G = Z; G-- !== 0;) {
        var I = Y[G];
        if (!A(B[I], Q[I])) {
          return false;
        }
      }
      return true;
    }
    return B !== B && Q !== Q;
  };
}