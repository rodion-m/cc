(F48, N5A) => {
  var zB9 = $s1();
  function DB9(A) {
    let B = ["mkdir", "realpath", "stat", "rmdir", "utimes"];
    let Q = {
      ...A
    };
    B.forEach(Z => {
      Q[Z] = (...G) => {
        let Y = G.pop();
        let I;
        try {
          I = A[`${Z}Sync`](...G);
        } catch (W) {
          return Y(W);
        }
        Y(null, I);
      };
    });
    return Q;
  }
  function CB9(A) {
    return (...B) => new Promise((Q, Z) => {
      B.push((G, Y) => {
        if (G) {
          Z(G);
        } else {
          Q(Y);
        }
      });
      A(...B);
    });
  }
  function UB9(A) {
    return (...B) => {
      let Q;
      let Z;
      B.push((G, Y) => {
        Q = G;
        Z = Y;
      });
      A(...B);
      if (Q) {
        throw Q;
      }
      return Z;
    };
  }
  function EB9(A) {
    A = {
      ...A
    };
    A.fs = DB9(A.fs || zB9);
    if (typeof A.retries === "number" && A.retries > 0 || A.retries && typeof A.retries.retries === "number" && A.retries.retries > 0) {
      throw Object.assign(new Error("Cannot use retries with the sync api"), {
        code: "ESYNC"
      });
    }
    return A;
  }
  N5A.exports = {
    toPromise: CB9,
    toSync: UB9,
    toSyncOptions: EB9
  };
}