(WM7, GjB) => {
  var EH = _4();
  b5();
  var PL0 = [217, 120, 249, 196, 25, 221, 181, 237, 40, 233, 253, 121, 74, 160, 216, 157, 198, 126, 55, 131, 43, 118, 83, 142, 98, 76, 100, 136, 68, 139, 251, 162, 23, 154, 89, 245, 135, 179, 79, 19, 97, 69, 109, 141, 9, 129, 125, 50, 189, 143, 64, 235, 134, 183, 123, 11, 240, 149, 33, 34, 92, 107, 78, 130, 84, 214, 101, 147, 206, 96, 178, 28, 115, 86, 192, 20, 167, 140, 241, 220, 18, 117, 202, 31, 59, 190, 228, 209, 66, 61, 212, 48, 163, 60, 182, 38, 111, 191, 14, 218, 70, 105, 7, 87, 39, 242, 29, 155, 188, 148, 67, 3, 248, 17, 199, 246, 144, 239, 62, 231, 6, 195, 213, 47, 200, 102, 30, 215, 8, 232, 234, 222, 128, 82, 238, 247, 132, 170, 114, 172, 53, 77, 106, 42, 150, 26, 210, 113, 90, 21, 73, 116, 75, 159, 208, 94, 4, 24, 164, 236, 194, 224, 65, 110, 15, 81, 203, 204, 36, 145, 175, 80, 161, 244, 112, 57, 153, 124, 58, 133, 35, 184, 180, 122, 252, 2, 54, 91, 37, 85, 151, 49, 45, 93, 250, 152, 227, 138, 146, 174, 5, 223, 41, 16, 103, 108, 186, 201, 211, 0, 230, 207, 225, 158, 168, 44, 99, 22, 1, 63, 88, 226, 137, 169, 13, 56, 52, 27, 171, 51, 255, 176, 187, 72, 12, 95, 185, 177, 205, 46, 197, 243, 219, 71, 229, 165, 156, 119, 10, 166, 32, 104, 254, 127, 193, 173];
  var QjB = [1, 2, 3, 5];
  function YK5(A, B) {
    return A << B & 65535 | (A & 65535) >> 16 - B;
  }
  function IK5(A, B) {
    return (A & 65535) >> B | A << 16 - B & 65535;
  }
  GjB.exports = EH.rc2 = EH.rc2 || {};
  EH.rc2.expandKey = function (A, B) {
    if (typeof A === "string") {
      A = EH.util.createBuffer(A);
    }
    B = B || 128;
    var Q = A;
    var Z = A.length();
    var G = B;
    var Y = Math.ceil(G / 8);
    var I = 255 >> (G & 7);
    var W;
    for (W = Z; W < 128; W++) {
      Q.putByte(PL0[Q.at(W - 1) + Q.at(W - Z) & 255]);
    }
    Q.setAt(128 - Y, PL0[Q.at(128 - Y) & I]);
    for (W = 127 - Y; W >= 0; W--) {
      Q.setAt(W, PL0[Q.at(W + 1) ^ Q.at(W + Y)]);
    }
    return Q;
  };
  function ZjB(A, B, Q) {
    var Z = false;
    var G = null;
    var Y = null;
    var I = null;
    var W;
    var J;
    var X;
    var F;
    var V = [];
    A = EH.rc2.expandKey(A, B);
    for (X = 0; X < 64; X++) {
      V.push(A.getInt16Le());
    }
    if (Q) {
      W = function (z) {
        for (X = 0; X < 4; X++) {
          z[X] += V[F] + (z[(X + 3) % 4] & z[(X + 2) % 4]) + (~z[(X + 3) % 4] & z[(X + 1) % 4]);
          z[X] = YK5(z[X], QjB[X]);
          F++;
        }
      };
      J = function (z) {
        for (X = 0; X < 4; X++) {
          z[X] += V[z[(X + 3) % 4] & 63];
        }
      };
    } else {
      W = function (z) {
        for (X = 3; X >= 0; X--) {
          z[X] = IK5(z[X], QjB[X]);
          z[X] -= V[F] + (z[(X + 3) % 4] & z[(X + 2) % 4]) + (~z[(X + 3) % 4] & z[(X + 1) % 4]);
          F--;
        }
      };
      J = function (z) {
        for (X = 3; X >= 0; X--) {
          z[X] -= V[z[(X + 3) % 4] & 63];
        }
      };
    }
    function K(z) {
      var D = [];
      for (X = 0; X < 4; X++) {
        var C = G.getInt16Le();
        if (I !== null) {
          if (Q) {
            C ^= I.getInt16Le();
          } else {
            I.putInt16Le(C);
          }
        }
        D.push(C & 65535);
      }
      F = Q ? 0 : 63;
      for (var w = 0; w < z.length; w++) {
        for (var L = 0; L < z[w][0]; L++) {
          z[w][1](D);
        }
      }
      for (X = 0; X < 4; X++) {
        if (I !== null) {
          if (Q) {
            I.putInt16Le(D[X]);
          } else {
            D[X] ^= I.getInt16Le();
          }
        }
        Y.putInt16Le(D[X]);
      }
    }
    var H = null;
    H = {
      start: function (z, D) {
        if (z) {
          if (typeof z === "string") {
            z = EH.util.createBuffer(z);
          }
        }
        Z = false;
        G = EH.util.createBuffer();
        Y = D || new EH.util.createBuffer();
        I = z;
        H.output = Y;
      },
      update: function (z) {
        if (!Z) {
          G.putBuffer(z);
        }
        while (G.length() >= 8) {
          K([[5, W], [1, J], [6, W], [1, J], [5, W]]);
        }
      },
      finish: function (z) {
        var D = true;
        if (Q) {
          if (z) {
            D = z(8, G, !Q);
          } else {
            var C = G.length() === 8 ? 8 : 8 - G.length();
            G.fillWithByte(C, C);
          }
        }
        if (D) {
          Z = true;
          H.update();
        }
        if (!Q) {
          D = G.length() === 0;
          if (D) {
            if (z) {
              D = z(8, Y, !Q);
            } else {
              var w = Y.length();
              var L = Y.at(w - 1);
              if (L > w) {
                D = false;
              } else {
                Y.truncate(L);
              }
            }
          }
        }
        return D;
      }
    };
    return H;
  }
  EH.rc2.startEncrypting = function (A, B, Q) {
    var Z = EH.rc2.createEncryptionCipher(A, 128);
    Z.start(B, Q);
    return Z;
  };
  EH.rc2.createEncryptionCipher = function (A, B) {
    return ZjB(A, B, true);
  };
  EH.rc2.startDecrypting = function (A, B, Q) {
    var Z = EH.rc2.createDecryptionCipher(A, 128);
    Z.start(B, Q);
    return Z;
  };
  EH.rc2.createDecryptionCipher = function (A, B) {
    return ZjB(A, B, false);
  };
}