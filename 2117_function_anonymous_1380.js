(ny8, fM2) => {
  var _M2 = wU();
  var cY0 = R81();
  var {
    ANY: dY0
  } = cY0;
  var P81 = qo();
  var lY0 = $U();
  var Lr4 = (A, B, Q = {}) => {
    if (A === B) {
      return true;
    }
    A = new _M2(A, Q);
    B = new _M2(B, Q);
    let Z = false;
    A: for (let G of A.set) {
      for (let Y of B.set) {
        let I = Or4(G, Y, Q);
        Z = Z || I !== null;
        if (I) {
          continue A;
        }
      }
      if (Z) {
        return false;
      }
    }
    return true;
  };
  var Mr4 = [new cY0(">=0.0.0-0")];
  var xM2 = [new cY0(">=0.0.0")];
  var Or4 = (A, B, Q) => {
    if (A === B) {
      return true;
    }
    if (A.length === 1 && A[0].semver === dY0) {
      if (B.length === 1 && B[0].semver === dY0) {
        return true;
      } else if (Q.includePrerelease) {
        A = Mr4;
      } else {
        A = xM2;
      }
    }
    if (B.length === 1 && B[0].semver === dY0) {
      if (Q.includePrerelease) {
        return true;
      } else {
        B = xM2;
      }
    }
    let Z = new Set();
    let G;
    let Y;
    for (let H of A) {
      if (H.operator === ">" || H.operator === ">=") {
        G = vM2(G, H, Q);
      } else if (H.operator === "<" || H.operator === "<=") {
        Y = bM2(Y, H, Q);
      } else {
        Z.add(H.semver);
      }
    }
    if (Z.size > 1) {
      return null;
    }
    let I;
    if (G && Y) {
      I = lY0(G.semver, Y.semver, Q);
      if (I > 0) {
        return null;
      } else if (I === 0 && (G.operator !== ">=" || Y.operator !== "<=")) {
        return null;
      }
    }
    for (let H of Z) {
      if (G && !P81(H, String(G), Q)) {
        return null;
      }
      if (Y && !P81(H, String(Y), Q)) {
        return null;
      }
      for (let z of B) {
        if (!P81(H, String(z), Q)) {
          return false;
        }
      }
      return true;
    }
    let W;
    let J;
    let X;
    let F;
    let V = Y && !Q.includePrerelease && Y.semver.prerelease.length ? Y.semver : false;
    let K = G && !Q.includePrerelease && G.semver.prerelease.length ? G.semver : false;
    if (V && V.prerelease.length === 1 && Y.operator === "<" && V.prerelease[0] === 0) {
      V = false;
    }
    for (let H of B) {
      F = F || H.operator === ">" || H.operator === ">=";
      X = X || H.operator === "<" || H.operator === "<=";
      if (G) {
        if (K) {
          if (H.semver.prerelease && H.semver.prerelease.length && H.semver.major === K.major && H.semver.minor === K.minor && H.semver.patch === K.patch) {
            K = false;
          }
        }
        if (H.operator === ">" || H.operator === ">=") {
          W = vM2(G, H, Q);
          if (W === H && W !== G) {
            return false;
          }
        } else if (G.operator === ">=" && !P81(G.semver, String(H), Q)) {
          return false;
        }
      }
      if (Y) {
        if (V) {
          if (H.semver.prerelease && H.semver.prerelease.length && H.semver.major === V.major && H.semver.minor === V.minor && H.semver.patch === V.patch) {
            V = false;
          }
        }
        if (H.operator === "<" || H.operator === "<=") {
          J = bM2(Y, H, Q);
          if (J === H && J !== Y) {
            return false;
          }
        } else if (Y.operator === "<=" && !P81(Y.semver, String(H), Q)) {
          return false;
        }
      }
      if (!H.operator && (Y || G) && I !== 0) {
        return false;
      }
    }
    if (G && X && !Y && I !== 0) {
      return false;
    }
    if (Y && F && !G && I !== 0) {
      return false;
    }
    if (K || V) {
      return false;
    }
    return true;
  };
  var vM2 = (A, B, Q) => {
    if (!A) {
      return B;
    }
    let Z = lY0(A.semver, B.semver, Q);
    if (Z > 0) {
      return A;
    } else if (Z < 0) {
      return B;
    } else if (B.operator === ">" && A.operator === ">=") {
      return B;
    } else {
      return A;
    }
  };
  var bM2 = (A, B, Q) => {
    if (!A) {
      return B;
    }
    let Z = lY0(A.semver, B.semver, Q);
    if (Z < 0) {
      return A;
    } else if (Z > 0) {
      return B;
    } else if (B.operator === "<" && A.operator === "<=") {
      return B;
    } else {
      return A;
    }
  };
  fM2.exports = Lr4;
}