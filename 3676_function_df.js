function df(A, B, Q) {
  if (!Q.formattingOptions) {
    return [B];
  }
  let Z = DH1(A, B);
  let G = B.offset;
  let Y = B.offset + B.content.length;
  if (B.length === 0 || B.content.length === 0) {
    while (G > 0 && !QQ1(Z, G - 1)) {
      G--;
    }
    while (Y < Z.length && !QQ1(Z, Y)) {
      Y++;
    }
  }
  let I = Fs1(Z, {
    offset: G,
    length: Y - G
  }, {
    ...Q.formattingOptions,
    keepLines: false
  });
  for (let J = I.length - 1; J >= 0; J--) {
    let X = I[J];
    Z = DH1(Z, X);
    G = Math.min(G, X.offset);
    Y = Math.max(Y, X.offset + X.length);
    Y += X.content.length - X.length;
  }
  let W = A.length - (Z.length - Y) - G;
  return [{
    offset: G,
    length: W,
    content: Z.substring(G, Y)
  }];
}