(pL7, MSB) => {
  var KL0 = {};
  MSB.exports = KL0;
  var LSB = {};
  KL0.encode = function (A, B, Q) {
    if (typeof B !== "string") {
      throw new TypeError("\"alphabet\" must be a string.");
    }
    if (Q !== undefined && typeof Q !== "number") {
      throw new TypeError("\"maxline\" must be a number.");
    }
    var Z = "";
    if (!(A instanceof Uint8Array)) {
      Z = bV5(A, B);
    } else {
      var G = 0;
      var Y = B.length;
      var I = B.charAt(0);
      var W = [0];
      for (G = 0; G < A.length; ++G) {
        for (var J = 0, X = A[G]; J < W.length; ++J) {
          X += W[J] << 8;
          W[J] = X % Y;
          X = X / Y | 0;
        }
        while (X > 0) {
          W.push(X % Y);
          X = X / Y | 0;
        }
      }
      for (G = 0; A[G] === 0 && G < A.length - 1; ++G) {
        Z += I;
      }
      for (G = W.length - 1; G >= 0; --G) {
        Z += B[W[G]];
      }
    }
    if (Q) {
      var F = new RegExp(".{1," + Q + "}", "g");
      Z = Z.match(F).join(`\r
`);
    }
    return Z;
  };
  KL0.decode = function (A, B) {
    if (typeof A !== "string") {
      throw new TypeError("\"input\" must be a string.");
    }
    if (typeof B !== "string") {
      throw new TypeError("\"alphabet\" must be a string.");
    }
    var Q = LSB[B];
    if (!Q) {
      Q = LSB[B] = [];
      for (var Z = 0; Z < B.length; ++Z) {
        Q[B.charCodeAt(Z)] = Z;
      }
    }
    A = A.replace(/\s/g, "");
    var G = B.length;
    var Y = B.charAt(0);
    var I = [0];
    for (var Z = 0; Z < A.length; Z++) {
      var W = Q[A.charCodeAt(Z)];
      if (W === undefined) {
        return;
      }
      for (var J = 0, X = W; J < I.length; ++J) {
        X += I[J] * G;
        I[J] = X & 255;
        X >>= 8;
      }
      while (X > 0) {
        I.push(X & 255);
        X >>= 8;
      }
    }
    for (var F = 0; A[F] === Y && F < A.length - 1; ++F) {
      I.push(0);
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.from(I.reverse());
    }
    return new Uint8Array(I.reverse());
  };
  function bV5(A, B) {
    var Q = 0;
    var Z = B.length;
    var G = B.charAt(0);
    var Y = [0];
    for (Q = 0; Q < A.length(); ++Q) {
      for (var I = 0, W = A.at(Q); I < Y.length; ++I) {
        W += Y[I] << 8;
        Y[I] = W % Z;
        W = W / Z | 0;
      }
      while (W > 0) {
        Y.push(W % Z);
        W = W / Z | 0;
      }
    }
    var J = "";
    for (Q = 0; A.at(Q) === 0 && Q < A.length() - 1; ++Q) {
      J += G;
    }
    for (Q = Y.length - 1; Q >= 0; --Q) {
      J += B[Y[Q]];
    }
    return J;
  }
}