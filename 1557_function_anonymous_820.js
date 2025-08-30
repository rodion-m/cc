(WV8, sD1) => {
  var {
    defineProperty: MCA,
    getOwnPropertyDescriptor: Zz9,
    getOwnPropertyNames: Gz9
  } = Object;
  var Yz9 = Object.prototype.hasOwnProperty;
  var wt1 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Gz9(B)) {
        if (!Yz9.call(A, G) && G !== Q) {
          MCA(A, G, {
            get: () => B[G],
            enumerable: !(Z = Zz9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var OCA = (A, B, Q) => {
    wt1(A, B, "default");
    return Q && wt1(Q, B, "default");
  };
  var Iz9 = A => wt1(MCA({}, "__esModule", {
    value: true
  }), A);
  var qt1 = {};
  sD1.exports = Iz9(qt1);
  OCA(qt1, wCA(), sD1.exports);
  OCA(qt1, LCA(), sD1.exports);
}