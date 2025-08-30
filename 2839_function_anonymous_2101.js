(GM7, AjB) => {
  var aM = _4();
  pM();
  b5();
  var oSB = AjB.exports = aM.sha256 = aM.sha256 || {};
  aM.md.sha256 = aM.md.algorithms.sha256 = oSB;
  oSB.create = function () {
    if (!tSB) {
      ZK5();
    }
    var A = null;
    var B = aM.util.createBuffer();
    var Q = new Array(64);
    var Z = {
      algorithm: "sha256",
      blockLength: 64,
      digestLength: 32,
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
      B = aM.util.createBuffer();
      A = {
        h0: 1779033703,
        h1: 3144134277,
        h2: 1013904242,
        h3: 2773480762,
        h4: 1359893119,
        h5: 2600822924,
        h6: 528734635,
        h7: 1541459225
      };
      return Z;
    };
    Z.start();
    Z.update = function (G, Y) {
      if (Y === "utf8") {
        G = aM.util.encodeUtf8(G);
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
      rSB(A, Q, B);
      if (B.read > 2048 || B.length() === 0) {
        B.compact();
      }
      return Z;
    };
    Z.digest = function () {
      var G = aM.util.createBuffer();
      G.putBytes(B.bytes());
      var Y = Z.fullMessageLength[Z.fullMessageLength.length - 1] + Z.messageLengthSize;
      var I = Y & Z.blockLength - 1;
      G.putBytes(ML0.substr(0, Z.blockLength - I));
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
        h4: A.h4,
        h5: A.h5,
        h6: A.h6,
        h7: A.h7
      };
      rSB(V, Q, G);
      var K = aM.util.createBuffer();
      K.putInt32(V.h0);
      K.putInt32(V.h1);
      K.putInt32(V.h2);
      K.putInt32(V.h3);
      K.putInt32(V.h4);
      K.putInt32(V.h5);
      K.putInt32(V.h6);
      K.putInt32(V.h7);
      return K;
    };
    return Z;
  };
  var ML0 = null;
  var tSB = false;
  var eSB = null;
  function ZK5() {
    ML0 = String.fromCharCode(128);
    ML0 += aM.util.fillString(String.fromCharCode(0), 64);
    eSB = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
    tSB = true;
  }
  function rSB(A, B, Q) {
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    var X;
    var F;
    var V;
    var K;
    var H;
    var z;
    var D;
    var C;
    var w;
    var L = Q.length();
    while (L >= 64) {
      for (X = 0; X < 16; ++X) {
        B[X] = Q.getInt32();
      }
      for (; X < 64; ++X) {
        Z = B[X - 2];
        Z = (Z >>> 17 | Z << 15) ^ (Z >>> 19 | Z << 13) ^ Z >>> 10;
        G = B[X - 15];
        G = (G >>> 7 | G << 25) ^ (G >>> 18 | G << 14) ^ G >>> 3;
        B[X] = Z + B[X - 7] + G + B[X - 16] | 0;
      }
      F = A.h0;
      V = A.h1;
      K = A.h2;
      H = A.h3;
      z = A.h4;
      D = A.h5;
      C = A.h6;
      w = A.h7;
      for (X = 0; X < 64; ++X) {
        I = (z >>> 6 | z << 26) ^ (z >>> 11 | z << 21) ^ (z >>> 25 | z << 7);
        W = C ^ z & (D ^ C);
        Y = (F >>> 2 | F << 30) ^ (F >>> 13 | F << 19) ^ (F >>> 22 | F << 10);
        J = F & V | K & (F ^ V);
        Z = w + I + W + eSB[X] + B[X];
        G = Y + J;
        w = C;
        C = D;
        D = z;
        z = H + Z >>> 0;
        H = K;
        K = V;
        V = F;
        F = Z + G >>> 0;
      }
      A.h0 = A.h0 + F | 0;
      A.h1 = A.h1 + V | 0;
      A.h2 = A.h2 + K | 0;
      A.h3 = A.h3 + H | 0;
      A.h4 = A.h4 + z | 0;
      A.h5 = A.h5 + D | 0;
      A.h6 = A.h6 + C | 0;
      A.h7 = A.h7 + w | 0;
      L -= 64;
    }
  }
}