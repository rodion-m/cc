l9B => {
  Object.defineProperty(l9B, "__esModule", {
    value: true
  });
  l9B.isCompatible = l9B._makeCompatibilityCheck = undefined;
  var Mf6 = pC0();
  var d9B = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
  function c9B(A) {
    let B = new Set([A]);
    let Q = new Set();
    let Z = A.match(d9B);
    if (!Z) {
      return () => false;
    }
    let G = {
      major: +Z[1],
      minor: +Z[2],
      patch: +Z[3],
      prerelease: Z[4]
    };
    if (G.prerelease != null) {
      return function W(J) {
        return J === A;
      };
    }
    function Y(W) {
      Q.add(W);
      return false;
    }
    function I(W) {
      B.add(W);
      return true;
    }
    return function W(J) {
      if (B.has(J)) {
        return true;
      }
      if (Q.has(J)) {
        return false;
      }
      let X = J.match(d9B);
      if (!X) {
        return Y(J);
      }
      let F = {
        major: +X[1],
        minor: +X[2],
        patch: +X[3],
        prerelease: X[4]
      };
      if (F.prerelease != null) {
        return Y(J);
      }
      if (G.major !== F.major) {
        return Y(J);
      }
      if (G.major === 0) {
        if (G.minor === F.minor && G.patch <= F.patch) {
          return I(J);
        }
        return Y(J);
      }
      if (G.minor <= F.minor) {
        return I(J);
      }
      return Y(J);
    };
  }
  l9B._makeCompatibilityCheck = c9B;
  l9B.isCompatible = c9B(Mf6.VERSION);
}