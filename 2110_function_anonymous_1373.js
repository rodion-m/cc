(uy8, CM2) => {
  var mY0 = IF();
  var Yr4 = wU();
  var DM2 = L81();
  var Ir4 = (A, B) => {
    A = new Yr4(A, B);
    let Q = new mY0("0.0.0");
    if (A.test(Q)) {
      return Q;
    }
    Q = new mY0("0.0.0-0");
    if (A.test(Q)) {
      return Q;
    }
    Q = null;
    for (let Z = 0; Z < A.set.length; ++Z) {
      let G = A.set[Z];
      let Y = null;
      G.forEach(I => {
        let W = new mY0(I.semver.version);
        switch (I.operator) {
          case ">":
            if (W.prerelease.length === 0) {
              W.patch++;
            } else {
              W.prerelease.push(0);
            }
            W.raw = W.format();
          case "":
          case ">=":
            if (!Y || DM2(W, Y)) {
              Y = W;
            }
            break;
          case "<":
          case "<=":
            break;
          default:
            throw new Error(`Unexpected operation: ${I.operator}`);
        }
      });
      if (Y && (!Q || DM2(Q, Y))) {
        Q = Y;
      }
    }
    if (Q && A.test(Q)) {
      return Q;
    }
    return null;
  };
  CM2.exports = Ir4;
}