UFB => {
  Object.defineProperty(UFB, "__esModule", {
    value: true
  });
  UFB.merge = undefined;
  var HFB = KFB();
  var ye6 = 20;
  function ke6(...A) {
    let B = A.shift();
    let Q = new WeakMap();
    while (A.length > 0) {
      B = DFB(B, A.shift(), 0, Q);
    }
    return B;
  }
  UFB.merge = ke6;
  function UE0(A) {
    if (Ax1(A)) {
      return A.slice();
    }
    return A;
  }
  function DFB(A, B, Q = 0, Z) {
    let G;
    if (Q > ye6) {
      return;
    }
    Q++;
    if (e_1(A) || e_1(B) || CFB(B)) {
      G = UE0(B);
    } else if (Ax1(A)) {
      G = A.slice();
      if (Ax1(B)) {
        for (let Y = 0, I = B.length; Y < I; Y++) {
          G.push(UE0(B[Y]));
        }
      } else if ($G1(B)) {
        let Y = Object.keys(B);
        for (let I = 0, W = Y.length; I < W; I++) {
          let J = Y[I];
          G[J] = UE0(B[J]);
        }
      }
    } else if ($G1(A)) {
      if ($G1(B)) {
        if (!_e6(A, B)) {
          return B;
        }
        G = Object.assign({}, A);
        let Y = Object.keys(B);
        for (let I = 0, W = Y.length; I < W; I++) {
          let J = Y[I];
          let X = B[J];
          if (e_1(X)) {
            if (typeof X === "undefined") {
              delete G[J];
            } else {
              G[J] = X;
            }
          } else {
            let F = G[J];
            let V = X;
            if (zFB(A, J, Z) || zFB(B, J, Z)) {
              delete G[J];
            } else {
              if ($G1(F) && $G1(V)) {
                let K = Z.get(F) || [];
                let H = Z.get(V) || [];
                K.push({
                  obj: A,
                  key: J
                });
                H.push({
                  obj: B,
                  key: J
                });
                Z.set(F, K);
                Z.set(V, H);
              }
              G[J] = DFB(G[J], X, Q, Z);
            }
          }
        }
      } else {
        G = B;
      }
    }
    return G;
  }
  function zFB(A, B, Q) {
    let Z = Q.get(A[B]) || [];
    for (let G = 0, Y = Z.length; G < Y; G++) {
      let I = Z[G];
      if (I.key === B && I.obj === A) {
        return true;
      }
    }
    return false;
  }
  function Ax1(A) {
    return Array.isArray(A);
  }
  function CFB(A) {
    return typeof A === "function";
  }
  function $G1(A) {
    return !e_1(A) && !Ax1(A) && !CFB(A) && typeof A === "object";
  }
  function e_1(A) {
    return typeof A === "string" || typeof A === "number" || typeof A === "boolean" || typeof A === "undefined" || A instanceof Date || A instanceof RegExp || A === null;
  }
  function _e6(A, B) {
    if (!HFB.isPlainObject(A) || !HFB.isPlainObject(B)) {
      return false;
    }
    return true;
  }
}