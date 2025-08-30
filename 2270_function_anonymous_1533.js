(ci8, Ul2) => {
  var yH6 = /^xn--/;
  var kH6 = /[^\0-\x7F]/;
  var _H6 = /[\x2E\u3002\uFF0E\uFF61]/g;
  var xH6 = {
    overflow: "Overflow: input needs wider integers to process",
    "not-basic": "Illegal input >= 0x80 (not a basic code point)",
    "invalid-input": "Invalid input"
  };
  var BM = Math.floor;
  var yF0 = String.fromCharCode;
  function Gx(A) {
    throw new RangeError(xH6[A]);
  }
  function vH6(A, B) {
    let Q = [];
    let Z = A.length;
    while (Z--) {
      Q[Z] = B(A[Z]);
    }
    return Q;
  }
  function Kl2(A, B) {
    let Q = A.split("@");
    let Z = "";
    if (Q.length > 1) {
      Z = Q[0] + "@";
      A = Q[1];
    }
    A = A.replace(_H6, ".");
    let G = A.split(".");
    let Y = vH6(G, B).join(".");
    return Z + Y;
  }
  function Hl2(A) {
    let B = [];
    let Q = 0;
    let Z = A.length;
    while (Q < Z) {
      let G = A.charCodeAt(Q++);
      if (G >= 55296 && G <= 56319 && Q < Z) {
        let Y = A.charCodeAt(Q++);
        if ((Y & 64512) == 56320) {
          B.push(((G & 1023) << 10) + (Y & 1023) + 65536);
        } else {
          B.push(G);
          Q--;
        }
      } else {
        B.push(G);
      }
    }
    return B;
  }
  var bH6 = A => String.fromCodePoint(...A);
  function fH6(A) {
    if (A >= 48 && A < 58) {
      return 26 + (A - 48);
    }
    if (A >= 65 && A < 91) {
      return A - 65;
    }
    if (A >= 97 && A < 123) {
      return A - 97;
    }
    return 36;
  }
  function Vl2(A, B) {
    return A + 22 + (A < 26) * 75 - ((B != 0) << 5);
  }
  function zl2(A, B, Q) {
    let Z = 0;
    A = Q ? BM(A / 700) : A >> 1;
    A += BM(A / B);
    for (; A > 455; Z += 36) {
      A = BM(A / 35);
    }
    return BM(Z + A * 36 / (A + 38));
  }
  function Dl2(A) {
    let B = [];
    let Q = A.length;
    let Z = 0;
    let G = 128;
    let Y = 72;
    let I = A.lastIndexOf("-");
    if (I < 0) {
      I = 0;
    }
    for (let W = 0; W < I; ++W) {
      if (A.charCodeAt(W) >= 128) {
        Gx("not-basic");
      }
      B.push(A.charCodeAt(W));
    }
    for (let W = I > 0 ? I + 1 : 0; W < Q;) {
      let J = Z;
      for (let F = 1, V = 36;; V += 36) {
        if (W >= Q) {
          Gx("invalid-input");
        }
        let K = fH6(A.charCodeAt(W++));
        if (K >= 36) {
          Gx("invalid-input");
        }
        if (K > BM((2147483647 - Z) / F)) {
          Gx("overflow");
        }
        Z += K * F;
        let H = V <= Y ? 1 : V >= Y + 26 ? 26 : V - Y;
        if (K < H) {
          break;
        }
        let z = 36 - H;
        if (F > BM(2147483647 / z)) {
          Gx("overflow");
        }
        F *= z;
      }
      let X = B.length + 1;
      Y = zl2(Z - J, X, J == 0);
      if (BM(Z / X) > 2147483647 - G) {
        Gx("overflow");
      }
      G += BM(Z / X);
      Z %= X;
      B.splice(Z++, 0, G);
    }
    return String.fromCodePoint(...B);
  }
  function Cl2(A) {
    let B = [];
    A = Hl2(A);
    let Q = A.length;
    let Z = 128;
    let G = 0;
    let Y = 72;
    for (let J of A) {
      if (J < 128) {
        B.push(yF0(J));
      }
    }
    let I = B.length;
    let W = I;
    if (I) {
      B.push("-");
    }
    while (W < Q) {
      let J = 2147483647;
      for (let F of A) {
        if (F >= Z && F < J) {
          J = F;
        }
      }
      let X = W + 1;
      if (J - Z > BM((2147483647 - G) / X)) {
        Gx("overflow");
      }
      G += (J - Z) * X;
      Z = J;
      for (let F of A) {
        if (F < Z && ++G > 2147483647) {
          Gx("overflow");
        }
        if (F === Z) {
          let V = G;
          for (let K = 36;; K += 36) {
            let H = K <= Y ? 1 : K >= Y + 26 ? 26 : K - Y;
            if (V < H) {
              break;
            }
            let z = V - H;
            let D = 36 - H;
            B.push(yF0(Vl2(H + z % D, 0)));
            V = BM(z / D);
          }
          B.push(yF0(Vl2(V, 0)));
          Y = zl2(G, X, W === I);
          G = 0;
          ++W;
        }
      }
      ++G;
      ++Z;
    }
    return B.join("");
  }
  function hH6(A) {
    return Kl2(A, function (B) {
      if (yH6.test(B)) {
        return Dl2(B.slice(4).toLowerCase());
      } else {
        return B;
      }
    });
  }
  function gH6(A) {
    return Kl2(A, function (B) {
      if (kH6.test(B)) {
        return "xn--" + Cl2(B);
      } else {
        return B;
      }
    });
  }
  var uH6 = {
    version: "2.3.1",
    ucs2: {
      decode: Hl2,
      encode: bH6
    },
    decode: Dl2,
    encode: Cl2,
    toASCII: gH6,
    toUnicode: hH6
  };
  Ul2.exports = uH6;
}