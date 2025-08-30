xU6 => {
  xU6.byteLength = PU6;
  xU6.toByteArray = jU6;
  xU6.fromByteArray = _U6;
  var GM = [];
  var _U = [];
  var TU6 = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
  var UV0 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  Fx = 0;
  EV0 = UV0.length;
  for (; Fx < EV0; ++Fx) {
    GM[Fx] = UV0[Fx];
    _U[UV0.charCodeAt(Fx)] = Fx;
  }
  var Fx;
  var EV0;
  _U[45] = 62;
  _U[95] = 63;
  function hi2(A) {
    var B = A.length;
    if (B % 4 > 0) {
      throw new Error("Invalid string. Length must be a multiple of 4");
    }
    var Q = A.indexOf("=");
    if (Q === -1) {
      Q = B;
    }
    var Z = Q === B ? 0 : 4 - Q % 4;
    return [Q, Z];
  }
  function PU6(A) {
    var B = hi2(A);
    var Q = B[0];
    var Z = B[1];
    return (Q + Z) * 3 / 4 - Z;
  }
  function SU6(A, B, Q) {
    return (B + Q) * 3 / 4 - Q;
  }
  function jU6(A) {
    var B;
    var Q = hi2(A);
    var Z = Q[0];
    var G = Q[1];
    var Y = new TU6(SU6(A, Z, G));
    var I = 0;
    var W = G > 0 ? Z - 4 : Z;
    var J;
    for (J = 0; J < W; J += 4) {
      B = _U[A.charCodeAt(J)] << 18 | _U[A.charCodeAt(J + 1)] << 12 | _U[A.charCodeAt(J + 2)] << 6 | _U[A.charCodeAt(J + 3)];
      Y[I++] = B >> 16 & 255;
      Y[I++] = B >> 8 & 255;
      Y[I++] = B & 255;
    }
    if (G === 2) {
      B = _U[A.charCodeAt(J)] << 2 | _U[A.charCodeAt(J + 1)] >> 4;
      Y[I++] = B & 255;
    }
    if (G === 1) {
      B = _U[A.charCodeAt(J)] << 10 | _U[A.charCodeAt(J + 1)] << 4 | _U[A.charCodeAt(J + 2)] >> 2;
      Y[I++] = B >> 8 & 255;
      Y[I++] = B & 255;
    }
    return Y;
  }
  function yU6(A) {
    return GM[A >> 18 & 63] + GM[A >> 12 & 63] + GM[A >> 6 & 63] + GM[A & 63];
  }
  function kU6(A, B, Q) {
    var Z;
    var G = [];
    for (var Y = B; Y < Q; Y += 3) {
      Z = (A[Y] << 16 & 16711680) + (A[Y + 1] << 8 & 65280) + (A[Y + 2] & 255);
      G.push(yU6(Z));
    }
    return G.join("");
  }
  function _U6(A) {
    var B;
    var Q = A.length;
    var Z = Q % 3;
    var G = [];
    var Y = 16383;
    for (var I = 0, W = Q - Z; I < W; I += Y) {
      G.push(kU6(A, I, I + Y > W ? W : I + Y));
    }
    if (Z === 1) {
      B = A[Q - 1];
      G.push(GM[B >> 2] + GM[B << 4 & 63] + "==");
    } else if (Z === 2) {
      B = (A[Q - 2] << 8) + A[Q - 1];
      G.push(GM[B >> 10] + GM[B >> 4 & 63] + GM[B << 2 & 63] + "=");
    }
    return G.join("");
  }
}