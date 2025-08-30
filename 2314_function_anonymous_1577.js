(Pn8, Jn2) => {
  var Fj1 = ft().Buffer;
  var Gn2 = Qn2();
  var Vj1 = 128;
  var Yn2 = 0;
  var QE6 = 32;
  var ZE6 = 16;
  var GE6 = 2;
  var In2 = ZE6 | QE6 | Yn2 << 6;
  var Kj1 = GE6 | Yn2 << 6;
  function YE6(A) {
    return A.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function Wn2(A) {
    if (Fj1.isBuffer(A)) {
      return A;
    } else if (typeof A === "string") {
      return Fj1.from(A, "base64");
    }
    throw new TypeError("ECDSA signature must be a Base64 string or a Buffer");
  }
  function IE6(A, B) {
    A = Wn2(A);
    var Q = Gn2(B);
    var Z = Q + 1;
    var G = A.length;
    var Y = 0;
    if (A[Y++] !== In2) {
      throw new Error("Could not find expected \"seq\"");
    }
    var I = A[Y++];
    if (I === (Vj1 | 1)) {
      I = A[Y++];
    }
    if (G - Y < I) {
      throw new Error("\"seq\" specified length of \"" + I + "\", only \"" + (G - Y) + "\" remaining");
    }
    if (A[Y++] !== Kj1) {
      throw new Error("Could not find expected \"int\" for \"r\"");
    }
    var W = A[Y++];
    if (G - Y - 2 < W) {
      throw new Error("\"r\" specified length of \"" + W + "\", only \"" + (G - Y - 2) + "\" available");
    }
    if (Z < W) {
      throw new Error("\"r\" specified length of \"" + W + "\", max of \"" + Z + "\" is acceptable");
    }
    var J = Y;
    Y += W;
    if (A[Y++] !== Kj1) {
      throw new Error("Could not find expected \"int\" for \"s\"");
    }
    var X = A[Y++];
    if (G - Y !== X) {
      throw new Error("\"s\" specified length of \"" + X + "\", expected \"" + (G - Y) + "\"");
    }
    if (Z < X) {
      throw new Error("\"s\" specified length of \"" + X + "\", max of \"" + Z + "\" is acceptable");
    }
    var F = Y;
    Y += X;
    if (Y !== G) {
      throw new Error("Expected to consume entire buffer, but \"" + (G - Y) + "\" bytes remain");
    }
    var V = Q - W;
    var K = Q - X;
    var H = Fj1.allocUnsafe(V + W + K + X);
    for (Y = 0; Y < V; ++Y) {
      H[Y] = 0;
    }
    A.copy(H, Y, J + Math.max(-V, 0), J + W);
    Y = Q;
    for (var z = Y; Y < z + K; ++Y) {
      H[Y] = 0;
    }
    A.copy(H, Y, F + Math.max(-K, 0), F + X);
    H = H.toString("base64");
    H = YE6(H);
    return H;
  }
  function Zn2(A, B, Q) {
    var Z = 0;
    while (B + Z < Q && A[B + Z] === 0) {
      ++Z;
    }
    var G = A[B + Z] >= Vj1;
    if (G) {
      --Z;
    }
    return Z;
  }
  function WE6(A, B) {
    A = Wn2(A);
    var Q = Gn2(B);
    var Z = A.length;
    if (Z !== Q * 2) {
      throw new TypeError("\"" + B + "\" signatures must be \"" + Q * 2 + "\" bytes, saw \"" + Z + "\"");
    }
    var G = Zn2(A, 0, Q);
    var Y = Zn2(A, Q, A.length);
    var I = Q - G;
    var W = Q - Y;
    var J = 2 + I + 1 + 1 + W;
    var X = J < Vj1;
    var F = Fj1.allocUnsafe((X ? 2 : 3) + J);
    var V = 0;
    F[V++] = In2;
    if (X) {
      F[V++] = J;
    } else {
      F[V++] = Vj1 | 1;
      F[V++] = J & 255;
    }
    F[V++] = Kj1;
    F[V++] = I;
    if (G < 0) {
      F[V++] = 0;
      V += A.copy(F, V, 0, Q);
    } else {
      V += A.copy(F, V, G, Q);
    }
    F[V++] = Kj1;
    F[V++] = W;
    if (Y < 0) {
      F[V++] = 0;
      A.copy(F, V, Q);
    } else {
      A.copy(F, V, Q + Y);
    }
    return F;
  }
  Jn2.exports = {
    derToJose: IE6,
    joseToDer: WE6
  };
}