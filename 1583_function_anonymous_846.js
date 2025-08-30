H$9 => {
  function X$9(A, B) {
    return c$A(A, B);
  }
  function c$A(A, B, Q) {
    let Z;
    let G = {};
    for (let Y = 0; Y < A.length; Y++) {
      let I = A[Y];
      let W = F$9(I);
      let J = "";
      if (Q === undefined) {
        J = W;
      } else {
        J = Q + "." + W;
      }
      if (W === B.textNodeName) {
        if (Z === undefined) {
          Z = I[W];
        } else {
          Z += "" + I[W];
        }
      } else if (W === undefined) {
        continue;
      } else if (I[W]) {
        let X = c$A(I[W], B, J);
        let F = K$9(X, B);
        if (I[":@"]) {
          V$9(X, I[":@"], J, B);
        } else if (Object.keys(X).length === 1 && X[B.textNodeName] !== undefined && !B.alwaysCreateTextNode) {
          X = X[B.textNodeName];
        } else if (Object.keys(X).length === 0) {
          if (B.alwaysCreateTextNode) {
            X[B.textNodeName] = "";
          } else {
            X = "";
          }
        }
        if (G[W] !== undefined && G.hasOwnProperty(W)) {
          if (!Array.isArray(G[W])) {
            G[W] = [G[W]];
          }
          G[W].push(X);
        } else if (B.isArray(W, J, F)) {
          G[W] = [X];
        } else {
          G[W] = X;
        }
      }
    }
    if (typeof Z === "string") {
      if (Z.length > 0) {
        G[B.textNodeName] = Z;
      }
    } else if (Z !== undefined) {
      G[B.textNodeName] = Z;
    }
    return G;
  }
  function F$9(A) {
    let B = Object.keys(A);
    for (let Q = 0; Q < B.length; Q++) {
      let Z = B[Q];
      if (Z !== ":@") {
        return Z;
      }
    }
  }
  function V$9(A, B, Q, Z) {
    if (B) {
      let G = Object.keys(B);
      let Y = G.length;
      for (let I = 0; I < Y; I++) {
        let W = G[I];
        if (Z.isArray(W, Q + "." + W, true, true)) {
          A[W] = [B[W]];
        } else {
          A[W] = B[W];
        }
      }
    }
  }
  function K$9(A, B) {
    let {
      textNodeName: Q
    } = B;
    let Z = Object.keys(A).length;
    if (Z === 0) {
      return true;
    }
    if (Z === 1 && (A[Q] || typeof A[Q] === "boolean" || A[Q] === 0)) {
      return true;
    }
    return false;
  }
  H$9.prettify = X$9;
}