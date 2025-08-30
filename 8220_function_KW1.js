function KW1(A, B, Q = false) {
  if (!A) {
    return null;
  }
  let Z = A.substring(0, B);
  if (Q) {
    let I = /@"([^"]*)"?$/;
    let W = Z.match(I);
    if (W && W.index !== undefined) {
      return {
        token: W[0],
        startPos: W.index,
        isQuoted: true
      };
    }
  }
  let G = Q ? /(@[a-zA-Z0-9_\-./\\]*|[a-zA-Z0-9_\-./\\]+)$/ : /[a-zA-Z0-9_\-./\\]+$/;
  let Y = Z.match(G);
  if (!Y || Y.index === undefined) {
    return null;
  }
  return {
    token: Y[0],
    startPos: Y.index,
    isQuoted: false
  };
}