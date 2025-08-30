(YM8, wN1) => {
  var {
    defineProperty: l82,
    getOwnPropertyDescriptor: n$4,
    getOwnPropertyNames: a$4
  } = Object;
  var s$4 = Object.prototype.hasOwnProperty;
  var e50 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of a$4(B)) {
        if (!s$4.call(A, G) && G !== Q) {
          l82(A, G, {
            get: () => B[G],
            enumerable: !(Z = n$4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var p82 = (A, B, Q) => {
    e50(A, B, "default");
    return Q && e50(Q, B, "default");
  };
  var r$4 = A => e50(l82({}, "__esModule", {
    value: true
  }), A);
  var A80 = {};
  wN1.exports = r$4(A80);
  p82(A80, c82(), wN1.exports);
  p82(A80, t50(), wN1.exports);
}