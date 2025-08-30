(sL7, vSB) => {
  var J3 = _4();
  jb1();
  EL0();
  b5();
  vSB.exports = J3.aes = J3.aes || {};
  J3.aes.startEncrypting = function (A, B, Q, Z) {
    var G = _b1({
      key: A,
      output: Q,
      decrypt: false,
      mode: Z
    });
    G.start(B);
    return G;
  };
  J3.aes.createEncryptionCipher = function (A, B) {
    return _b1({
      key: A,
      output: null,
      decrypt: false,
      mode: B
    });
  };
  J3.aes.startDecrypting = function (A, B, Q, Z) {
    var G = _b1({
      key: A,
      output: Q,
      decrypt: true,
      mode: Z
    });
    G.start(B);
    return G;
  };
  J3.aes.createDecryptionCipher = function (A, B) {
    return _b1({
      key: A,
      output: null,
      decrypt: true,
      mode: B
    });
  };
  J3.aes.Algorithm = function (A, B) {
    if (!qL0) {
      _SB();
    }
    var Q = this;
    Q.name = A;
    Q.mode = new B({
      blockSize: 16,
      cipher: {
        encrypt: function (Z, G) {
          return wL0(Q._w, Z, G, false);
        },
        decrypt: function (Z, G) {
          return wL0(Q._w, Z, G, true);
        }
      }
    });
    Q._init = false;
  };
  J3.aes.Algorithm.prototype.initialize = function (A) {
    if (this._init) {
      return;
    }
    var B = A.key;
    var Q;
    if (typeof B === "string" && (B.length === 16 || B.length === 24 || B.length === 32)) {
      B = J3.util.createBuffer(B);
    } else if (J3.util.isArray(B) && (B.length === 16 || B.length === 24 || B.length === 32)) {
      Q = B;
      B = J3.util.createBuffer();
      for (var Z = 0; Z < Q.length; ++Z) {
        B.putByte(Q[Z]);
      }
    }
    if (!J3.util.isArray(B)) {
      Q = B;
      B = [];
      var G = Q.length();
      if (G === 16 || G === 24 || G === 32) {
        G = G >>> 2;
        for (var Z = 0; Z < G; ++Z) {
          B.push(Q.getInt32());
        }
      }
    }
    if (!J3.util.isArray(B) || B.length !== 4 && B.length !== 6 && B.length !== 8) {
      throw new Error("Invalid key parameter.");
    }
    var Y = this.mode.name;
    var I = ["CFB", "OFB", "CTR", "GCM"].indexOf(Y) !== -1;
    this._w = xSB(B, A.decrypt && !I);
    this._init = true;
  };
  J3.aes._expandKey = function (A, B) {
    if (!qL0) {
      _SB();
    }
    return xSB(A, B);
  };
  J3.aes._updateBlock = wL0;
  o11("AES-ECB", J3.cipher.modes.ecb);
  o11("AES-CBC", J3.cipher.modes.cbc);
  o11("AES-CFB", J3.cipher.modes.cfb);
  o11("AES-OFB", J3.cipher.modes.ofb);
  o11("AES-CTR", J3.cipher.modes.ctr);
  o11("AES-GCM", J3.cipher.modes.gcm);
  function o11(A, B) {
    function Q() {
      return new J3.aes.Algorithm(A, B);
    }
    J3.cipher.registerAlgorithm(A, Q);
  }
  var qL0 = false;
  var r11 = 4;
  var SV;
  var $L0;
  var kSB;
  var Fd;
  var nw;
  function _SB() {
    qL0 = true;
    kSB = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
    var A = new Array(256);
    for (var B = 0; B < 128; ++B) {
      A[B] = B << 1;
      A[B + 128] = B + 128 << 1 ^ 283;
    }
    SV = new Array(256);
    $L0 = new Array(256);
    Fd = new Array(4);
    nw = new Array(4);
    for (var B = 0; B < 4; ++B) {
      Fd[B] = new Array(256);
      nw[B] = new Array(256);
    }
    var Q = 0;
    var Z = 0;
    var G;
    var Y;
    var I;
    var W;
    var J;
    var X;
    var F;
    for (var B = 0; B < 256; ++B) {
      W = Z ^ Z << 1 ^ Z << 2 ^ Z << 3 ^ Z << 4;
      W = W >> 8 ^ W & 255 ^ 99;
      SV[Q] = W;
      $L0[W] = Q;
      J = A[W];
      G = A[Q];
      Y = A[G];
      I = A[Y];
      X = J << 24 ^ W << 16 ^ W << 8 ^ (W ^ J);
      F = (G ^ Y ^ I) << 24 ^ (Q ^ I) << 16 ^ (Q ^ Y ^ I) << 8 ^ (Q ^ G ^ I);
      for (var V = 0; V < 4; ++V) {
        Fd[V][Q] = X;
        nw[V][W] = F;
        X = X << 24 | X >>> 8;
        F = F << 24 | F >>> 8;
      }
      if (Q === 0) {
        Q = Z = 1;
      } else {
        Q = G ^ A[A[A[G ^ I]]];
        Z ^= A[A[Z]];
      }
    }
  }
  function xSB(A, B) {
    var Q = A.slice(0);
    var Z;
    var G = 1;
    var Y = Q.length;
    var I = Y + 6 + 1;
    var W = r11 * I;
    for (var J = Y; J < W; ++J) {
      Z = Q[J - 1];
      if (J % Y === 0) {
        Z = SV[Z >>> 16 & 255] << 24 ^ SV[Z >>> 8 & 255] << 16 ^ SV[Z & 255] << 8 ^ SV[Z >>> 24] ^ kSB[G] << 24;
        G++;
      } else if (Y > 6 && J % Y === 4) {
        Z = SV[Z >>> 24] << 24 ^ SV[Z >>> 16 & 255] << 16 ^ SV[Z >>> 8 & 255] << 8 ^ SV[Z & 255];
      }
      Q[J] = Q[J - Y] ^ Z;
    }
    if (B) {
      var X;
      var F = nw[0];
      var V = nw[1];
      var K = nw[2];
      var H = nw[3];
      var z = Q.slice(0);
      W = Q.length;
      for (var J = 0, D = W - r11; J < W; J += r11, D -= r11) {
        if (J === 0 || J === W - r11) {
          z[J] = Q[D];
          z[J + 1] = Q[D + 3];
          z[J + 2] = Q[D + 2];
          z[J + 3] = Q[D + 1];
        } else {
          for (var C = 0; C < r11; ++C) {
            X = Q[D + C];
            z[J + (-C & 3)] = F[SV[X >>> 24]] ^ V[SV[X >>> 16 & 255]] ^ K[SV[X >>> 8 & 255]] ^ H[SV[X & 255]];
          }
        }
      }
      Q = z;
    }
    return Q;
  }
  function wL0(A, B, Q, Z) {
    var G = A.length / 4 - 1;
    var Y;
    var I;
    var W;
    var J;
    var X;
    if (Z) {
      Y = nw[0];
      I = nw[1];
      W = nw[2];
      J = nw[3];
      X = $L0;
    } else {
      Y = Fd[0];
      I = Fd[1];
      W = Fd[2];
      J = Fd[3];
      X = SV;
    }
    var F;
    var V;
    var K;
    var H;
    var z;
    var D;
    var C;
    F = B[0] ^ A[0];
    V = B[Z ? 3 : 1] ^ A[1];
    K = B[2] ^ A[2];
    H = B[Z ? 1 : 3] ^ A[3];
    var w = 3;
    for (var L = 1; L < G; ++L) {
      z = Y[F >>> 24] ^ I[V >>> 16 & 255] ^ W[K >>> 8 & 255] ^ J[H & 255] ^ A[++w];
      D = Y[V >>> 24] ^ I[K >>> 16 & 255] ^ W[H >>> 8 & 255] ^ J[F & 255] ^ A[++w];
      C = Y[K >>> 24] ^ I[H >>> 16 & 255] ^ W[F >>> 8 & 255] ^ J[V & 255] ^ A[++w];
      H = Y[H >>> 24] ^ I[F >>> 16 & 255] ^ W[V >>> 8 & 255] ^ J[K & 255] ^ A[++w];
      F = z;
      V = D;
      K = C;
    }
    Q[0] = X[F >>> 24] << 24 ^ X[V >>> 16 & 255] << 16 ^ X[K >>> 8 & 255] << 8 ^ X[H & 255] ^ A[++w];
    Q[Z ? 3 : 1] = X[V >>> 24] << 24 ^ X[K >>> 16 & 255] << 16 ^ X[H >>> 8 & 255] << 8 ^ X[F & 255] ^ A[++w];
    Q[2] = X[K >>> 24] << 24 ^ X[H >>> 16 & 255] << 16 ^ X[F >>> 8 & 255] << 8 ^ X[V & 255] ^ A[++w];
    Q[Z ? 1 : 3] = X[H >>> 24] << 24 ^ X[F >>> 16 & 255] << 16 ^ X[V >>> 8 & 255] << 8 ^ X[K & 255] ^ A[++w];
  }
  function _b1(A) {
    A = A || {};
    var B = (A.mode || "CBC").toUpperCase();
    var Q = "AES-" + B;
    var Z;
    if (A.decrypt) {
      Z = J3.cipher.createDecipher(Q, A.key);
    } else {
      Z = J3.cipher.createCipher(Q, A.key);
    }
    var G = Z.start;
    Z.start = function (Y, I) {
      var W = null;
      if (I instanceof J3.util.ByteBuffer) {
        W = I;
        I = {};
      }
      I = I || {};
      I.output = W;
      I.iv = Y;
      G.call(Z, I);
    };
    return Z;
  }
}