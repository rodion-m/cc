(xf8, PS2) => {
  var wW0 = $W0();
  var kA6 = TS2();
  var uo = {};
  var _A6 = Object.keys(wW0);
  function xA6(A) {
    let B = function (...Q) {
      let Z = Q[0];
      if (Z === undefined || Z === null) {
        return Z;
      }
      if (Z.length > 1) {
        Q = Z;
      }
      return A(Q);
    };
    if ("conversion" in A) {
      B.conversion = A.conversion;
    }
    return B;
  }
  function vA6(A) {
    let B = function (...Q) {
      let Z = Q[0];
      if (Z === undefined || Z === null) {
        return Z;
      }
      if (Z.length > 1) {
        Q = Z;
      }
      let G = A(Q);
      if (typeof G === "object") {
        for (let Y = G.length, I = 0; I < Y; I++) {
          G[I] = Math.round(G[I]);
        }
      }
      return G;
    };
    if ("conversion" in A) {
      B.conversion = A.conversion;
    }
    return B;
  }
  _A6.forEach(A => {
    uo[A] = {};
    Object.defineProperty(uo[A], "channels", {
      value: wW0[A].channels
    });
    Object.defineProperty(uo[A], "labels", {
      value: wW0[A].labels
    });
    let B = kA6(A);
    Object.keys(B).forEach(Z => {
      let G = B[Z];
      uo[A][Z] = vA6(G);
      uo[A][Z].raw = xA6(G);
    });
  });
  PS2.exports = uo;
}