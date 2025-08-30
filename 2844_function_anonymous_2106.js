(XM7, CjB) => {
  var rM = _4();
  pM();
  b5();
  var zjB = CjB.exports = rM.sha1 = rM.sha1 || {};
  rM.md.sha1 = rM.md.algorithms.sha1 = zjB;
  zjB.create = function () {
    if (!DjB) {
      nH5();
    }
    var A = null;
    var B = rM.util.createBuffer();
    var Q = new Array(80);
    var Z = {
      algorithm: "sha1",
      blockLength: 64,
      digestLength: 20,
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
      B = rM.util.createBuffer();
      A = {
        h0: 1732584193,
        h1: 4023233417,
        h2: 2562383102,
        h3: 271733878,
        h4: 3285377520
      };
      return Z;
    };
    Z.start();
    Z.update = function (G, Y) {
      if (Y === "utf8") {
        G = rM.util.encodeUtf8(G);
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
      HjB(A, Q, B);
      if (B.read > 2048 || B.length() === 0) {
        B.compact();
      }
      return Z;
    };
    Z.digest = function () {
      var G = rM.util.createBuffer();
      G.putBytes(B.bytes());
      var Y = Z.fullMessageLength[Z.fullMessageLength.length - 1] + Z.messageLengthSize;
      var I = Y & Z.blockLength - 1;
      G.putBytes(_L0.substr(0, Z.blockLength - I));
      var W;
      var J;
      var X = Z.fullMessageLength[0] * 8;
      for (var F = 0; F < Z.fullMessageLength.length - 1; ++F) {
        W = Z.fullMessageLength[F + 1] * 8;
        J = W / 4294967296 >>> 0;
        X += J;
        G.putInt32(X >>> 0);
        X = W >>> 0;
      }
      G.putInt32(X);
      var V = {
        h0: A.h0,
        h1: A.h1,
        h2: A.h2,
        h3: A.h3,
        h4: A.h4
      };
      HjB(V, Q, G);
      var K = rM.util.createBuffer();
      K.putInt32(V.h0);
      K.putInt32(V.h1);
      K.putInt32(V.h2);
      K.putInt32(V.h3);
      K.putInt32(V.h4);
      return K;
    };
    return Z;
  };
  var _L0 = null;
  var DjB = false;
  function nH5() {
    _L0 = String.fromCharCode(128);
    _L0 += rM.util.fillString(String.fromCharCode(0), 64);
    DjB = true;
  }
  function HjB(A, B, Q) {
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
      J = A.h4;
      for (F = 0; F < 16; ++F) {
        Z = Q.getInt32();
        B[F] = Z;
        X = W ^ Y & (I ^ W);
        Z = (G << 5 | G >>> 27) + X + J + 1518500249 + Z;
        J = W;
        W = I;
        I = (Y << 30 | Y >>> 2) >>> 0;
        Y = G;
        G = Z;
      }
      for (; F < 20; ++F) {
        Z = B[F - 3] ^ B[F - 8] ^ B[F - 14] ^ B[F - 16];
        Z = Z << 1 | Z >>> 31;
        B[F] = Z;
        X = W ^ Y & (I ^ W);
        Z = (G << 5 | G >>> 27) + X + J + 1518500249 + Z;
        J = W;
        W = I;
        I = (Y << 30 | Y >>> 2) >>> 0;
        Y = G;
        G = Z;
      }
      for (; F < 32; ++F) {
        Z = B[F - 3] ^ B[F - 8] ^ B[F - 14] ^ B[F - 16];
        Z = Z << 1 | Z >>> 31;
        B[F] = Z;
        X = Y ^ I ^ W;
        Z = (G << 5 | G >>> 27) + X + J + 1859775393 + Z;
        J = W;
        W = I;
        I = (Y << 30 | Y >>> 2) >>> 0;
        Y = G;
        G = Z;
      }
      for (; F < 40; ++F) {
        Z = B[F - 6] ^ B[F - 16] ^ B[F - 28] ^ B[F - 32];
        Z = Z << 2 | Z >>> 30;
        B[F] = Z;
        X = Y ^ I ^ W;
        Z = (G << 5 | G >>> 27) + X + J + 1859775393 + Z;
        J = W;
        W = I;
        I = (Y << 30 | Y >>> 2) >>> 0;
        Y = G;
        G = Z;
      }
      for (; F < 60; ++F) {
        Z = B[F - 6] ^ B[F - 16] ^ B[F - 28] ^ B[F - 32];
        Z = Z << 2 | Z >>> 30;
        B[F] = Z;
        X = Y & I | W & (Y ^ I);
        Z = (G << 5 | G >>> 27) + X + J + 2400959708 + Z;
        J = W;
        W = I;
        I = (Y << 30 | Y >>> 2) >>> 0;
        Y = G;
        G = Z;
      }
      for (; F < 80; ++F) {
        Z = B[F - 6] ^ B[F - 16] ^ B[F - 28] ^ B[F - 32];
        Z = Z << 2 | Z >>> 30;
        B[F] = Z;
        X = Y ^ I ^ W;
        Z = (G << 5 | G >>> 27) + X + J + 3395469782 + Z;
        J = W;
        W = I;
        I = (Y << 30 | Y >>> 2) >>> 0;
        Y = G;
        G = Z;
      }
      A.h0 = A.h0 + G | 0;
      A.h1 = A.h1 + Y | 0;
      A.h2 = A.h2 + I | 0;
      A.h3 = A.h3 + W | 0;
      A.h4 = A.h4 + J | 0;
      V -= 64;
    }
  }
}