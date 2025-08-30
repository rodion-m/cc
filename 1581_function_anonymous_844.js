(BK8, f$A) => {
  var lE9 = /^[-+]?0x[a-fA-F0-9]+$/;
  var pE9 = /^([\-\+])?(0*)(\.[0-9]+([eE]\-?[0-9]+)?|[0-9]+(\.[0-9]+([eE]\-?[0-9]+)?)?)$/;
  if (!Number.parseInt && window.parseInt) {
    Number.parseInt = window.parseInt;
  }
  if (!Number.parseFloat && window.parseFloat) {
    Number.parseFloat = window.parseFloat;
  }
  var iE9 = {
    hex: true,
    leadingZeros: true,
    decimalPoint: ".",
    eNotation: true
  };
  function nE9(A, B = {}) {
    B = Object.assign({}, iE9, B);
    if (!A || typeof A !== "string") {
      return A;
    }
    let Q = A.trim();
    if (B.skipLike !== undefined && B.skipLike.test(Q)) {
      return A;
    } else if (B.hex && lE9.test(Q)) {
      return Number.parseInt(Q, 16);
    } else {
      let Z = pE9.exec(Q);
      if (Z) {
        let G = Z[1];
        let Y = Z[2];
        let I = aE9(Z[3]);
        let W = Z[4] || Z[6];
        if (!B.leadingZeros && Y.length > 0 && G && Q[2] !== ".") {
          return A;
        } else if (!B.leadingZeros && Y.length > 0 && !G && Q[1] !== ".") {
          return A;
        } else {
          let J = Number(Q);
          let X = "" + J;
          if (X.search(/[eE]/) !== -1) {
            if (B.eNotation) {
              return J;
            } else {
              return A;
            }
          } else if (W) {
            if (B.eNotation) {
              return J;
            } else {
              return A;
            }
          } else if (Q.indexOf(".") !== -1) {
            if (X === "0" && I === "") {
              return J;
            } else if (X === I) {
              return J;
            } else if (G && X === "-" + I) {
              return J;
            } else {
              return A;
            }
          }
          if (Y) {
            if (I === X) {
              return J;
            } else if (G + I === X) {
              return J;
            } else {
              return A;
            }
          }
          if (Q === X) {
            return J;
          } else if (Q === G + X) {
            return J;
          }
          return A;
        }
      } else {
        return A;
      }
    }
  }
  function aE9(A) {
    if (A && A.indexOf(".") !== -1) {
      A = A.replace(/0+$/, "");
      if (A === ".") {
        A = "0";
      } else if (A[0] === ".") {
        A = "0" + A;
      } else if (A[A.length - 1] === ".") {
        A = A.substr(0, A.length - 1);
      }
      return A;
    }
    return A;
  }
  f$A.exports = nE9;
}