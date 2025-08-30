(AM7, lSB) => {
  var iM = _4();
  pM();
  b5();
  var dSB = lSB.exports = iM.md5 = iM.md5 || {};
  iM.md.md5 = iM.md.algorithms.md5 = dSB;
  dSB.create = function () {
    if (!cSB) {
      pV5();
    }
    var A = null;
    var B = iM.util.createBuffer();
    var Q = new Array(16);
    var Z = {
      algorithm: "md5",
      blockLength: 64,
      digestLength: 16,
      messageLength: 0,
      fullMessageLength: null,
      messageLengthSize: 8
    };
    Z.start = function () {
      Z.messageLength = 0;
      Z.fullMessageLength = Z.messageLength64 = [];
      var G = Z.messageLengthSize / 4;
      for (var Y = 0; Y < G; ++Y) {
        Z.fullMessageLength.push(0);
      }
      B = iM.util.createBuffer();
      A = {
        h0: 1732584193,
        h1: 4023233417,
        h2: 2562383102,
        h3: 271733878
      };
      return Z;
    };
    Z.start();
    Z.update = function (G, Y) {
      if (Y === "utf8") {
        G = iM.util.encodeUtf8(G);
      }
      var I = G.length;
      Z.messageLength += I;
      I = [I / 4294967296 >>> 0, I >>> 0];
      for (var W = Z.fullMessageLength.length - 1; W >= 0; --W) {
        Z.fullMessageLength[W] += I[1];
        I[1] = I[0] + (Z.fullMessageLength[W] / 4294967296 >>> 0);
        Z.fullMessageLength[W] = Z.fullMessageLength[W] >>> 0;
        I[0] = I[1] / 4294967296 >>> 0;
      }
      B.putBytes(G);
      mSB(A, Q, B);
      if (B.read > 2048 || B.length() === 0) {
        B.compact();
      }
      return Z;
    };
    Z.digest = function () {
      var G = iM.util.createBuffer();
      G.putBytes(B.bytes());
      var Y = Z.fullMessageLength[Z.fullMessageLength.length - 1] + Z.messageLengthSize;
      var I = Y & Z.blockLength - 1;
      G.putBytes(LL0.substr(0, Z.blockLength - I));
      var W;
      var J = 0;
      for (var X = Z.fullMessageLength.length - 1; X >= 0; --X) {
        W = Z.fullMessageLength[X] * 8 + J;
        J = W / 4294967296 >>> 0;
        G.putInt32Le(W >>> 0);
      }
      var F = {
        h0: A.h0,
        h1: A.h1,
        h2: A.h2,
        h3: A.h3
      };
      mSB(F, Q, G);
      var V = iM.util.createBuffer();
      V.putInt32Le(F.h0);
      V.putInt32Le(F.h1);
      V.putInt32Le(F.h2);
      V.putInt32Le(F.h3);
      return V;
    };
    return Z;
  };
  var LL0 = null;
  var bb1 = null;
  var cY1 = null;
  var e11 = null;
  var cSB = false;
  function pV5() {
    LL0 = String.fromCharCode(128);
    LL0 += iM.util.fillString(String.fromCharCode(0), 64);
    bb1 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 1, 6, 11, 0, 5, 10, 15, 4, 9, 14, 3, 8, 13, 2, 7, 12, 5, 8, 11, 14, 1, 4, 7, 10, 13, 0, 3, 6, 9, 12, 15, 2, 0, 7, 14, 5, 12, 3, 10, 1, 8, 15, 6, 13, 4, 11, 2, 9];
    cY1 = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
    e11 = new Array(64);
    for (var A = 0; A < 64; ++A) {
      e11[A] = Math.floor(Math.abs(Math.sin(A + 1)) * 4294967296);
    }
    cSB = true;
  }
  function mSB(A, B, Q) {
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    var X;
    var F;
    var V = Q.length();
    while (V >= 64) {
      G = A.h0;
      Y = A.h1;
      I = A.h2;
      W = A.h3;
      for (F = 0; F < 16; ++F) {
        B[F] = Q.getInt32Le();
        J = W ^ Y & (I ^ W);
        Z = G + J + e11[F] + B[F];
        X = cY1[F];
        G = W;
        W = I;
        I = Y;
        Y += Z << X | Z >>> 32 - X;
      }
      for (; F < 32; ++F) {
        J = I ^ W & (Y ^ I);
        Z = G + J + e11[F] + B[bb1[F]];
        X = cY1[F];
        G = W;
        W = I;
        I = Y;
        Y += Z << X | Z >>> 32 - X;
      }
      for (; F < 48; ++F) {
        J = Y ^ I ^ W;
        Z = G + J + e11[F] + B[bb1[F]];
        X = cY1[F];
        G = W;
        W = I;
        I = Y;
        Y += Z << X | Z >>> 32 - X;
      }
      for (; F < 64; ++F) {
        J = I ^ (Y | ~W);
        Z = G + J + e11[F] + B[bb1[F]];
        X = cY1[F];
        G = W;
        W = I;
        I = Y;
        Y += Z << X | Z >>> 32 - X;
      }
      A.h0 = A.h0 + G | 0;
      A.h1 = A.h1 + Y | 0;
      A.h2 = A.h2 + I | 0;
      A.h3 = A.h3 + W | 0;
      V -= 64;
    }
  }
}