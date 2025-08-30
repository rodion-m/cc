(A, B = {}) => {
  if (typeof A !== "function") {
    throw new TypeError("Expected a function");
  }
  let Q;
  let Z = 0;
  let G = A.displayName || A.name || "<anonymous>";
  let Y = function (...I) {
    HK1.set(Y, ++Z);
    if (Z === 1) {
      Q = A.apply(this, I);
      A = null;
    } else if (B.throw === true) {
      throw new Error(`Function \`${G}\` can only be called once`);
    }
    return Q;
  };
  pp1(Y, A);
  HK1.set(Y, Z);
  return Y;
}