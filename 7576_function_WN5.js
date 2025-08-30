function WN5(A, B) {
  try {
    let Q = new URL(A);
    let Z = new URL(B);
    if (Z.protocol !== Q.protocol) {
      return false;
    }
    if (Z.port !== Q.port) {
      return false;
    }
    if (Z.username || Z.password) {
      return false;
    }
    let G = W => W.replace(/^www\./, "");
    let Y = G(Q.hostname);
    let I = G(Z.hostname);
    return Y === I;
  } catch (Q) {
    return false;
  }
}