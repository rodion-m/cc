function eb(A, B, Q) {
  if (!B) {
    return A;
  }
  let Z = Q && Q.encode || RBQ;
  if (P0.isFunction(Q)) {
    Q = {
      serialize: Q
    };
  }
  let G = Q && Q.serialize;
  let Y;
  if (G) {
    Y = G(B, Q);
  } else {
    Y = P0.isURLSearchParams(B) ? B.toString() : new Vx0(B, Q).toString(Z);
  }
  if (Y) {
    let I = A.indexOf("#");
    if (I !== -1) {
      A = A.slice(0, I);
    }
    A += (A.indexOf("?") === -1 ? "?" : "&") + Y;
  }
  return A;
}