function pm1(A, B, Q) {
  let Z = Q && Q.Blob || i5.classes.Blob;
  let G = U21(A);
  if (B === undefined && Z) {
    B = true;
  }
  if (G === "data") {
    A = G.length ? A.slice(G.length + 1) : A;
    let Y = lQQ.exec(A);
    if (!Y) {
      throw new c2("Invalid URL", c2.ERR_INVALID_URL);
    }
    let I = Y[1];
    let W = Y[2];
    let J = Y[3];
    let X = Buffer.from(decodeURIComponent(J), W ? "base64" : "utf8");
    if (B) {
      if (!Z) {
        throw new c2("Blob is not supported", c2.ERR_NOT_SUPPORT);
      }
      return new Z([X], {
        type: I
      });
    }
    return X;
  }
  throw new c2("Unsupported protocol " + G, c2.ERR_NOT_SUPPORT);
}