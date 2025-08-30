(ky8, aL2) => {
  var Os4 = IF();
  var Rs4 = Iu();
  var {
    safeRe: IO1,
    t: WO1
  } = $o();
  var Ts4 = (A, B) => {
    if (A instanceof Os4) {
      return A;
    }
    if (typeof A === "number") {
      A = String(A);
    }
    if (typeof A !== "string") {
      return null;
    }
    B = B || {};
    let Q = null;
    if (!B.rtl) {
      Q = A.match(B.includePrerelease ? IO1[WO1.COERCEFULL] : IO1[WO1.COERCE]);
    } else {
      let J = B.includePrerelease ? IO1[WO1.COERCERTLFULL] : IO1[WO1.COERCERTL];
      let X;
      while ((X = J.exec(A)) && (!Q || Q.index + Q[0].length !== A.length)) {
        if (!Q || X.index + X[0].length !== Q.index + Q[0].length) {
          Q = X;
        }
        J.lastIndex = X.index + X[1].length + X[2].length;
      }
      J.lastIndex = -1;
    }
    if (Q === null) {
      return null;
    }
    let Z = Q[2];
    let G = Q[3] || "0";
    let Y = Q[4] || "0";
    let I = B.includePrerelease && Q[5] ? `-${Q[5]}` : "";
    let W = B.includePrerelease && Q[6] ? `+${Q[6]}` : "";
    return Rs4(`${Z}.${G}.${Y}${I}${W}`, B);
  };
  aL2.exports = Ts4;
}