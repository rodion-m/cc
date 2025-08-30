(qR8, RL1) => {
  var {
    defineProperty: TV2,
    getOwnPropertyDescriptor: w_4,
    getOwnPropertyNames: q_4
  } = Object;
  var N_4 = Object.prototype.hasOwnProperty;
  var t30 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of q_4(B)) {
        if (!N_4.call(A, G) && G !== Q) {
          TV2(A, G, {
            get: () => B[G],
            enumerable: !(Z = w_4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var PV2 = (A, B, Q) => {
    t30(A, B, "default");
    return Q && t30(Q, B, "default");
  };
  var L_4 = A => t30(TV2({}, "__esModule", {
    value: true
  }), A);
  var e30 = {};
  RL1.exports = L_4(e30);
  PV2(e30, RV2(), RL1.exports);
  PV2(e30, o30(), RL1.exports);
}