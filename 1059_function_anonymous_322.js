(xo5, _r0) => {
  var Qp = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys";
  var Pr0 = X1("path");
  var XvQ = Qp ? ";" : ":";
  var Sr0 = Tr0();
  var jr0 = A => Object.assign(new Error(`not found: ${A}`), {
    code: "ENOENT"
  });
  var yr0 = (A, B) => {
    let Q = B.colon || XvQ;
    let Z = A.match(/\//) || Qp && A.match(/\\/) ? [""] : [...(Qp ? [process.cwd()] : []), ...(B.path || process.env.PATH || "").split(Q)];
    let G = Qp ? B.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "";
    let Y = Qp ? G.split(Q) : [""];
    if (Qp) {
      if (A.indexOf(".") !== -1 && Y[0] !== "") {
        Y.unshift("");
      }
    }
    return {
      pathEnv: Z,
      pathExt: Y,
      pathExtExe: G
    };
  };
  var kr0 = (A, B, Q) => {
    if (typeof B === "function") {
      Q = B;
      B = {};
    }
    if (!B) {
      B = {};
    }
    let {
      pathEnv: Z,
      pathExt: G,
      pathExtExe: Y
    } = yr0(A, B);
    let I = [];
    let W = X => new Promise((F, V) => {
      if (X === Z.length) {
        if (B.all && I.length) {
          return F(I);
        } else {
          return V(jr0(A));
        }
      }
      let K = Z[X];
      let H = /^".*"$/.test(K) ? K.slice(1, -1) : K;
      let z = Pr0.join(H, A);
      let D = !H && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + z : z;
      F(J(D, X, 0));
    });
    let J = (X, F, V) => new Promise((K, H) => {
      if (V === G.length) {
        return K(W(F + 1));
      }
      let z = G[V];
      Sr0(X + z, {
        pathExt: Y
      }, (D, C) => {
        if (!D && C) {
          if (B.all) {
            I.push(X + z);
          } else {
            return K(X + z);
          }
        }
        return K(J(X, F, V + 1));
      });
    });
    if (Q) {
      return W(0).then(X => Q(null, X), Q);
    } else {
      return W(0);
    }
  };
  var FvQ = (A, B) => {
    B = B || {};
    let {
      pathEnv: Q,
      pathExt: Z,
      pathExtExe: G
    } = yr0(A, B);
    let Y = [];
    for (let I = 0; I < Q.length; I++) {
      let W = Q[I];
      let J = /^".*"$/.test(W) ? W.slice(1, -1) : W;
      let X = Pr0.join(J, A);
      let F = !J && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + X : X;
      for (let V = 0; V < Z.length; V++) {
        let K = F + Z[V];
        try {
          if (Sr0.sync(K, {
            pathExt: G
          })) {
            if (B.all) {
              Y.push(K);
            } else {
              return K;
            }
          }
        } catch (H) {}
      }
    }
    if (B.all && Y.length) {
      return Y;
    }
    if (B.nothrow) {
      return null;
    }
    throw jr0(A);
  };
  _r0.exports = kr0;
  kr0.sync = FvQ;
}