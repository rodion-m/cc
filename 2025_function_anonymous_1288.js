(uT8, JM1) => {
  var {
    defineProperty: WC2,
    getOwnPropertyDescriptor: ig4,
    getOwnPropertyNames: ng4
  } = Object;
  var ag4 = Object.prototype.hasOwnProperty;
  var dZ0 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ng4(B)) {
        if (!ag4.call(A, G) && G !== Q) {
          WC2(A, G, {
            get: () => B[G],
            enumerable: !(Z = ig4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var JC2 = (A, B, Q) => {
    dZ0(A, B, "default");
    return Q && dZ0(Q, B, "default");
  };
  var sg4 = A => dZ0(WC2({}, "__esModule", {
    value: true
  }), A);
  var cZ0 = {};
  JM1.exports = sg4(cZ0);
  JC2(cZ0, ZC2(), JM1.exports);
  JC2(cZ0, IC2(), JM1.exports);
}