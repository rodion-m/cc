(ii8, Tl2) => {
  var _F0 = El2();
  var PU = wl2();
  var Ml2 = ql2();
  var {
    STATUS_MAPPING: Yx
  } = Ll2();
  function kF0(A) {
    return /[^\x00-\x7F]/u.test(A);
  }
  function Ol2(A) {
    let B = 0;
    let Q = Ml2.length - 1;
    while (B <= Q) {
      let Z = Math.floor((B + Q) / 2);
      let G = Ml2[Z];
      let Y = Array.isArray(G[0]) ? G[0][0] : G[0];
      let I = Array.isArray(G[0]) ? G[0][1] : G[0];
      if (Y <= A && I >= A) {
        return G.slice(1);
      } else if (Y > A) {
        Q = Z - 1;
      } else {
        B = Z + 1;
      }
    }
    return null;
  }
  function Qz6(A, {
    transitionalProcessing: B
  }) {
    let Q = "";
    for (let Z of A) {
      let [G, Y] = Ol2(Z.codePointAt(0));
      switch (G) {
        case Yx.disallowed:
          Q += Z;
          break;
        case Yx.ignored:
          break;
        case Yx.mapped:
          if (B && Z === "ẞ") {
            Q += "ss";
          } else {
            Q += Y;
          }
          break;
        case Yx.deviation:
          if (B) {
            Q += Y;
          } else {
            Q += Z;
          }
          break;
        case Yx.valid:
          Q += Z;
          break;
      }
    }
    return Q;
  }
  function Zz6(A, {
    checkHyphens: B,
    checkBidi: Q,
    checkJoiners: Z,
    transitionalProcessing: G,
    useSTD3ASCIIRules: Y,
    isBidi: I
  }) {
    if (A.length === 0) {
      return true;
    }
    if (A.normalize("NFC") !== A) {
      return false;
    }
    let W = Array.from(A);
    if (B) {
      if (W[2] === "-" && W[3] === "-" || A.startsWith("-") || A.endsWith("-")) {
        return false;
      }
    }
    if (!B) {
      if (A.startsWith("xn--")) {
        return false;
      }
    }
    if (A.includes(".")) {
      return false;
    }
    if (PU.combiningMarks.test(W[0])) {
      return false;
    }
    for (let J of W) {
      let X = J.codePointAt(0);
      let [F] = Ol2(X);
      if (G) {
        if (F !== Yx.valid) {
          return false;
        }
      } else if (F !== Yx.valid && F !== Yx.deviation) {
        return false;
      }
      if (Y && X <= 127) {
        if (!/^(?:[a-z]|[0-9]|-)$/u.test(J)) {
          return false;
        }
      }
    }
    if (Z) {
      let J = 0;
      for (let [X, F] of W.entries()) {
        if (F === "‌" || F === "‍") {
          if (X > 0) {
            if (PU.combiningClassVirama.test(W[X - 1])) {
              continue;
            }
            if (F === "‌") {
              let V = W.indexOf("‌", X + 1);
              let K = V < 0 ? W.slice(J) : W.slice(J, V);
              if (PU.validZWNJ.test(K.join(""))) {
                J = X + 1;
                continue;
              }
            }
          }
          return false;
        }
      }
    }
    if (Q && I) {
      let J;
      if (PU.bidiS1LTR.test(W[0])) {
        J = false;
      } else if (PU.bidiS1RTL.test(W[0])) {
        J = true;
      } else {
        return false;
      }
      if (J) {
        if (!PU.bidiS2.test(A) || !PU.bidiS3.test(A) || PU.bidiS4EN.test(A) && PU.bidiS4AN.test(A)) {
          return false;
        }
      } else if (!PU.bidiS5.test(A) || !PU.bidiS6.test(A)) {
        return false;
      }
    }
    return true;
  }
  function Gz6(A) {
    let B = A.map(Q => {
      if (Q.startsWith("xn--")) {
        try {
          return _F0.decode(Q.substring(4));
        } catch {
          return "";
        }
      }
      return Q;
    }).join(".");
    return PU.bidiDomain.test(B);
  }
  function Rl2(A, B) {
    let Q = Qz6(A, B);
    Q = Q.normalize("NFC");
    let Z = Q.split(".");
    let G = Gz6(Z);
    let Y = false;
    for (let [I, W] of Z.entries()) {
      let J = W;
      let X = B.transitionalProcessing;
      if (J.startsWith("xn--")) {
        if (kF0(J)) {
          Y = true;
          continue;
        }
        try {
          J = _F0.decode(J.substring(4));
        } catch {
          if (!B.ignoreInvalidPunycode) {
            Y = true;
            continue;
          }
        }
        Z[I] = J;
        if (J === "" || !kF0(J)) {
          Y = true;
        }
        X = false;
      }
      if (Y) {
        continue;
      }
      if (!Zz6(J, {
        ...B,
        transitionalProcessing: X,
        isBidi: G
      })) {
        Y = true;
      }
    }
    return {
      string: Z.join("."),
      error: Y
    };
  }
  function Yz6(A, {
    checkHyphens: B = false,
    checkBidi: Q = false,
    checkJoiners: Z = false,
    useSTD3ASCIIRules: G = false,
    verifyDNSLength: Y = false,
    transitionalProcessing: I = false,
    ignoreInvalidPunycode: W = false
  } = {}) {
    let J = Rl2(A, {
      checkHyphens: B,
      checkBidi: Q,
      checkJoiners: Z,
      useSTD3ASCIIRules: G,
      transitionalProcessing: I,
      ignoreInvalidPunycode: W
    });
    let X = J.string.split(".");
    X = X.map(F => {
      if (kF0(F)) {
        try {
          return `xn--${_F0.encode(F)}`;
        } catch {
          J.error = true;
        }
      }
      return F;
    });
    if (Y) {
      let F = X.join(".").length;
      if (F > 253 || F === 0) {
        J.error = true;
      }
      for (let V = 0; V < X.length; ++V) {
        if (X[V].length > 63 || X[V].length === 0) {
          J.error = true;
          break;
        }
      }
    }
    if (J.error) {
      return null;
    }
    return X.join(".");
  }
  function Iz6(A, {
    checkHyphens: B = false,
    checkBidi: Q = false,
    checkJoiners: Z = false,
    useSTD3ASCIIRules: G = false,
    transitionalProcessing: Y = false,
    ignoreInvalidPunycode: I = false
  } = {}) {
    let W = Rl2(A, {
      checkHyphens: B,
      checkBidi: Q,
      checkJoiners: Z,
      useSTD3ASCIIRules: G,
      transitionalProcessing: Y,
      ignoreInvalidPunycode: I
    });
    return {
      domain: W.string,
      error: W.error
    };
  }
  Tl2.exports = {
    toASCII: Yz6,
    toUnicode: Iz6
  };
}