function rY0(A, {
  include: B,
  exclude: Q
} = {}) {
  let Z = G => {
    let Y = I => typeof I === "string" ? G === I : I.test(G);
    if (B) {
      return B.some(Y);
    }
    if (Q) {
      return !Q.some(Y);
    }
    return true;
  };
  for (let [G, Y] of co4(A.constructor.prototype)) {
    if (Y === "constructor" || !Z(Y)) {
      continue;
    }
    let I = Reflect.getOwnPropertyDescriptor(G, Y);
    if (I && typeof I.value === "function") {
      A[Y] = A[Y].bind(A);
    }
  }
  return A;
}