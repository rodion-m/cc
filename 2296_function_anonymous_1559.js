(Ji2, Qj1) => {
  (function (A) {
    var B;
    var Q = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    var Z = Math.ceil;
    var G = Math.floor;
    var Y = "[BigNumber Error] ";
    var I = Y + "Number primitive has more than 15 significant digits: ";
    var W = 100000000000000;
    var J = 14;
    var X = 9007199254740991;
    var F = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1000000000000, 10000000000000];
    var V = 10000000;
    var K = 1000000000;
    function H(M) {
      var P;
      var _;
      var b;
      var j = H1.prototype = {
        constructor: H1,
        toString: null,
        valueOf: null
      };
      var l = new H1(1);
      var u = 20;
      var o = 4;
      var m = -7;
      var S = 21;
      var a = -10000000;
      var W1 = 10000000;
      var I1 = false;
      var P1 = 1;
      var n1 = 0;
      var Y0 = {
        prefix: "",
        groupSize: 3,
        secondaryGroupSize: 0,
        groupSeparator: ",",
        decimalSeparator: ".",
        fractionGroupSize: 0,
        fractionGroupSeparator: "\xA0",
        suffix: ""
      };
      var R0 = "0123456789abcdefghijklmnopqrstuvwxyz";
      var q0 = true;
      function H1(A1, G1) {
        var F1;
        var h1;
        var N1;
        var y1;
        var s1;
        var l1;
        var B0;
        var $0;
        var C1 = this;
        if (!(C1 instanceof H1)) {
          return new H1(A1, G1);
        }
        if (G1 == null) {
          if (A1 && A1._isBigNumber === true) {
            C1.s = A1.s;
            if (!A1.c || A1.e > W1) {
              C1.c = C1.e = null;
            } else if (A1.e < a) {
              C1.c = [C1.e = 0];
            } else {
              C1.e = A1.e;
              C1.c = A1.c.slice();
            }
            return;
          }
          if ((l1 = typeof A1 == "number") && A1 * 0 == 0) {
            C1.s = 1 / A1 < 0 ? (A1 = -A1, -1) : 1;
            if (A1 === ~~A1) {
              y1 = 0;
              s1 = A1;
              for (; s1 >= 10; y1++) {
                s1 /= 10;
              }
              if (y1 > W1) {
                C1.c = C1.e = null;
              } else {
                C1.e = y1;
                C1.c = [A1];
              }
              return;
            }
            $0 = String(A1);
          } else {
            if (!Q.test($0 = String(A1))) {
              return b(C1, $0, l1);
            }
            C1.s = $0.charCodeAt(0) == 45 ? ($0 = $0.slice(1), -1) : 1;
          }
          if ((y1 = $0.indexOf(".")) > -1) {
            $0 = $0.replace(".", "");
          }
          if ((s1 = $0.search(/e/i)) > 0) {
            if (y1 < 0) {
              y1 = s1;
            }
            y1 += +$0.slice(s1 + 1);
            $0 = $0.substring(0, s1);
          } else if (y1 < 0) {
            y1 = $0.length;
          }
        } else {
          w(G1, 2, R0.length, "Base");
          if (G1 == 10 && q0) {
            C1 = new H1(A1);
            return F0(C1, u + C1.e + 1, o);
          }
          $0 = String(A1);
          if (l1 = typeof A1 == "number") {
            if (A1 * 0 != 0) {
              return b(C1, $0, l1, G1);
            }
            C1.s = 1 / A1 < 0 ? ($0 = $0.slice(1), -1) : 1;
            if (H1.DEBUG && $0.replace(/^0\.0*|\./, "").length > 15) {
              throw Error(I + A1);
            }
          } else {
            C1.s = $0.charCodeAt(0) === 45 ? ($0 = $0.slice(1), -1) : 1;
          }
          F1 = R0.slice(0, G1);
          y1 = s1 = 0;
          for (B0 = $0.length; s1 < B0; s1++) {
            if (F1.indexOf(h1 = $0.charAt(s1)) < 0) {
              if (h1 == ".") {
                if (s1 > y1) {
                  y1 = B0;
                  continue;
                }
              } else if (!N1) {
                if ($0 == $0.toUpperCase() && ($0 = $0.toLowerCase()) || $0 == $0.toLowerCase() && ($0 = $0.toUpperCase())) {
                  N1 = true;
                  s1 = -1;
                  y1 = 0;
                  continue;
                }
              }
              return b(C1, String(A1), l1, G1);
            }
          }
          l1 = false;
          $0 = _($0, G1, 10, C1.s);
          if ((y1 = $0.indexOf(".")) > -1) {
            $0 = $0.replace(".", "");
          } else {
            y1 = $0.length;
          }
        }
        for (s1 = 0; $0.charCodeAt(s1) === 48; s1++);
        for (B0 = $0.length; $0.charCodeAt(--B0) === 48;);
        if ($0 = $0.slice(s1, ++B0)) {
          B0 -= s1;
          if (l1 && H1.DEBUG && B0 > 15 && (A1 > X || A1 !== G(A1))) {
            throw Error(I + C1.s * A1);
          }
          if ((y1 = y1 - s1 - 1) > W1) {
            C1.c = C1.e = null;
          } else if (y1 < a) {
            C1.c = [C1.e = 0];
          } else {
            C1.e = y1;
            C1.c = [];
            s1 = (y1 + 1) % J;
            if (y1 < 0) {
              s1 += J;
            }
            if (s1 < B0) {
              if (s1) {
                C1.c.push(+$0.slice(0, s1));
              }
              for (B0 -= J; s1 < B0;) {
                C1.c.push(+$0.slice(s1, s1 += J));
              }
              s1 = J - ($0 = $0.slice(s1)).length;
            } else {
              s1 -= B0;
            }
            for (; s1--; $0 += "0");
            C1.c.push(+$0);
          }
        } else {
          C1.c = [C1.e = 0];
        }
      }
      H1.clone = H;
      H1.ROUND_UP = 0;
      H1.ROUND_DOWN = 1;
      H1.ROUND_CEIL = 2;
      H1.ROUND_FLOOR = 3;
      H1.ROUND_HALF_UP = 4;
      H1.ROUND_HALF_DOWN = 5;
      H1.ROUND_HALF_EVEN = 6;
      H1.ROUND_HALF_CEIL = 7;
      H1.ROUND_HALF_FLOOR = 8;
      H1.EUCLID = 9;
      H1.config = H1.set = function (A1) {
        var G1;
        var F1;
        if (A1 != null) {
          if (typeof A1 == "object") {
            if (A1.hasOwnProperty(G1 = "DECIMAL_PLACES")) {
              F1 = A1[G1];
              w(F1, 0, K, G1);
              u = F1;
            }
            if (A1.hasOwnProperty(G1 = "ROUNDING_MODE")) {
              F1 = A1[G1];
              w(F1, 0, 8, G1);
              o = F1;
            }
            if (A1.hasOwnProperty(G1 = "EXPONENTIAL_AT")) {
              F1 = A1[G1];
              if (F1 && F1.pop) {
                w(F1[0], -K, 0, G1);
                w(F1[1], 0, K, G1);
                m = F1[0];
                S = F1[1];
              } else {
                w(F1, -K, K, G1);
                m = -(S = F1 < 0 ? -F1 : F1);
              }
            }
            if (A1.hasOwnProperty(G1 = "RANGE")) {
              F1 = A1[G1];
              if (F1 && F1.pop) {
                w(F1[0], -K, -1, G1);
                w(F1[1], 1, K, G1);
                a = F1[0];
                W1 = F1[1];
              } else {
                w(F1, -K, K, G1);
                if (F1) {
                  a = -(W1 = F1 < 0 ? -F1 : F1);
                } else {
                  throw Error(Y + G1 + " cannot be zero: " + F1);
                }
              }
            }
            if (A1.hasOwnProperty(G1 = "CRYPTO")) {
              F1 = A1[G1];
              if (F1 === !!F1) {
                if (F1) {
                  if (typeof crypto != "undefined" && crypto && (crypto.getRandomValues || crypto.randomBytes)) {
                    I1 = F1;
                  } else {
                    I1 = !F1;
                    throw Error(Y + "crypto unavailable");
                  }
                } else {
                  I1 = F1;
                }
              } else {
                throw Error(Y + G1 + " not true or false: " + F1);
              }
            }
            if (A1.hasOwnProperty(G1 = "MODULO_MODE")) {
              F1 = A1[G1];
              w(F1, 0, 9, G1);
              P1 = F1;
            }
            if (A1.hasOwnProperty(G1 = "POW_PRECISION")) {
              F1 = A1[G1];
              w(F1, 0, K, G1);
              n1 = F1;
            }
            if (A1.hasOwnProperty(G1 = "FORMAT")) {
              F1 = A1[G1];
              if (typeof F1 == "object") {
                Y0 = F1;
              } else {
                throw Error(Y + G1 + " not an object: " + F1);
              }
            }
            if (A1.hasOwnProperty(G1 = "ALPHABET")) {
              F1 = A1[G1];
              if (typeof F1 == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(F1)) {
                q0 = F1.slice(0, 10) == "0123456789";
                R0 = F1;
              } else {
                throw Error(Y + G1 + " invalid: " + F1);
              }
            }
          } else {
            throw Error(Y + "Object expected: " + A1);
          }
        }
        return {
          DECIMAL_PLACES: u,
          ROUNDING_MODE: o,
          EXPONENTIAL_AT: [m, S],
          RANGE: [a, W1],
          CRYPTO: I1,
          MODULO_MODE: P1,
          POW_PRECISION: n1,
          FORMAT: Y0,
          ALPHABET: R0
        };
      };
      H1.isBigNumber = function (A1) {
        if (!A1 || A1._isBigNumber !== true) {
          return false;
        }
        if (!H1.DEBUG) {
          return true;
        }
        var G1;
        var F1;
        var h1 = A1.c;
        var N1 = A1.e;
        var y1 = A1.s;
        A: if ({}.toString.call(h1) == "[object Array]") {
          if ((y1 === 1 || y1 === -1) && N1 >= -K && N1 <= K && N1 === G(N1)) {
            if (h1[0] === 0) {
              if (N1 === 0 && h1.length === 1) {
                return true;
              }
              break A;
            }
            G1 = (N1 + 1) % J;
            if (G1 < 1) {
              G1 += J;
            }
            if (String(h1[0]).length == G1) {
              for (G1 = 0; G1 < h1.length; G1++) {
                F1 = h1[G1];
                if (F1 < 0 || F1 >= W || F1 !== G(F1)) {
                  break A;
                }
              }
              if (F1 !== 0) {
                return true;
              }
            }
          }
        } else if (h1 === null && N1 === null && (y1 === null || y1 === 1 || y1 === -1)) {
          return true;
        }
        throw Error(Y + "Invalid BigNumber: " + A1);
      };
      H1.maximum = H1.max = function () {
        return k1(arguments, -1);
      };
      H1.minimum = H1.min = function () {
        return k1(arguments, 1);
      };
      H1.random = function () {
        var A1 = 9007199254740992;
        var G1 = Math.random() * A1 & 2097151 ? function () {
          return G(Math.random() * A1);
        } : function () {
          return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0);
        };
        return function (F1) {
          var h1;
          var N1;
          var y1;
          var s1;
          var l1;
          var B0 = 0;
          var $0 = [];
          var C1 = new H1(l);
          if (F1 == null) {
            F1 = u;
          } else {
            w(F1, 0, K);
          }
          s1 = Z(F1 / J);
          if (I1) {
            if (crypto.getRandomValues) {
              h1 = crypto.getRandomValues(new Uint32Array(s1 *= 2));
              while (B0 < s1) {
                l1 = h1[B0] * 131072 + (h1[B0 + 1] >>> 11);
                if (l1 >= 9000000000000000) {
                  N1 = crypto.getRandomValues(new Uint32Array(2));
                  h1[B0] = N1[0];
                  h1[B0 + 1] = N1[1];
                } else {
                  $0.push(l1 % 100000000000000);
                  B0 += 2;
                }
              }
              B0 = s1 / 2;
            } else if (crypto.randomBytes) {
              h1 = crypto.randomBytes(s1 *= 7);
              while (B0 < s1) {
                l1 = (h1[B0] & 31) * 281474976710656 + h1[B0 + 1] * 1099511627776 + h1[B0 + 2] * 4294967296 + h1[B0 + 3] * 16777216 + (h1[B0 + 4] << 16) + (h1[B0 + 5] << 8) + h1[B0 + 6];
                if (l1 >= 9000000000000000) {
                  crypto.randomBytes(7).copy(h1, B0);
                } else {
                  $0.push(l1 % 100000000000000);
                  B0 += 7;
                }
              }
              B0 = s1 / 7;
            } else {
              I1 = false;
              throw Error(Y + "crypto unavailable");
            }
          }
          if (!I1) {
            while (B0 < s1) {
              l1 = G1();
              if (l1 < 9000000000000000) {
                $0[B0++] = l1 % 100000000000000;
              }
            }
          }
          s1 = $0[--B0];
          F1 %= J;
          if (s1 && F1) {
            l1 = F[J - F1];
            $0[B0] = G(s1 / l1) * l1;
          }
          for (; $0[B0] === 0; B0--) {
            $0.pop();
          }
          if (B0 < 0) {
            $0 = [y1 = 0];
          } else {
            for (y1 = -1; $0[0] === 0; y1 -= J) {
              $0.splice(0, 1);
            }
            B0 = 1;
            l1 = $0[0];
            for (; l1 >= 10; B0++) {
              l1 /= 10;
            }
            if (B0 < J) {
              y1 -= J - B0;
            }
          }
          C1.e = y1;
          C1.c = $0;
          return C1;
        };
      }();
      H1.sum = function () {
        var A1 = 1;
        var G1 = arguments;
        var F1 = new H1(G1[0]);
        while (A1 < G1.length) {
          F1 = F1.plus(G1[A1++]);
        }
        return F1;
      };
      _ = function () {
        var A1 = "0123456789";
        function G1(F1, h1, N1, y1) {
          var s1;
          var l1 = [0];
          var B0;
          var $0 = 0;
          var C1 = F1.length;
          while ($0 < C1) {
            for (B0 = l1.length; B0--; l1[B0] *= h1);
            l1[0] += y1.indexOf(F1.charAt($0++));
            for (s1 = 0; s1 < l1.length; s1++) {
              if (l1[s1] > N1 - 1) {
                if (l1[s1 + 1] == null) {
                  l1[s1 + 1] = 0;
                }
                l1[s1 + 1] += l1[s1] / N1 | 0;
                l1[s1] %= N1;
              }
            }
          }
          return l1.reverse();
        }
        return function (F1, h1, N1, y1, s1) {
          var l1;
          var B0;
          var $0;
          var C1;
          var r1;
          var f0;
          var T0;
          var r0;
          var MA = F1.indexOf(".");
          var FA = u;
          var vA = o;
          if (MA >= 0) {
            C1 = n1;
            n1 = 0;
            F1 = F1.replace(".", "");
            r0 = new H1(h1);
            f0 = r0.pow(F1.length - MA);
            n1 = C1;
            r0.c = G1(T(D(f0.c), f0.e, "0"), 10, N1, A1);
            r0.e = r0.c.length;
          }
          T0 = G1(F1, h1, N1, s1 ? (l1 = R0, A1) : (l1 = A1, R0));
          $0 = C1 = T0.length;
          for (; T0[--C1] == 0; T0.pop());
          if (!T0[0]) {
            return l1.charAt(0);
          }
          if (MA < 0) {
            --$0;
          } else {
            f0.c = T0;
            f0.e = $0;
            f0.s = y1;
            f0 = P(f0, r0, FA, vA, N1);
            T0 = f0.c;
            r1 = f0.r;
            $0 = f0.e;
          }
          B0 = $0 + FA + 1;
          MA = T0[B0];
          C1 = N1 / 2;
          r1 = r1 || B0 < 0 || T0[B0 + 1] != null;
          r1 = vA < 4 ? (MA != null || r1) && (vA == 0 || vA == (f0.s < 0 ? 3 : 2)) : MA > C1 || MA == C1 && (vA == 4 || r1 || vA == 6 && T0[B0 - 1] & 1 || vA == (f0.s < 0 ? 8 : 7));
          if (B0 < 1 || !T0[0]) {
            F1 = r1 ? T(l1.charAt(1), -FA, l1.charAt(0)) : l1.charAt(0);
          } else {
            T0.length = B0;
            if (r1) {
              for (--N1; ++T0[--B0] > N1;) {
                T0[B0] = 0;
                if (!B0) {
                  ++$0;
                  T0 = [1].concat(T0);
                }
              }
            }
            for (C1 = T0.length; !T0[--C1];);
            MA = 0;
            F1 = "";
            for (; MA <= C1; F1 += l1.charAt(T0[MA++]));
            F1 = T(F1, $0, l1.charAt(0));
          }
          return F1;
        };
      }();
      P = function () {
        function A1(h1, N1, y1) {
          var s1;
          var l1;
          var B0;
          var $0;
          var C1 = 0;
          var r1 = h1.length;
          var f0 = N1 % V;
          var T0 = N1 / V | 0;
          for (h1 = h1.slice(); r1--;) {
            B0 = h1[r1] % V;
            $0 = h1[r1] / V | 0;
            s1 = T0 * B0 + $0 * f0;
            l1 = f0 * B0 + s1 % V * V + C1;
            C1 = (l1 / y1 | 0) + (s1 / V | 0) + T0 * $0;
            h1[r1] = l1 % y1;
          }
          if (C1) {
            h1 = [C1].concat(h1);
          }
          return h1;
        }
        function G1(h1, N1, y1, s1) {
          var l1;
          var B0;
          if (y1 != s1) {
            B0 = y1 > s1 ? 1 : -1;
          } else {
            for (l1 = B0 = 0; l1 < y1; l1++) {
              if (h1[l1] != N1[l1]) {
                B0 = h1[l1] > N1[l1] ? 1 : -1;
                break;
              }
            }
          }
          return B0;
        }
        function F1(h1, N1, y1, s1) {
          var l1 = 0;
          while (y1--) {
            h1[y1] -= l1;
            l1 = h1[y1] < N1[y1] ? 1 : 0;
            h1[y1] = l1 * s1 + h1[y1] - N1[y1];
          }
          for (; !h1[0] && h1.length > 1; h1.splice(0, 1));
        }
        return function (h1, N1, y1, s1, l1) {
          var B0;
          var $0;
          var C1;
          var r1;
          var f0;
          var T0;
          var r0;
          var MA;
          var FA;
          var vA;
          var fA;
          var QB;
          var Q5;
          var mA;
          var Z2;
          var B2;
          var F2;
          var bA = h1.s == N1.s ? 1 : -1;
          var T2 = h1.c;
          var dB = N1.c;
          if (!T2 || !T2[0] || !dB || !dB[0]) {
            return new H1(!h1.s || !N1.s || (T2 ? dB && T2[0] == dB[0] : !dB) ? NaN : T2 && T2[0] == 0 || !dB ? bA * 0 : bA / 0);
          }
          MA = new H1(bA);
          FA = MA.c = [];
          $0 = h1.e - N1.e;
          bA = y1 + $0 + 1;
          if (!l1) {
            l1 = W;
            $0 = z(h1.e / J) - z(N1.e / J);
            bA = bA / J | 0;
          }
          for (C1 = 0; dB[C1] == (T2[C1] || 0); C1++);
          if (dB[C1] > (T2[C1] || 0)) {
            $0--;
          }
          if (bA < 0) {
            FA.push(1);
            r1 = true;
          } else {
            mA = T2.length;
            B2 = dB.length;
            C1 = 0;
            bA += 2;
            f0 = G(l1 / (dB[0] + 1));
            if (f0 > 1) {
              dB = A1(dB, f0, l1);
              T2 = A1(T2, f0, l1);
              B2 = dB.length;
              mA = T2.length;
            }
            Q5 = B2;
            vA = T2.slice(0, B2);
            fA = vA.length;
            for (; fA < B2; vA[fA++] = 0);
            F2 = dB.slice();
            F2 = [0].concat(F2);
            Z2 = dB[0];
            if (dB[1] >= l1 / 2) {
              Z2++;
            }
            do {
              f0 = 0;
              B0 = G1(dB, vA, B2, fA);
              if (B0 < 0) {
                QB = vA[0];
                if (B2 != fA) {
                  QB = QB * l1 + (vA[1] || 0);
                }
                f0 = G(QB / Z2);
                if (f0 > 1) {
                  if (f0 >= l1) {
                    f0 = l1 - 1;
                  }
                  T0 = A1(dB, f0, l1);
                  r0 = T0.length;
                  fA = vA.length;
                  while (G1(T0, vA, r0, fA) == 1) {
                    f0--;
                    F1(T0, B2 < r0 ? F2 : dB, r0, l1);
                    r0 = T0.length;
                    B0 = 1;
                  }
                } else {
                  if (f0 == 0) {
                    B0 = f0 = 1;
                  }
                  T0 = dB.slice();
                  r0 = T0.length;
                }
                if (r0 < fA) {
                  T0 = [0].concat(T0);
                }
                F1(vA, T0, fA, l1);
                fA = vA.length;
                if (B0 == -1) {
                  while (G1(dB, vA, B2, fA) < 1) {
                    f0++;
                    F1(vA, B2 < fA ? F2 : dB, fA, l1);
                    fA = vA.length;
                  }
                }
              } else if (B0 === 0) {
                f0++;
                vA = [0];
              }
              FA[C1++] = f0;
              if (vA[0]) {
                vA[fA++] = T2[Q5] || 0;
              } else {
                vA = [T2[Q5]];
                fA = 1;
              }
            } while ((Q5++ < mA || vA[0] != null) && bA--);
            r1 = vA[0] != null;
            if (!FA[0]) {
              FA.splice(0, 1);
            }
          }
          if (l1 == W) {
            C1 = 1;
            bA = FA[0];
            for (; bA >= 10; C1++) {
              bA /= 10;
            }
            F0(MA, y1 + (MA.e = C1 + $0 * J - 1) + 1, s1, r1);
          } else {
            MA.e = $0;
            MA.r = +r1;
          }
          return MA;
        };
      }();
      function m1(A1, G1, F1, h1) {
        var N1;
        var y1;
        var s1;
        var l1;
        var B0;
        if (F1 == null) {
          F1 = o;
        } else {
          w(F1, 0, 8);
        }
        if (!A1.c) {
          return A1.toString();
        }
        N1 = A1.c[0];
        s1 = A1.e;
        if (G1 == null) {
          B0 = D(A1.c);
          B0 = h1 == 1 || h1 == 2 && (s1 <= m || s1 >= S) ? N(B0, s1) : T(B0, s1, "0");
        } else {
          A1 = F0(new H1(A1), G1, F1);
          y1 = A1.e;
          B0 = D(A1.c);
          l1 = B0.length;
          if (h1 == 1 || h1 == 2 && (G1 <= y1 || y1 <= m)) {
            for (; l1 < G1; l1++) {
              B0 += "0";
            }
            B0 = N(B0, y1);
          } else {
            G1 -= s1;
            B0 = T(B0, y1, "0");
            if (y1 + 1 > l1) {
              if (--G1 > 0) {
                for (B0 += "."; G1--; B0 += "0");
              }
            } else {
              G1 += y1 - l1;
              if (G1 > 0) {
                if (y1 + 1 == l1) {
                  B0 += ".";
                }
                for (; G1--; B0 += "0");
              }
            }
          }
        }
        if (A1.s < 0 && N1) {
          return "-" + B0;
        } else {
          return B0;
        }
      }
      function k1(A1, G1) {
        var F1;
        var h1;
        var N1 = 1;
        var y1 = new H1(A1[0]);
        for (; N1 < A1.length; N1++) {
          h1 = new H1(A1[N1]);
          if (!h1.s || (F1 = C(y1, h1)) === G1 || F1 === 0 && y1.s === G1) {
            y1 = h1;
          }
        }
        return y1;
      }
      function I0(A1, G1, F1) {
        var h1 = 1;
        var N1 = G1.length;
        for (; !G1[--N1]; G1.pop());
        for (N1 = G1[0]; N1 >= 10; h1++) {
          N1 /= 10;
        }
        if ((F1 = h1 + F1 * J - 1) > W1) {
          A1.c = A1.e = null;
        } else if (F1 < a) {
          A1.c = [A1.e = 0];
        } else {
          A1.e = F1;
          A1.c = G1;
        }
        return A1;
      }
      b = function () {
        var A1 = /^(-?)0([xbo])(?=\w[\w.]*$)/i;
        var G1 = /^([^.]+)\.$/;
        var F1 = /^\.([^.]+)$/;
        var h1 = /^-?(Infinity|NaN)$/;
        var N1 = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
        return function (y1, s1, l1, B0) {
          var $0;
          var C1 = l1 ? s1 : s1.replace(N1, "");
          if (h1.test(C1)) {
            y1.s = isNaN(C1) ? null : C1 < 0 ? -1 : 1;
          } else {
            if (!l1) {
              C1 = C1.replace(A1, function (r1, f0, T0) {
                $0 = (T0 = T0.toLowerCase()) == "x" ? 16 : T0 == "b" ? 2 : 8;
                if (!B0 || B0 == $0) {
                  return f0;
                } else {
                  return r1;
                }
              });
              if (B0) {
                $0 = B0;
                C1 = C1.replace(G1, "$1").replace(F1, "0.$1");
              }
              if (s1 != C1) {
                return new H1(C1, $0);
              }
            }
            if (H1.DEBUG) {
              throw Error(Y + "Not a" + (B0 ? " base " + B0 : "") + " number: " + s1);
            }
            y1.s = null;
          }
          y1.c = y1.e = null;
        };
      }();
      function F0(A1, G1, F1, h1) {
        var N1;
        var y1;
        var s1;
        var l1;
        var B0;
        var $0;
        var C1;
        var r1 = A1.c;
        var f0 = F;
        if (r1) {
          A: {
            N1 = 1;
            l1 = r1[0];
            for (; l1 >= 10; N1++) {
              l1 /= 10;
            }
            y1 = G1 - N1;
            if (y1 < 0) {
              y1 += J;
              s1 = G1;
              B0 = r1[$0 = 0];
              C1 = G(B0 / f0[N1 - s1 - 1] % 10);
            } else {
              $0 = Z((y1 + 1) / J);
              if ($0 >= r1.length) {
                if (h1) {
                  for (; r1.length <= $0; r1.push(0));
                  B0 = C1 = 0;
                  N1 = 1;
                  y1 %= J;
                  s1 = y1 - J + 1;
                } else {
                  break A;
                }
              } else {
                B0 = l1 = r1[$0];
                for (N1 = 1; l1 >= 10; N1++) {
                  l1 /= 10;
                }
                y1 %= J;
                s1 = y1 - J + N1;
                C1 = s1 < 0 ? 0 : G(B0 / f0[N1 - s1 - 1] % 10);
              }
            }
            h1 = h1 || G1 < 0 || r1[$0 + 1] != null || (s1 < 0 ? B0 : B0 % f0[N1 - s1 - 1]);
            h1 = F1 < 4 ? (C1 || h1) && (F1 == 0 || F1 == (A1.s < 0 ? 3 : 2)) : C1 > 5 || C1 == 5 && (F1 == 4 || h1 || F1 == 6 && (y1 > 0 ? s1 > 0 ? B0 / f0[N1 - s1] : 0 : r1[$0 - 1]) % 10 & 1 || F1 == (A1.s < 0 ? 8 : 7));
            if (G1 < 1 || !r1[0]) {
              r1.length = 0;
              if (h1) {
                G1 -= A1.e + 1;
                r1[0] = f0[(J - G1 % J) % J];
                A1.e = -G1 || 0;
              } else {
                r1[0] = A1.e = 0;
              }
              return A1;
            }
            if (y1 == 0) {
              r1.length = $0;
              l1 = 1;
              $0--;
            } else {
              r1.length = $0 + 1;
              l1 = f0[J - y1];
              r1[$0] = s1 > 0 ? G(B0 / f0[N1 - s1] % f0[s1]) * l1 : 0;
            }
            if (h1) {
              while (true) {
                if ($0 == 0) {
                  y1 = 1;
                  s1 = r1[0];
                  for (; s1 >= 10; y1++) {
                    s1 /= 10;
                  }
                  s1 = r1[0] += l1;
                  for (l1 = 1; s1 >= 10; l1++) {
                    s1 /= 10;
                  }
                  if (y1 != l1) {
                    A1.e++;
                    if (r1[0] == W) {
                      r1[0] = 1;
                    }
                  }
                  break;
                } else {
                  r1[$0] += l1;
                  if (r1[$0] != W) {
                    break;
                  }
                  r1[$0--] = 0;
                  l1 = 1;
                }
              }
            }
            for (y1 = r1.length; r1[--y1] === 0; r1.pop());
          }
          if (A1.e > W1) {
            A1.c = A1.e = null;
          } else if (A1.e < a) {
            A1.c = [A1.e = 0];
          }
        }
        return A1;
      }
      function H0(A1) {
        var G1;
        var F1 = A1.e;
        if (F1 === null) {
          return A1.toString();
        }
        G1 = D(A1.c);
        G1 = F1 <= m || F1 >= S ? N(G1, F1) : T(G1, F1, "0");
        if (A1.s < 0) {
          return "-" + G1;
        } else {
          return G1;
        }
      }
      j.absoluteValue = j.abs = function () {
        var A1 = new H1(this);
        if (A1.s < 0) {
          A1.s = 1;
        }
        return A1;
      };
      j.comparedTo = function (A1, G1) {
        return C(this, new H1(A1, G1));
      };
      j.decimalPlaces = j.dp = function (A1, G1) {
        var F1;
        var h1;
        var N1;
        var y1 = this;
        if (A1 != null) {
          w(A1, 0, K);
          if (G1 == null) {
            G1 = o;
          } else {
            w(G1, 0, 8);
          }
          return F0(new H1(y1), A1 + y1.e + 1, G1);
        }
        if (!(F1 = y1.c)) {
          return null;
        }
        h1 = ((N1 = F1.length - 1) - z(this.e / J)) * J;
        if (N1 = F1[N1]) {
          for (; N1 % 10 == 0; h1--) {
            N1 /= 10;
          }
        }
        if (h1 < 0) {
          h1 = 0;
        }
        return h1;
      };
      j.dividedBy = j.div = function (A1, G1) {
        return P(this, new H1(A1, G1), u, o);
      };
      j.dividedToIntegerBy = j.idiv = function (A1, G1) {
        return P(this, new H1(A1, G1), 0, 1);
      };
      j.exponentiatedBy = j.pow = function (A1, G1) {
        var F1;
        var h1;
        var N1;
        var y1;
        var s1;
        var l1;
        var B0;
        var $0;
        var C1;
        var r1 = this;
        A1 = new H1(A1);
        if (A1.c && !A1.isInteger()) {
          throw Error(Y + "Exponent not an integer: " + H0(A1));
        }
        if (G1 != null) {
          G1 = new H1(G1);
        }
        l1 = A1.e > 14;
        if (!r1.c || !r1.c[0] || r1.c[0] == 1 && !r1.e && r1.c.length == 1 || !A1.c || !A1.c[0]) {
          C1 = new H1(Math.pow(+H0(r1), l1 ? A1.s * (2 - L(A1)) : +H0(A1)));
          if (G1) {
            return C1.mod(G1);
          } else {
            return C1;
          }
        }
        B0 = A1.s < 0;
        if (G1) {
          if (G1.c ? !G1.c[0] : !G1.s) {
            return new H1(NaN);
          }
          h1 = !B0 && r1.isInteger() && G1.isInteger();
          if (h1) {
            r1 = r1.mod(G1);
          }
        } else if (A1.e > 9 && (r1.e > 0 || r1.e < -1 || (r1.e == 0 ? r1.c[0] > 1 || l1 && r1.c[1] >= 240000000 : r1.c[0] < 80000000000000 || l1 && r1.c[0] <= 99999750000000))) {
          y1 = r1.s < 0 && L(A1) ? -0 : 0;
          if (r1.e > -1) {
            y1 = 1 / y1;
          }
          return new H1(B0 ? 1 / y1 : y1);
        } else if (n1) {
          y1 = Z(n1 / J + 2);
        }
        if (l1) {
          F1 = new H1(0.5);
          if (B0) {
            A1.s = 1;
          }
          $0 = L(A1);
        } else {
          N1 = Math.abs(+H0(A1));
          $0 = N1 % 2;
        }
        C1 = new H1(l);
        while (true) {
          if ($0) {
            C1 = C1.times(r1);
            if (!C1.c) {
              break;
            }
            if (y1) {
              if (C1.c.length > y1) {
                C1.c.length = y1;
              }
            } else if (h1) {
              C1 = C1.mod(G1);
            }
          }
          if (N1) {
            N1 = G(N1 / 2);
            if (N1 === 0) {
              break;
            }
            $0 = N1 % 2;
          } else {
            A1 = A1.times(F1);
            F0(A1, A1.e + 1, 1);
            if (A1.e > 14) {
              $0 = L(A1);
            } else {
              N1 = +H0(A1);
              if (N1 === 0) {
                break;
              }
              $0 = N1 % 2;
            }
          }
          r1 = r1.times(r1);
          if (y1) {
            if (r1.c && r1.c.length > y1) {
              r1.c.length = y1;
            }
          } else if (h1) {
            r1 = r1.mod(G1);
          }
        }
        if (h1) {
          return C1;
        }
        if (B0) {
          C1 = l.div(C1);
        }
        if (G1) {
          return C1.mod(G1);
        } else if (y1) {
          return F0(C1, n1, o, s1);
        } else {
          return C1;
        }
      };
      j.integerValue = function (A1) {
        var G1 = new H1(this);
        if (A1 == null) {
          A1 = o;
        } else {
          w(A1, 0, 8);
        }
        return F0(G1, G1.e + 1, A1);
      };
      j.isEqualTo = j.eq = function (A1, G1) {
        return C(this, new H1(A1, G1)) === 0;
      };
      j.isFinite = function () {
        return !!this.c;
      };
      j.isGreaterThan = j.gt = function (A1, G1) {
        return C(this, new H1(A1, G1)) > 0;
      };
      j.isGreaterThanOrEqualTo = j.gte = function (A1, G1) {
        return (G1 = C(this, new H1(A1, G1))) === 1 || G1 === 0;
      };
      j.isInteger = function () {
        return !!this.c && z(this.e / J) > this.c.length - 2;
      };
      j.isLessThan = j.lt = function (A1, G1) {
        return C(this, new H1(A1, G1)) < 0;
      };
      j.isLessThanOrEqualTo = j.lte = function (A1, G1) {
        return (G1 = C(this, new H1(A1, G1))) === -1 || G1 === 0;
      };
      j.isNaN = function () {
        return !this.s;
      };
      j.isNegative = function () {
        return this.s < 0;
      };
      j.isPositive = function () {
        return this.s > 0;
      };
      j.isZero = function () {
        return !!this.c && this.c[0] == 0;
      };
      j.minus = function (A1, G1) {
        var F1;
        var h1;
        var N1;
        var y1;
        var s1 = this;
        var l1 = s1.s;
        A1 = new H1(A1, G1);
        G1 = A1.s;
        if (!l1 || !G1) {
          return new H1(NaN);
        }
        if (l1 != G1) {
          A1.s = -G1;
          return s1.plus(A1);
        }
        var B0 = s1.e / J;
        var $0 = A1.e / J;
        var C1 = s1.c;
        var r1 = A1.c;
        if (!B0 || !$0) {
          if (!C1 || !r1) {
            if (C1) {
              A1.s = -G1;
              return A1;
            } else {
              return new H1(r1 ? s1 : NaN);
            }
          }
          if (!C1[0] || !r1[0]) {
            if (r1[0]) {
              A1.s = -G1;
              return A1;
            } else {
              return new H1(C1[0] ? s1 : o == 3 ? -0 : 0);
            }
          }
        }
        B0 = z(B0);
        $0 = z($0);
        C1 = C1.slice();
        if (l1 = B0 - $0) {
          if (y1 = l1 < 0) {
            l1 = -l1;
            N1 = C1;
          } else {
            $0 = B0;
            N1 = r1;
          }
          N1.reverse();
          for (G1 = l1; G1--; N1.push(0));
          N1.reverse();
        } else {
          h1 = (y1 = (l1 = C1.length) < (G1 = r1.length)) ? l1 : G1;
          for (l1 = G1 = 0; G1 < h1; G1++) {
            if (C1[G1] != r1[G1]) {
              y1 = C1[G1] < r1[G1];
              break;
            }
          }
        }
        if (y1) {
          N1 = C1;
          C1 = r1;
          r1 = N1;
          A1.s = -A1.s;
        }
        G1 = (h1 = r1.length) - (F1 = C1.length);
        if (G1 > 0) {
          for (; G1--; C1[F1++] = 0);
        }
        G1 = W - 1;
        while (h1 > l1) {
          if (C1[--h1] < r1[h1]) {
            for (F1 = h1; F1 && !C1[--F1]; C1[F1] = G1);
            --C1[F1];
            C1[h1] += W;
          }
          C1[h1] -= r1[h1];
        }
        for (; C1[0] == 0; --$0) {
          C1.splice(0, 1);
        }
        if (!C1[0]) {
          A1.s = o == 3 ? -1 : 1;
          A1.c = [A1.e = 0];
          return A1;
        }
        return I0(A1, C1, $0);
      };
      j.modulo = j.mod = function (A1, G1) {
        var F1;
        var h1;
        var N1 = this;
        A1 = new H1(A1, G1);
        if (!N1.c || !A1.s || A1.c && !A1.c[0]) {
          return new H1(NaN);
        } else if (!A1.c || N1.c && !N1.c[0]) {
          return new H1(N1);
        }
        if (P1 == 9) {
          h1 = A1.s;
          A1.s = 1;
          F1 = P(N1, A1, 0, 3);
          A1.s = h1;
          F1.s *= h1;
        } else {
          F1 = P(N1, A1, 0, P1);
        }
        A1 = N1.minus(F1.times(A1));
        if (!A1.c[0] && P1 == 1) {
          A1.s = N1.s;
        }
        return A1;
      };
      j.multipliedBy = j.times = function (A1, G1) {
        var F1;
        var h1;
        var N1;
        var y1;
        var s1;
        var l1;
        var B0;
        var $0;
        var C1;
        var r1;
        var f0;
        var T0;
        var r0;
        var MA;
        var FA;
        var vA = this;
        var fA = vA.c;
        var QB = (A1 = new H1(A1, G1)).c;
        if (!fA || !QB || !fA[0] || !QB[0]) {
          if (!vA.s || !A1.s || fA && !fA[0] && !QB || QB && !QB[0] && !fA) {
            A1.c = A1.e = A1.s = null;
          } else {
            A1.s *= vA.s;
            if (!fA || !QB) {
              A1.c = A1.e = null;
            } else {
              A1.c = [0];
              A1.e = 0;
            }
          }
          return A1;
        }
        h1 = z(vA.e / J) + z(A1.e / J);
        A1.s *= vA.s;
        B0 = fA.length;
        r1 = QB.length;
        if (B0 < r1) {
          r0 = fA;
          fA = QB;
          QB = r0;
          N1 = B0;
          B0 = r1;
          r1 = N1;
        }
        N1 = B0 + r1;
        r0 = [];
        for (; N1--; r0.push(0));
        MA = W;
        FA = V;
        for (N1 = r1; --N1 >= 0;) {
          F1 = 0;
          f0 = QB[N1] % FA;
          T0 = QB[N1] / FA | 0;
          s1 = B0;
          y1 = N1 + s1;
          while (y1 > N1) {
            $0 = fA[--s1] % FA;
            C1 = fA[s1] / FA | 0;
            l1 = T0 * $0 + C1 * f0;
            $0 = f0 * $0 + l1 % FA * FA + r0[y1] + F1;
            F1 = ($0 / MA | 0) + (l1 / FA | 0) + T0 * C1;
            r0[y1--] = $0 % MA;
          }
          r0[y1] = F1;
        }
        if (F1) {
          ++h1;
        } else {
          r0.splice(0, 1);
        }
        return I0(A1, r0, h1);
      };
      j.negated = function () {
        var A1 = new H1(this);
        A1.s = -A1.s || null;
        return A1;
      };
      j.plus = function (A1, G1) {
        var F1;
        var h1 = this;
        var N1 = h1.s;
        A1 = new H1(A1, G1);
        G1 = A1.s;
        if (!N1 || !G1) {
          return new H1(NaN);
        }
        if (N1 != G1) {
          A1.s = -G1;
          return h1.minus(A1);
        }
        var y1 = h1.e / J;
        var s1 = A1.e / J;
        var l1 = h1.c;
        var B0 = A1.c;
        if (!y1 || !s1) {
          if (!l1 || !B0) {
            return new H1(N1 / 0);
          }
          if (!l1[0] || !B0[0]) {
            if (B0[0]) {
              return A1;
            } else {
              return new H1(l1[0] ? h1 : N1 * 0);
            }
          }
        }
        y1 = z(y1);
        s1 = z(s1);
        l1 = l1.slice();
        if (N1 = y1 - s1) {
          if (N1 > 0) {
            s1 = y1;
            F1 = B0;
          } else {
            N1 = -N1;
            F1 = l1;
          }
          F1.reverse();
          for (; N1--; F1.push(0));
          F1.reverse();
        }
        N1 = l1.length;
        G1 = B0.length;
        if (N1 - G1 < 0) {
          F1 = B0;
          B0 = l1;
          l1 = F1;
          G1 = N1;
        }
        for (N1 = 0; G1;) {
          N1 = (l1[--G1] = l1[G1] + B0[G1] + N1) / W | 0;
          l1[G1] = W === l1[G1] ? 0 : l1[G1] % W;
        }
        if (N1) {
          l1 = [N1].concat(l1);
          ++s1;
        }
        return I0(A1, l1, s1);
      };
      j.precision = j.sd = function (A1, G1) {
        var F1;
        var h1;
        var N1;
        var y1 = this;
        if (A1 != null && A1 !== !!A1) {
          w(A1, 1, K);
          if (G1 == null) {
            G1 = o;
          } else {
            w(G1, 0, 8);
          }
          return F0(new H1(y1), A1, G1);
        }
        if (!(F1 = y1.c)) {
          return null;
        }
        N1 = F1.length - 1;
        h1 = N1 * J + 1;
        if (N1 = F1[N1]) {
          for (; N1 % 10 == 0; h1--) {
            N1 /= 10;
          }
          for (N1 = F1[0]; N1 >= 10; h1++) {
            N1 /= 10;
          }
        }
        if (A1 && y1.e + 1 > h1) {
          h1 = y1.e + 1;
        }
        return h1;
      };
      j.shiftedBy = function (A1) {
        w(A1, -X, X);
        return this.times("1e" + A1);
      };
      j.squareRoot = j.sqrt = function () {
        var A1;
        var G1;
        var F1;
        var h1;
        var N1;
        var y1 = this;
        var s1 = y1.c;
        var l1 = y1.s;
        var B0 = y1.e;
        var $0 = u + 4;
        var C1 = new H1("0.5");
        if (l1 !== 1 || !s1 || !s1[0]) {
          return new H1(!l1 || l1 < 0 && (!s1 || s1[0]) ? NaN : s1 ? y1 : Infinity);
        }
        l1 = Math.sqrt(+H0(y1));
        if (l1 == 0 || l1 == Infinity) {
          G1 = D(s1);
          if ((G1.length + B0) % 2 == 0) {
            G1 += "0";
          }
          l1 = Math.sqrt(+G1);
          B0 = z((B0 + 1) / 2) - (B0 < 0 || B0 % 2);
          if (l1 == Infinity) {
            G1 = "5e" + B0;
          } else {
            G1 = l1.toExponential();
            G1 = G1.slice(0, G1.indexOf("e") + 1) + B0;
          }
          F1 = new H1(G1);
        } else {
          F1 = new H1(l1 + "");
        }
        if (F1.c[0]) {
          B0 = F1.e;
          l1 = B0 + $0;
          if (l1 < 3) {
            l1 = 0;
          }
          while (true) {
            N1 = F1;
            F1 = C1.times(N1.plus(P(y1, N1, $0, 1)));
            if (D(N1.c).slice(0, l1) === (G1 = D(F1.c)).slice(0, l1)) {
              if (F1.e < B0) {
                --l1;
              }
              G1 = G1.slice(l1 - 3, l1 + 1);
              if (G1 == "9999" || !h1 && G1 == "4999") {
                if (!h1) {
                  F0(N1, N1.e + u + 2, 0);
                  if (N1.times(N1).eq(y1)) {
                    F1 = N1;
                    break;
                  }
                }
                $0 += 4;
                l1 += 4;
                h1 = 1;
              } else {
                if (!+G1 || !+G1.slice(1) && G1.charAt(0) == "5") {
                  F0(F1, F1.e + u + 2, 1);
                  A1 = !F1.times(F1).eq(y1);
                }
                break;
              }
            }
          }
        }
        return F0(F1, F1.e + u + 1, o, A1);
      };
      j.toExponential = function (A1, G1) {
        if (A1 != null) {
          w(A1, 0, K);
          A1++;
        }
        return m1(this, A1, G1, 1);
      };
      j.toFixed = function (A1, G1) {
        if (A1 != null) {
          w(A1, 0, K);
          A1 = A1 + this.e + 1;
        }
        return m1(this, A1, G1);
      };
      j.toFormat = function (A1, G1, F1) {
        var h1;
        var N1 = this;
        if (F1 == null) {
          if (A1 != null && G1 && typeof G1 == "object") {
            F1 = G1;
            G1 = null;
          } else if (A1 && typeof A1 == "object") {
            F1 = A1;
            A1 = G1 = null;
          } else {
            F1 = Y0;
          }
        } else if (typeof F1 != "object") {
          throw Error(Y + "Argument not an object: " + F1);
        }
        h1 = N1.toFixed(A1, G1);
        if (N1.c) {
          var y1;
          var s1 = h1.split(".");
          var l1 = +F1.groupSize;
          var B0 = +F1.secondaryGroupSize;
          var $0 = F1.groupSeparator || "";
          var C1 = s1[0];
          var r1 = s1[1];
          var f0 = N1.s < 0;
          var T0 = f0 ? C1.slice(1) : C1;
          var r0 = T0.length;
          if (B0) {
            y1 = l1;
            l1 = B0;
            B0 = y1;
            r0 -= y1;
          }
          if (l1 > 0 && r0 > 0) {
            y1 = r0 % l1 || l1;
            C1 = T0.substr(0, y1);
            for (; y1 < r0; y1 += l1) {
              C1 += $0 + T0.substr(y1, l1);
            }
            if (B0 > 0) {
              C1 += $0 + T0.slice(y1);
            }
            if (f0) {
              C1 = "-" + C1;
            }
          }
          h1 = r1 ? C1 + (F1.decimalSeparator || "") + ((B0 = +F1.fractionGroupSize) ? r1.replace(new RegExp("\\d{" + B0 + "}\\B", "g"), "$&" + (F1.fractionGroupSeparator || "")) : r1) : C1;
        }
        return (F1.prefix || "") + h1 + (F1.suffix || "");
      };
      j.toFraction = function (A1) {
        var G1;
        var F1;
        var h1;
        var N1;
        var y1;
        var s1;
        var l1;
        var B0;
        var $0;
        var C1;
        var r1;
        var f0;
        var T0 = this;
        var r0 = T0.c;
        if (A1 != null) {
          l1 = new H1(A1);
          if (!l1.isInteger() && (l1.c || l1.s !== 1) || l1.lt(l)) {
            throw Error(Y + "Argument " + (l1.isInteger() ? "out of range: " : "not an integer: ") + H0(l1));
          }
        }
        if (!r0) {
          return new H1(T0);
        }
        G1 = new H1(l);
        $0 = F1 = new H1(l);
        h1 = B0 = new H1(l);
        f0 = D(r0);
        y1 = G1.e = f0.length - T0.e - 1;
        G1.c[0] = F[(s1 = y1 % J) < 0 ? J + s1 : s1];
        A1 = !A1 || l1.comparedTo(G1) > 0 ? y1 > 0 ? G1 : $0 : l1;
        s1 = W1;
        W1 = Infinity;
        l1 = new H1(f0);
        B0.c[0] = 0;
        while (true) {
          C1 = P(l1, G1, 0, 1);
          N1 = F1.plus(C1.times(h1));
          if (N1.comparedTo(A1) == 1) {
            break;
          }
          F1 = h1;
          h1 = N1;
          $0 = B0.plus(C1.times(N1 = $0));
          B0 = N1;
          G1 = l1.minus(C1.times(N1 = G1));
          l1 = N1;
        }
        N1 = P(A1.minus(F1), h1, 0, 1);
        B0 = B0.plus(N1.times($0));
        F1 = F1.plus(N1.times(h1));
        B0.s = $0.s = T0.s;
        y1 = y1 * 2;
        r1 = P($0, h1, y1, o).minus(T0).abs().comparedTo(P(B0, F1, y1, o).minus(T0).abs()) < 1 ? [$0, h1] : [B0, F1];
        W1 = s1;
        return r1;
      };
      j.toNumber = function () {
        return +H0(this);
      };
      j.toPrecision = function (A1, G1) {
        if (A1 != null) {
          w(A1, 1, K);
        }
        return m1(this, A1, G1, 2);
      };
      j.toString = function (A1) {
        var G1;
        var F1 = this;
        var h1 = F1.s;
        var N1 = F1.e;
        if (N1 === null) {
          if (h1) {
            G1 = "Infinity";
            if (h1 < 0) {
              G1 = "-" + G1;
            }
          } else {
            G1 = "NaN";
          }
        } else {
          if (A1 == null) {
            G1 = N1 <= m || N1 >= S ? N(D(F1.c), N1) : T(D(F1.c), N1, "0");
          } else if (A1 === 10 && q0) {
            F1 = F0(new H1(F1), u + N1 + 1, o);
            G1 = T(D(F1.c), F1.e, "0");
          } else {
            w(A1, 2, R0.length, "Base");
            G1 = _(T(D(F1.c), N1, "0"), 10, A1, h1, true);
          }
          if (h1 < 0 && F1.c[0]) {
            G1 = "-" + G1;
          }
        }
        return G1;
      };
      j.valueOf = j.toJSON = function () {
        return H0(this);
      };
      j._isBigNumber = true;
      if (M != null) {
        H1.set(M);
      }
      return H1;
    }
    function z(M) {
      var P = M | 0;
      if (M > 0 || M === P) {
        return P;
      } else {
        return P - 1;
      }
    }
    function D(M) {
      var P;
      var _;
      var b = 1;
      var j = M.length;
      var l = M[0] + "";
      while (b < j) {
        P = M[b++] + "";
        _ = J - P.length;
        for (; _--; P = "0" + P);
        l += P;
      }
      for (j = l.length; l.charCodeAt(--j) === 48;);
      return l.slice(0, j + 1 || 1);
    }
    function C(M, P) {
      var _;
      var b;
      var j = M.c;
      var l = P.c;
      var u = M.s;
      var o = P.s;
      var m = M.e;
      var S = P.e;
      if (!u || !o) {
        return null;
      }
      _ = j && !j[0];
      b = l && !l[0];
      if (_ || b) {
        if (_) {
          if (b) {
            return 0;
          } else {
            return -o;
          }
        } else {
          return u;
        }
      }
      if (u != o) {
        return u;
      }
      _ = u < 0;
      b = m == S;
      if (!j || !l) {
        if (b) {
          return 0;
        } else if (!j ^ _) {
          return 1;
        } else {
          return -1;
        }
      }
      if (!b) {
        if (m > S ^ _) {
          return 1;
        } else {
          return -1;
        }
      }
      o = (m = j.length) < (S = l.length) ? m : S;
      for (u = 0; u < o; u++) {
        if (j[u] != l[u]) {
          if (j[u] > l[u] ^ _) {
            return 1;
          } else {
            return -1;
          }
        }
      }
      if (m == S) {
        return 0;
      } else if (m > S ^ _) {
        return 1;
      } else {
        return -1;
      }
    }
    function w(M, P, _, b) {
      if (M < P || M > _ || M !== G(M)) {
        throw Error(Y + (b || "Argument") + (typeof M == "number" ? M < P || M > _ ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(M));
      }
    }
    function L(M) {
      var P = M.c.length - 1;
      return z(M.e / J) == P && M.c[P] % 2 != 0;
    }
    function N(M, P) {
      return (M.length > 1 ? M.charAt(0) + "." + M.slice(1) : M) + (P < 0 ? "e" : "e+") + P;
    }
    function T(M, P, _) {
      var b;
      var j;
      if (P < 0) {
        for (j = _ + "."; ++P; j += _);
        M = j + M;
      } else {
        b = M.length;
        if (++P > b) {
          j = _;
          P -= b;
          for (; --P; j += _);
          M += j;
        } else if (P < b) {
          M = M.slice(0, P) + "." + M.slice(P);
        }
      }
      return M;
    }
    B = H();
    B.default = B.BigNumber = B;
    if (typeof define == "function" && define.amd) {
      define(function () {
        return B;
      });
    } else if (typeof Qj1 != "undefined" && Qj1.exports) {
      Qj1.exports = B;
    } else {
      if (!A) {
        A = typeof self != "undefined" && self ? self : window;
      }
      A.BigNumber = B;
    }
  })(Ji2);
}