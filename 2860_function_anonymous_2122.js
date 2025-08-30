(OM7, UyB) => {
  var FX = _4();
  iY1();
  HE();
  BM0();
  b5();
  var VyB = IyB();
  var BD5 = VyB.publicKeyValidator;
  var QD5 = VyB.privateKeyValidator;
  if (typeof GM0 === "undefined") {
    GM0 = FX.jsbn.BigInteger;
  }
  var GM0;
  var YM0 = FX.util.ByteBuffer;
  var $H = typeof Buffer === "undefined" ? Uint8Array : Buffer;
  FX.pki = FX.pki || {};
  UyB.exports = FX.pki.ed25519 = FX.ed25519 = FX.ed25519 || {};
  var U6 = FX.ed25519;
  U6.constants = {};
  U6.constants.PUBLIC_KEY_BYTE_LENGTH = 32;
  U6.constants.PRIVATE_KEY_BYTE_LENGTH = 64;
  U6.constants.SEED_BYTE_LENGTH = 32;
  U6.constants.SIGN_BYTE_LENGTH = 64;
  U6.constants.HASH_BYTE_LENGTH = 64;
  U6.generateKeyPair = function (A) {
    A = A || {};
    var B = A.seed;
    if (B === undefined) {
      B = FX.random.getBytesSync(U6.constants.SEED_BYTE_LENGTH);
    } else if (typeof B === "string") {
      if (B.length !== U6.constants.SEED_BYTE_LENGTH) {
        throw new TypeError("\"seed\" must be " + U6.constants.SEED_BYTE_LENGTH + " bytes in length.");
      }
    } else if (!(B instanceof Uint8Array)) {
      throw new TypeError("\"seed\" must be a node.js Buffer, Uint8Array, or a binary string.");
    }
    B = KS({
      message: B,
      encoding: "binary"
    });
    var Q = new $H(U6.constants.PUBLIC_KEY_BYTE_LENGTH);
    var Z = new $H(U6.constants.PRIVATE_KEY_BYTE_LENGTH);
    for (var G = 0; G < 32; ++G) {
      Z[G] = B[G];
    }
    ID5(Q, Z);
    return {
      publicKey: Q,
      privateKey: Z
    };
  };
  U6.privateKeyFromAsn1 = function (A) {
    var B = {};
    var Q = [];
    var Z = FX.asn1.validate(A, QD5, B, Q);
    if (!Z) {
      var G = new Error("Invalid Key.");
      G.errors = Q;
      throw G;
    }
    var Y = FX.asn1.derToOid(B.privateKeyOid);
    var I = FX.oids.EdDSA25519;
    if (Y !== I) {
      throw new Error("Invalid OID \"" + Y + "\"; OID must be \"" + I + "\".");
    }
    var W = B.privateKey;
    var J = KS({
      message: FX.asn1.fromDer(W).value,
      encoding: "binary"
    });
    return {
      privateKeyBytes: J
    };
  };
  U6.publicKeyFromAsn1 = function (A) {
    var B = {};
    var Q = [];
    var Z = FX.asn1.validate(A, BD5, B, Q);
    if (!Z) {
      var G = new Error("Invalid Key.");
      G.errors = Q;
      throw G;
    }
    var Y = FX.asn1.derToOid(B.publicKeyOid);
    var I = FX.oids.EdDSA25519;
    if (Y !== I) {
      throw new Error("Invalid OID \"" + Y + "\"; OID must be \"" + I + "\".");
    }
    var W = B.ed25519PublicKey;
    if (W.length !== U6.constants.PUBLIC_KEY_BYTE_LENGTH) {
      throw new Error("Key length is invalid.");
    }
    return KS({
      message: W,
      encoding: "binary"
    });
  };
  U6.publicKeyFromPrivateKey = function (A) {
    A = A || {};
    var B = KS({
      message: A.privateKey,
      encoding: "binary"
    });
    if (B.length !== U6.constants.PRIVATE_KEY_BYTE_LENGTH) {
      throw new TypeError("\"options.privateKey\" must have a byte length of " + U6.constants.PRIVATE_KEY_BYTE_LENGTH);
    }
    var Q = new $H(U6.constants.PUBLIC_KEY_BYTE_LENGTH);
    for (var Z = 0; Z < Q.length; ++Z) {
      Q[Z] = B[32 + Z];
    }
    return Q;
  };
  U6.sign = function (A) {
    A = A || {};
    var B = KS(A);
    var Q = KS({
      message: A.privateKey,
      encoding: "binary"
    });
    if (Q.length === U6.constants.SEED_BYTE_LENGTH) {
      var Z = U6.generateKeyPair({
        seed: Q
      });
      Q = Z.privateKey;
    } else if (Q.length !== U6.constants.PRIVATE_KEY_BYTE_LENGTH) {
      throw new TypeError("\"options.privateKey\" must have a byte length of " + U6.constants.SEED_BYTE_LENGTH + " or " + U6.constants.PRIVATE_KEY_BYTE_LENGTH);
    }
    var G = new $H(U6.constants.SIGN_BYTE_LENGTH + B.length);
    WD5(G, B, B.length, Q);
    var Y = new $H(U6.constants.SIGN_BYTE_LENGTH);
    for (var I = 0; I < Y.length; ++I) {
      Y[I] = G[I];
    }
    return Y;
  };
  U6.verify = function (A) {
    A = A || {};
    var B = KS(A);
    if (A.signature === undefined) {
      throw new TypeError("\"options.signature\" must be a node.js Buffer, a Uint8Array, a forge ByteBuffer, or a binary string.");
    }
    var Q = KS({
      message: A.signature,
      encoding: "binary"
    });
    if (Q.length !== U6.constants.SIGN_BYTE_LENGTH) {
      throw new TypeError("\"options.signature\" must have a byte length of " + U6.constants.SIGN_BYTE_LENGTH);
    }
    var Z = KS({
      message: A.publicKey,
      encoding: "binary"
    });
    if (Z.length !== U6.constants.PUBLIC_KEY_BYTE_LENGTH) {
      throw new TypeError("\"options.publicKey\" must have a byte length of " + U6.constants.PUBLIC_KEY_BYTE_LENGTH);
    }
    var G = new $H(U6.constants.SIGN_BYTE_LENGTH + B.length);
    var Y = new $H(U6.constants.SIGN_BYTE_LENGTH + B.length);
    var I;
    for (I = 0; I < U6.constants.SIGN_BYTE_LENGTH; ++I) {
      G[I] = Q[I];
    }
    for (I = 0; I < B.length; ++I) {
      G[I + U6.constants.SIGN_BYTE_LENGTH] = B[I];
    }
    return JD5(Y, G, G.length, Z) >= 0;
  };
  function KS(A) {
    var B = A.message;
    if (B instanceof Uint8Array || B instanceof $H) {
      return B;
    }
    var Q = A.encoding;
    if (B === undefined) {
      if (A.md) {
        B = A.md.digest().getBytes();
        Q = "binary";
      } else {
        throw new TypeError("\"options.message\" or \"options.md\" not specified.");
      }
    }
    if (typeof B === "string" && !Q) {
      throw new TypeError("\"options.encoding\" must be \"binary\" or \"utf8\".");
    }
    if (typeof B === "string") {
      if (typeof Buffer !== "undefined") {
        return Buffer.from(B, Q);
      }
      B = new YM0(B, Q);
    } else if (!(B instanceof YM0)) {
      throw new TypeError("\"options.message\" must be a node.js Buffer, a Uint8Array, a forge ByteBuffer, or a string with \"options.encoding\" specifying its encoding.");
    }
    var Z = new $H(B.length());
    for (var G = 0; G < Z.length; ++G) {
      Z[G] = B.at(G);
    }
    return Z;
  }
  var IM0 = V9();
  var Bf1 = V9([1]);
  var ZD5 = V9([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]);
  var GD5 = V9([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]);
  var WyB = V9([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]);
  var JyB = V9([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]);
  var QM0 = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
  var YD5 = V9([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);
  function tY1(A, B) {
    var Q = FX.md.sha512.create();
    var Z = new YM0(A);
    Q.update(Z.getBytes(B), "binary");
    var G = Q.digest().getBytes();
    if (typeof Buffer !== "undefined") {
      return Buffer.from(G, "binary");
    }
    var Y = new $H(U6.constants.HASH_BYTE_LENGTH);
    for (var I = 0; I < 64; ++I) {
      Y[I] = G.charCodeAt(I);
    }
    return Y;
  }
  function ID5(A, B) {
    var Q = [V9(), V9(), V9(), V9()];
    var Z;
    var G = tY1(B, 32);
    G[0] &= 248;
    G[31] &= 127;
    G[31] |= 64;
    FM0(Q, G);
    XM0(A, Q);
    for (Z = 0; Z < 32; ++Z) {
      B[Z + 32] = A[Z];
    }
    return 0;
  }
  function WD5(A, B, Q, Z) {
    var G;
    var Y;
    var I = new Float64Array(64);
    var W = [V9(), V9(), V9(), V9()];
    var J = tY1(Z, 32);
    J[0] &= 248;
    J[31] &= 127;
    J[31] |= 64;
    var X = Q + 64;
    for (G = 0; G < Q; ++G) {
      A[64 + G] = B[G];
    }
    for (G = 0; G < 32; ++G) {
      A[32 + G] = J[32 + G];
    }
    var F = tY1(A.subarray(32), Q + 32);
    WM0(F);
    FM0(W, F);
    XM0(A, W);
    for (G = 32; G < 64; ++G) {
      A[G] = Z[G];
    }
    var V = tY1(A, Q + 64);
    WM0(V);
    for (G = 32; G < 64; ++G) {
      I[G] = 0;
    }
    for (G = 0; G < 32; ++G) {
      I[G] = F[G];
    }
    for (G = 0; G < 32; ++G) {
      for (Y = 0; Y < 32; Y++) {
        I[G + Y] += V[G] * J[Y];
      }
    }
    KyB(A.subarray(32), I);
    return X;
  }
  function JD5(A, B, Q, Z) {
    var G;
    var Y;
    var I = new $H(32);
    var W = [V9(), V9(), V9(), V9()];
    var J = [V9(), V9(), V9(), V9()];
    Y = -1;
    if (Q < 64) {
      return -1;
    }
    if (XD5(J, Z)) {
      return -1;
    }
    for (G = 0; G < Q; ++G) {
      A[G] = B[G];
    }
    for (G = 0; G < 32; ++G) {
      A[G + 32] = Z[G];
    }
    var X = tY1(A, Q);
    WM0(X);
    DyB(W, J, X);
    FM0(J, B.subarray(32));
    JM0(W, J);
    XM0(I, W);
    Q -= 64;
    if (HyB(B, 0, I, 0)) {
      for (G = 0; G < Q; ++G) {
        A[G] = 0;
      }
      return -1;
    }
    for (G = 0; G < Q; ++G) {
      A[G] = B[G + 64];
    }
    Y = Q;
    return Y;
  }
  function KyB(A, B) {
    var Q;
    var Z;
    var G;
    var Y;
    for (Z = 63; Z >= 32; --Z) {
      Q = 0;
      G = Z - 32;
      Y = Z - 12;
      for (; G < Y; ++G) {
        B[G] += Q - B[Z] * 16 * QM0[G - (Z - 32)];
        Q = B[G] + 128 >> 8;
        B[G] -= Q * 256;
      }
      B[G] += Q;
      B[Z] = 0;
    }
    Q = 0;
    for (G = 0; G < 32; ++G) {
      B[G] += Q - (B[31] >> 4) * QM0[G];
      Q = B[G] >> 8;
      B[G] &= 255;
    }
    for (G = 0; G < 32; ++G) {
      B[G] -= Q * QM0[G];
    }
    for (Z = 0; Z < 32; ++Z) {
      B[Z + 1] += B[Z] >> 8;
      A[Z] = B[Z] & 255;
    }
  }
  function WM0(A) {
    var B = new Float64Array(64);
    for (var Q = 0; Q < 64; ++Q) {
      B[Q] = A[Q];
      A[Q] = 0;
    }
    KyB(A, B);
  }
  function JM0(A, B) {
    var Q = V9();
    var Z = V9();
    var G = V9();
    var Y = V9();
    var I = V9();
    var W = V9();
    var J = V9();
    var X = V9();
    var F = V9();
    J01(Q, A[1], A[0]);
    J01(F, B[1], B[0]);
    m7(Q, Q, F);
    W01(Z, A[0], A[1]);
    W01(F, B[0], B[1]);
    m7(Z, Z, F);
    m7(G, A[3], B[3]);
    m7(G, G, GD5);
    m7(Y, A[2], B[2]);
    W01(Y, Y, Y);
    J01(I, Z, Q);
    J01(W, Y, G);
    W01(J, Y, G);
    W01(X, Z, Q);
    m7(A[0], I, W);
    m7(A[1], X, J);
    m7(A[2], J, W);
    m7(A[3], I, X);
  }
  function XyB(A, B, Q) {
    for (var Z = 0; Z < 4; ++Z) {
      CyB(A[Z], B[Z], Q);
    }
  }
  function XM0(A, B) {
    var Q = V9();
    var Z = V9();
    var G = V9();
    HD5(G, B[2]);
    m7(Q, B[0], G);
    m7(Z, B[1], G);
    Qf1(A, Z);
    A[31] ^= zyB(Q) << 7;
  }
  function Qf1(A, B) {
    var Q;
    var Z;
    var G;
    var Y = V9();
    var I = V9();
    for (Q = 0; Q < 16; ++Q) {
      I[Q] = B[Q];
    }
    ZM0(I);
    ZM0(I);
    ZM0(I);
    for (Z = 0; Z < 2; ++Z) {
      Y[0] = I[0] - 65517;
      for (Q = 1; Q < 15; ++Q) {
        Y[Q] = I[Q] - 65535 - (Y[Q - 1] >> 16 & 1);
        Y[Q - 1] &= 65535;
      }
      Y[15] = I[15] - 32767 - (Y[14] >> 16 & 1);
      G = Y[15] >> 16 & 1;
      Y[14] &= 65535;
      CyB(I, Y, 1 - G);
    }
    for (Q = 0; Q < 16; Q++) {
      A[Q * 2] = I[Q] & 255;
      A[Q * 2 + 1] = I[Q] >> 8;
    }
  }
  function XD5(A, B) {
    var Q = V9();
    var Z = V9();
    var G = V9();
    var Y = V9();
    var I = V9();
    var W = V9();
    var J = V9();
    _v(A[2], Bf1);
    FD5(A[1], B);
    Ed(G, A[1]);
    m7(Y, G, ZD5);
    J01(G, G, A[2]);
    W01(Y, A[2], Y);
    Ed(I, Y);
    Ed(W, I);
    m7(J, W, I);
    m7(Q, J, G);
    m7(Q, Q, Y);
    VD5(Q, Q);
    m7(Q, Q, G);
    m7(Q, Q, Y);
    m7(Q, Q, Y);
    m7(A[0], Q, Y);
    Ed(Z, A[0]);
    m7(Z, Z, Y);
    if (FyB(Z, G)) {
      m7(A[0], A[0], YD5);
    }
    Ed(Z, A[0]);
    m7(Z, Z, Y);
    if (FyB(Z, G)) {
      return -1;
    }
    if (zyB(A[0]) === B[31] >> 7) {
      J01(A[0], IM0, A[0]);
    }
    m7(A[3], A[0], A[1]);
    return 0;
  }
  function FD5(A, B) {
    var Q;
    for (Q = 0; Q < 16; ++Q) {
      A[Q] = B[Q * 2] + (B[Q * 2 + 1] << 8);
    }
    A[15] &= 32767;
  }
  function VD5(A, B) {
    var Q = V9();
    var Z;
    for (Z = 0; Z < 16; ++Z) {
      Q[Z] = B[Z];
    }
    for (Z = 250; Z >= 0; --Z) {
      Ed(Q, Q);
      if (Z !== 1) {
        m7(Q, Q, B);
      }
    }
    for (Z = 0; Z < 16; ++Z) {
      A[Z] = Q[Z];
    }
  }
  function FyB(A, B) {
    var Q = new $H(32);
    var Z = new $H(32);
    Qf1(Q, A);
    Qf1(Z, B);
    return HyB(Q, 0, Z, 0);
  }
  function HyB(A, B, Q, Z) {
    return KD5(A, B, Q, Z, 32);
  }
  function KD5(A, B, Q, Z, G) {
    var Y;
    var I = 0;
    for (Y = 0; Y < G; ++Y) {
      I |= A[B + Y] ^ Q[Z + Y];
    }
    return (I - 1 >>> 8 & 1) - 1;
  }
  function zyB(A) {
    var B = new $H(32);
    Qf1(B, A);
    return B[0] & 1;
  }
  function DyB(A, B, Q) {
    var Z;
    var G;
    _v(A[0], IM0);
    _v(A[1], Bf1);
    _v(A[2], Bf1);
    _v(A[3], IM0);
    for (G = 255; G >= 0; --G) {
      Z = Q[G / 8 | 0] >> (G & 7) & 1;
      XyB(A, B, Z);
      JM0(B, A);
      JM0(A, A);
      XyB(A, B, Z);
    }
  }
  function FM0(A, B) {
    var Q = [V9(), V9(), V9(), V9()];
    _v(Q[0], WyB);
    _v(Q[1], JyB);
    _v(Q[2], Bf1);
    m7(Q[3], WyB, JyB);
    DyB(A, Q, B);
  }
  function _v(A, B) {
    var Q;
    for (Q = 0; Q < 16; Q++) {
      A[Q] = B[Q] | 0;
    }
  }
  function HD5(A, B) {
    var Q = V9();
    var Z;
    for (Z = 0; Z < 16; ++Z) {
      Q[Z] = B[Z];
    }
    for (Z = 253; Z >= 0; --Z) {
      Ed(Q, Q);
      if (Z !== 2 && Z !== 4) {
        m7(Q, Q, B);
      }
    }
    for (Z = 0; Z < 16; ++Z) {
      A[Z] = Q[Z];
    }
  }
  function ZM0(A) {
    var B;
    var Q;
    var Z = 1;
    for (B = 0; B < 16; ++B) {
      Q = A[B] + Z + 65535;
      Z = Math.floor(Q / 65536);
      A[B] = Q - Z * 65536;
    }
    A[0] += Z - 1 + (Z - 1) * 37;
  }
  function CyB(A, B, Q) {
    var Z;
    var G = ~(Q - 1);
    for (var Y = 0; Y < 16; ++Y) {
      Z = G & (A[Y] ^ B[Y]);
      A[Y] ^= Z;
      B[Y] ^= Z;
    }
  }
  function V9(A) {
    var B;
    var Q = new Float64Array(16);
    if (A) {
      for (B = 0; B < A.length; ++B) {
        Q[B] = A[B];
      }
    }
    return Q;
  }
  function W01(A, B, Q) {
    for (var Z = 0; Z < 16; ++Z) {
      A[Z] = B[Z] + Q[Z];
    }
  }
  function J01(A, B, Q) {
    for (var Z = 0; Z < 16; ++Z) {
      A[Z] = B[Z] - Q[Z];
    }
  }
  function Ed(A, B) {
    m7(A, B, B);
  }
  function m7(A, B, Q) {
    var Z;
    var G;
    var Y = 0;
    var I = 0;
    var W = 0;
    var J = 0;
    var X = 0;
    var F = 0;
    var V = 0;
    var K = 0;
    var H = 0;
    var z = 0;
    var D = 0;
    var C = 0;
    var w = 0;
    var L = 0;
    var N = 0;
    var T = 0;
    var M = 0;
    var P = 0;
    var _ = 0;
    var b = 0;
    var j = 0;
    var l = 0;
    var u = 0;
    var o = 0;
    var m = 0;
    var S = 0;
    var a = 0;
    var W1 = 0;
    var I1 = 0;
    var P1 = 0;
    var n1 = 0;
    var Y0 = Q[0];
    var R0 = Q[1];
    var q0 = Q[2];
    var H1 = Q[3];
    var m1 = Q[4];
    var k1 = Q[5];
    var I0 = Q[6];
    var F0 = Q[7];
    var H0 = Q[8];
    var A1 = Q[9];
    var G1 = Q[10];
    var F1 = Q[11];
    var h1 = Q[12];
    var N1 = Q[13];
    var y1 = Q[14];
    var s1 = Q[15];
    Z = B[0];
    Y += Z * Y0;
    I += Z * R0;
    W += Z * q0;
    J += Z * H1;
    X += Z * m1;
    F += Z * k1;
    V += Z * I0;
    K += Z * F0;
    H += Z * H0;
    z += Z * A1;
    D += Z * G1;
    C += Z * F1;
    w += Z * h1;
    L += Z * N1;
    N += Z * y1;
    T += Z * s1;
    Z = B[1];
    I += Z * Y0;
    W += Z * R0;
    J += Z * q0;
    X += Z * H1;
    F += Z * m1;
    V += Z * k1;
    K += Z * I0;
    H += Z * F0;
    z += Z * H0;
    D += Z * A1;
    C += Z * G1;
    w += Z * F1;
    L += Z * h1;
    N += Z * N1;
    T += Z * y1;
    M += Z * s1;
    Z = B[2];
    W += Z * Y0;
    J += Z * R0;
    X += Z * q0;
    F += Z * H1;
    V += Z * m1;
    K += Z * k1;
    H += Z * I0;
    z += Z * F0;
    D += Z * H0;
    C += Z * A1;
    w += Z * G1;
    L += Z * F1;
    N += Z * h1;
    T += Z * N1;
    M += Z * y1;
    P += Z * s1;
    Z = B[3];
    J += Z * Y0;
    X += Z * R0;
    F += Z * q0;
    V += Z * H1;
    K += Z * m1;
    H += Z * k1;
    z += Z * I0;
    D += Z * F0;
    C += Z * H0;
    w += Z * A1;
    L += Z * G1;
    N += Z * F1;
    T += Z * h1;
    M += Z * N1;
    P += Z * y1;
    _ += Z * s1;
    Z = B[4];
    X += Z * Y0;
    F += Z * R0;
    V += Z * q0;
    K += Z * H1;
    H += Z * m1;
    z += Z * k1;
    D += Z * I0;
    C += Z * F0;
    w += Z * H0;
    L += Z * A1;
    N += Z * G1;
    T += Z * F1;
    M += Z * h1;
    P += Z * N1;
    _ += Z * y1;
    b += Z * s1;
    Z = B[5];
    F += Z * Y0;
    V += Z * R0;
    K += Z * q0;
    H += Z * H1;
    z += Z * m1;
    D += Z * k1;
    C += Z * I0;
    w += Z * F0;
    L += Z * H0;
    N += Z * A1;
    T += Z * G1;
    M += Z * F1;
    P += Z * h1;
    _ += Z * N1;
    b += Z * y1;
    j += Z * s1;
    Z = B[6];
    V += Z * Y0;
    K += Z * R0;
    H += Z * q0;
    z += Z * H1;
    D += Z * m1;
    C += Z * k1;
    w += Z * I0;
    L += Z * F0;
    N += Z * H0;
    T += Z * A1;
    M += Z * G1;
    P += Z * F1;
    _ += Z * h1;
    b += Z * N1;
    j += Z * y1;
    l += Z * s1;
    Z = B[7];
    K += Z * Y0;
    H += Z * R0;
    z += Z * q0;
    D += Z * H1;
    C += Z * m1;
    w += Z * k1;
    L += Z * I0;
    N += Z * F0;
    T += Z * H0;
    M += Z * A1;
    P += Z * G1;
    _ += Z * F1;
    b += Z * h1;
    j += Z * N1;
    l += Z * y1;
    u += Z * s1;
    Z = B[8];
    H += Z * Y0;
    z += Z * R0;
    D += Z * q0;
    C += Z * H1;
    w += Z * m1;
    L += Z * k1;
    N += Z * I0;
    T += Z * F0;
    M += Z * H0;
    P += Z * A1;
    _ += Z * G1;
    b += Z * F1;
    j += Z * h1;
    l += Z * N1;
    u += Z * y1;
    o += Z * s1;
    Z = B[9];
    z += Z * Y0;
    D += Z * R0;
    C += Z * q0;
    w += Z * H1;
    L += Z * m1;
    N += Z * k1;
    T += Z * I0;
    M += Z * F0;
    P += Z * H0;
    _ += Z * A1;
    b += Z * G1;
    j += Z * F1;
    l += Z * h1;
    u += Z * N1;
    o += Z * y1;
    m += Z * s1;
    Z = B[10];
    D += Z * Y0;
    C += Z * R0;
    w += Z * q0;
    L += Z * H1;
    N += Z * m1;
    T += Z * k1;
    M += Z * I0;
    P += Z * F0;
    _ += Z * H0;
    b += Z * A1;
    j += Z * G1;
    l += Z * F1;
    u += Z * h1;
    o += Z * N1;
    m += Z * y1;
    S += Z * s1;
    Z = B[11];
    C += Z * Y0;
    w += Z * R0;
    L += Z * q0;
    N += Z * H1;
    T += Z * m1;
    M += Z * k1;
    P += Z * I0;
    _ += Z * F0;
    b += Z * H0;
    j += Z * A1;
    l += Z * G1;
    u += Z * F1;
    o += Z * h1;
    m += Z * N1;
    S += Z * y1;
    a += Z * s1;
    Z = B[12];
    w += Z * Y0;
    L += Z * R0;
    N += Z * q0;
    T += Z * H1;
    M += Z * m1;
    P += Z * k1;
    _ += Z * I0;
    b += Z * F0;
    j += Z * H0;
    l += Z * A1;
    u += Z * G1;
    o += Z * F1;
    m += Z * h1;
    S += Z * N1;
    a += Z * y1;
    W1 += Z * s1;
    Z = B[13];
    L += Z * Y0;
    N += Z * R0;
    T += Z * q0;
    M += Z * H1;
    P += Z * m1;
    _ += Z * k1;
    b += Z * I0;
    j += Z * F0;
    l += Z * H0;
    u += Z * A1;
    o += Z * G1;
    m += Z * F1;
    S += Z * h1;
    a += Z * N1;
    W1 += Z * y1;
    I1 += Z * s1;
    Z = B[14];
    N += Z * Y0;
    T += Z * R0;
    M += Z * q0;
    P += Z * H1;
    _ += Z * m1;
    b += Z * k1;
    j += Z * I0;
    l += Z * F0;
    u += Z * H0;
    o += Z * A1;
    m += Z * G1;
    S += Z * F1;
    a += Z * h1;
    W1 += Z * N1;
    I1 += Z * y1;
    P1 += Z * s1;
    Z = B[15];
    T += Z * Y0;
    M += Z * R0;
    P += Z * q0;
    _ += Z * H1;
    b += Z * m1;
    j += Z * k1;
    l += Z * I0;
    u += Z * F0;
    o += Z * H0;
    m += Z * A1;
    S += Z * G1;
    a += Z * F1;
    W1 += Z * h1;
    I1 += Z * N1;
    P1 += Z * y1;
    n1 += Z * s1;
    Y += M * 38;
    I += P * 38;
    W += _ * 38;
    J += b * 38;
    X += j * 38;
    F += l * 38;
    V += u * 38;
    K += o * 38;
    H += m * 38;
    z += S * 38;
    D += a * 38;
    C += W1 * 38;
    w += I1 * 38;
    L += P1 * 38;
    N += n1 * 38;
    G = 1;
    Z = Y + G + 65535;
    G = Math.floor(Z / 65536);
    Y = Z - G * 65536;
    Z = I + G + 65535;
    G = Math.floor(Z / 65536);
    I = Z - G * 65536;
    Z = W + G + 65535;
    G = Math.floor(Z / 65536);
    W = Z - G * 65536;
    Z = J + G + 65535;
    G = Math.floor(Z / 65536);
    J = Z - G * 65536;
    Z = X + G + 65535;
    G = Math.floor(Z / 65536);
    X = Z - G * 65536;
    Z = F + G + 65535;
    G = Math.floor(Z / 65536);
    F = Z - G * 65536;
    Z = V + G + 65535;
    G = Math.floor(Z / 65536);
    V = Z - G * 65536;
    Z = K + G + 65535;
    G = Math.floor(Z / 65536);
    K = Z - G * 65536;
    Z = H + G + 65535;
    G = Math.floor(Z / 65536);
    H = Z - G * 65536;
    Z = z + G + 65535;
    G = Math.floor(Z / 65536);
    z = Z - G * 65536;
    Z = D + G + 65535;
    G = Math.floor(Z / 65536);
    D = Z - G * 65536;
    Z = C + G + 65535;
    G = Math.floor(Z / 65536);
    C = Z - G * 65536;
    Z = w + G + 65535;
    G = Math.floor(Z / 65536);
    w = Z - G * 65536;
    Z = L + G + 65535;
    G = Math.floor(Z / 65536);
    L = Z - G * 65536;
    Z = N + G + 65535;
    G = Math.floor(Z / 65536);
    N = Z - G * 65536;
    Z = T + G + 65535;
    G = Math.floor(Z / 65536);
    T = Z - G * 65536;
    Y += G - 1 + (G - 1) * 37;
    G = 1;
    Z = Y + G + 65535;
    G = Math.floor(Z / 65536);
    Y = Z - G * 65536;
    Z = I + G + 65535;
    G = Math.floor(Z / 65536);
    I = Z - G * 65536;
    Z = W + G + 65535;
    G = Math.floor(Z / 65536);
    W = Z - G * 65536;
    Z = J + G + 65535;
    G = Math.floor(Z / 65536);
    J = Z - G * 65536;
    Z = X + G + 65535;
    G = Math.floor(Z / 65536);
    X = Z - G * 65536;
    Z = F + G + 65535;
    G = Math.floor(Z / 65536);
    F = Z - G * 65536;
    Z = V + G + 65535;
    G = Math.floor(Z / 65536);
    V = Z - G * 65536;
    Z = K + G + 65535;
    G = Math.floor(Z / 65536);
    K = Z - G * 65536;
    Z = H + G + 65535;
    G = Math.floor(Z / 65536);
    H = Z - G * 65536;
    Z = z + G + 65535;
    G = Math.floor(Z / 65536);
    z = Z - G * 65536;
    Z = D + G + 65535;
    G = Math.floor(Z / 65536);
    D = Z - G * 65536;
    Z = C + G + 65535;
    G = Math.floor(Z / 65536);
    C = Z - G * 65536;
    Z = w + G + 65535;
    G = Math.floor(Z / 65536);
    w = Z - G * 65536;
    Z = L + G + 65535;
    G = Math.floor(Z / 65536);
    L = Z - G * 65536;
    Z = N + G + 65535;
    G = Math.floor(Z / 65536);
    N = Z - G * 65536;
    Z = T + G + 65535;
    G = Math.floor(Z / 65536);
    T = Z - G * 65536;
    Y += G - 1 + (G - 1) * 37;
    A[0] = Y;
    A[1] = I;
    A[2] = W;
    A[3] = J;
    A[4] = X;
    A[5] = F;
    A[6] = V;
    A[7] = K;
    A[8] = H;
    A[9] = z;
    A[10] = D;
    A[11] = C;
    A[12] = w;
    A[13] = L;
    A[14] = N;
    A[15] = T;
  }
}