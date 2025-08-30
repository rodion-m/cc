(AB9, Ms1) => {
  var D5A = Symbol();
  function t29(A, B, Q) {
    let Z = B[D5A];
    if (Z) {
      return B.stat(A, (Y, I) => {
        if (Y) {
          return Q(Y);
        }
        Q(null, I.mtime, Z);
      });
    }
    let G = new Date(Math.ceil(Date.now() / 1000) * 1000 + 5);
    B.utimes(A, G, G, Y => {
      if (Y) {
        return Q(Y);
      }
      B.stat(A, (I, W) => {
        if (I) {
          return Q(I);
        }
        let J = W.mtime.getTime() % 1000 === 0 ? "s" : "ms";
        Object.defineProperty(B, D5A, {
          value: J
        });
        Q(null, W.mtime, J);
      });
    });
  }
  function e29(A) {
    let B = Date.now();
    if (A === "s") {
      B = Math.ceil(B / 1000) * 1000;
    }
    return new Date(B);
  }
  AB9.probe = t29;
  AB9.getMtime = e29;
}