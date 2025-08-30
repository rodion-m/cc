(jE8, P$1) => {
  var {
    defineProperty: UiA,
    getOwnPropertyDescriptor: SB4,
    getOwnPropertyNames: jB4
  } = Object;
  var yB4 = Object.prototype.hasOwnProperty;
  var JQ0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of jB4(B)) {
        if (!yB4.call(A, G) && G !== Q) {
          UiA(A, G, {
            get: () => B[G],
            enumerable: !(Z = SB4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var EiA = (A, B, Q) => {
    JQ0(A, B, "default");
    return Q && JQ0(Q, B, "default");
  };
  var kB4 = A => JQ0(UiA({}, "__esModule", {
    value: true
  }), A);
  var XQ0 = {};
  P$1.exports = kB4(XQ0);
  EiA(XQ0, CiA(), P$1.exports);
  EiA(XQ0, WQ0(), P$1.exports);
}