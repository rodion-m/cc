(Bv8, $R1) => {
  var v16 = bT2();
  var ER1 = new WeakMap();
  var fT2 = (A, B = {}) => {
    if (typeof A !== "function") {
      throw new TypeError("Expected a function");
    }
    let Q;
    let Z = 0;
    let G = A.displayName || A.name || "<anonymous>";
    let Y = function (...I) {
      ER1.set(Y, ++Z);
      if (Z === 1) {
        Q = A.apply(this, I);
        A = null;
      } else if (B.throw === true) {
        throw new Error(`Function \`${G}\` can only be called once`);
      }
      return Q;
    };
    v16(Y, A);
    ER1.set(Y, Z);
    return Y;
  };
  $R1.exports = fT2;
  $R1.exports.default = fT2;
  $R1.exports.callCount = A => {
    if (!ER1.has(A)) {
      throw new Error(`The given function \`${A.name}\` is not wrapped by the \`onetime\` package`);
    }
    return ER1.get(A);
  };
}