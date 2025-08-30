(PX7, gDB) => {
  gDB.exports = xDB(xDB);
  function xDB(A) {
    if (typeof Float32Array !== "undefined") {
      (function () {
        var B = new Float32Array([-0]);
        var Q = new Uint8Array(B.buffer);
        var Z = Q[3] === 128;
        function G(J, X, F) {
          B[0] = J;
          X[F] = Q[0];
          X[F + 1] = Q[1];
          X[F + 2] = Q[2];
          X[F + 3] = Q[3];
        }
        function Y(J, X, F) {
          B[0] = J;
          X[F] = Q[3];
          X[F + 1] = Q[2];
          X[F + 2] = Q[1];
          X[F + 3] = Q[0];
        }
        A.writeFloatLE = Z ? G : Y;
        A.writeFloatBE = Z ? Y : G;
        function I(J, X) {
          Q[0] = J[X];
          Q[1] = J[X + 1];
          Q[2] = J[X + 2];
          Q[3] = J[X + 3];
          return B[0];
        }
        function W(J, X) {
          Q[3] = J[X];
          Q[2] = J[X + 1];
          Q[1] = J[X + 2];
          Q[0] = J[X + 3];
          return B[0];
        }
        A.readFloatLE = Z ? I : W;
        A.readFloatBE = Z ? W : I;
      })();
    } else {
      (function () {
        function B(Z, G, Y, I) {
          var W = G < 0 ? 1 : 0;
          if (W) {
            G = -G;
          }
          if (G === 0) {
            Z(1 / G > 0 ? 0 : 2147483648, Y, I);
          } else if (isNaN(G)) {
            Z(2143289344, Y, I);
          } else if (G > 3.4028234663852886e+38) {
            Z((W << 31 | 2139095040) >>> 0, Y, I);
          } else if (G < 1.1754943508222875e-38) {
            Z((W << 31 | Math.round(G / 1.401298464324817e-45)) >>> 0, Y, I);
          } else {
            var J = Math.floor(Math.log(G) / Math.LN2);
            var X = Math.round(G * Math.pow(2, -J) * 8388608) & 8388607;
            Z((W << 31 | J + 127 << 23 | X) >>> 0, Y, I);
          }
        }
        A.writeFloatLE = B.bind(null, vDB);
        A.writeFloatBE = B.bind(null, bDB);
        function Q(Z, G, Y) {
          var I = Z(G, Y);
          var W = (I >> 31) * 2 + 1;
          var J = I >>> 23 & 255;
          var X = I & 8388607;
          if (J === 255) {
            if (X) {
              return NaN;
            } else {
              return W * Infinity;
            }
          } else if (J === 0) {
            return W * 1.401298464324817e-45 * X;
          } else {
            return W * Math.pow(2, J - 150) * (X + 8388608);
          }
        }
        A.readFloatLE = Q.bind(null, fDB);
        A.readFloatBE = Q.bind(null, hDB);
      })();
    }
    if (typeof Float64Array !== "undefined") {
      (function () {
        var B = new Float64Array([-0]);
        var Q = new Uint8Array(B.buffer);
        var Z = Q[7] === 128;
        function G(J, X, F) {
          B[0] = J;
          X[F] = Q[0];
          X[F + 1] = Q[1];
          X[F + 2] = Q[2];
          X[F + 3] = Q[3];
          X[F + 4] = Q[4];
          X[F + 5] = Q[5];
          X[F + 6] = Q[6];
          X[F + 7] = Q[7];
        }
        function Y(J, X, F) {
          B[0] = J;
          X[F] = Q[7];
          X[F + 1] = Q[6];
          X[F + 2] = Q[5];
          X[F + 3] = Q[4];
          X[F + 4] = Q[3];
          X[F + 5] = Q[2];
          X[F + 6] = Q[1];
          X[F + 7] = Q[0];
        }
        A.writeDoubleLE = Z ? G : Y;
        A.writeDoubleBE = Z ? Y : G;
        function I(J, X) {
          Q[0] = J[X];
          Q[1] = J[X + 1];
          Q[2] = J[X + 2];
          Q[3] = J[X + 3];
          Q[4] = J[X + 4];
          Q[5] = J[X + 5];
          Q[6] = J[X + 6];
          Q[7] = J[X + 7];
          return B[0];
        }
        function W(J, X) {
          Q[7] = J[X];
          Q[6] = J[X + 1];
          Q[5] = J[X + 2];
          Q[4] = J[X + 3];
          Q[3] = J[X + 4];
          Q[2] = J[X + 5];
          Q[1] = J[X + 6];
          Q[0] = J[X + 7];
          return B[0];
        }
        A.readDoubleLE = Z ? I : W;
        A.readDoubleBE = Z ? W : I;
      })();
    } else {
      (function () {
        function B(Z, G, Y, I, W, J) {
          var X = I < 0 ? 1 : 0;
          if (X) {
            I = -I;
          }
          if (I === 0) {
            Z(0, W, J + G);
            Z(1 / I > 0 ? 0 : 2147483648, W, J + Y);
          } else if (isNaN(I)) {
            Z(0, W, J + G);
            Z(2146959360, W, J + Y);
          } else if (I > 1.7976931348623157e+308) {
            Z(0, W, J + G);
            Z((X << 31 | 2146435072) >>> 0, W, J + Y);
          } else {
            var F;
            if (I < 2.2250738585072014e-308) {
              F = I / 5e-324;
              Z(F >>> 0, W, J + G);
              Z((X << 31 | F / 4294967296) >>> 0, W, J + Y);
            } else {
              var V = Math.floor(Math.log(I) / Math.LN2);
              if (V === 1024) {
                V = 1023;
              }
              F = I * Math.pow(2, -V);
              Z(F * 4503599627370496 >>> 0, W, J + G);
              Z((X << 31 | V + 1023 << 20 | F * 1048576 & 1048575) >>> 0, W, J + Y);
            }
          }
        }
        A.writeDoubleLE = B.bind(null, vDB, 0, 4);
        A.writeDoubleBE = B.bind(null, bDB, 4, 0);
        function Q(Z, G, Y, I, W) {
          var J = Z(I, W + G);
          var X = Z(I, W + Y);
          var F = (X >> 31) * 2 + 1;
          var V = X >>> 20 & 2047;
          var K = (X & 1048575) * 4294967296 + J;
          if (V === 2047) {
            if (K) {
              return NaN;
            } else {
              return F * Infinity;
            }
          } else if (V === 0) {
            return F * 5e-324 * K;
          } else {
            return F * Math.pow(2, V - 1075) * (K + 4503599627370496);
          }
        }
        A.readDoubleLE = Q.bind(null, fDB, 0, 4);
        A.readDoubleBE = Q.bind(null, hDB, 4, 0);
      })();
    }
    return A;
  }
  function vDB(A, B, Q) {
    B[Q] = A & 255;
    B[Q + 1] = A >>> 8 & 255;
    B[Q + 2] = A >>> 16 & 255;
    B[Q + 3] = A >>> 24;
  }
  function bDB(A, B, Q) {
    B[Q] = A >>> 24;
    B[Q + 1] = A >>> 16 & 255;
    B[Q + 2] = A >>> 8 & 255;
    B[Q + 3] = A & 255;
  }
  function fDB(A, B) {
    return (A[B] | A[B + 1] << 8 | A[B + 2] << 16 | A[B + 3] << 24) >>> 0;
  }
  function hDB(A, B) {
    return (A[B] << 24 | A[B + 1] << 16 | A[B + 2] << 8 | A[B + 3]) >>> 0;
  }
}