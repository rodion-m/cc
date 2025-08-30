function JSB(A, B = {}) {
  let {
    showValues: Q = true,
    hideFunctions: Z = false,
    themeName: G = "dark",
    treeCharColors: Y = {}
  } = B;
  let I = [];
  let W = new WeakSet();
  function J(V, K) {
    if (!K) {
      return V;
    }
    return eB(K, G)(V);
  }
  function X(V, K, H, z = 0) {
    if (typeof V === "string") {
      I.push(K + J(V, Y.value));
      return;
    }
    if (typeof V !== "object" || V === null) {
      if (Q) {
        let C = String(V);
        I.push(K + J(C, Y.value));
      }
      return;
    }
    if (W.has(V)) {
      I.push(K + J("[Circular]", Y.value));
      return;
    }
    W.add(V);
    let D = Object.keys(V).filter(C => {
      let w = V[C];
      if (Z && typeof w === "function") {
        return false;
      }
      return true;
    });
    D.forEach((C, w) => {
      let L = V[C];
      let N = w === D.length - 1;
      let T = z === 0 && w === 0 ? "" : K;
      let M = N ? vY1.lastBranch : vY1.branch;
      let P = J(M, Y.treeChar);
      let _ = C.trim() === "" ? "" : J(C, Y.key);
      let b = T + P + (_ ? " " + _ : "");
      let j = C.trim() !== "";
      if (L && typeof L === "object" && W.has(L)) {
        let l = J("[Circular]", Y.value);
        I.push(b + (j ? ": " : b ? " " : "") + l);
      } else if (L && typeof L === "object" && !Array.isArray(L)) {
        I.push(b);
        let l = N ? vY1.empty : vY1.line;
        let u = J(l, Y.treeChar);
        let o = T + u + " ";
        X(L, o, N, z + 1);
      } else if (Array.isArray(L)) {
        I.push(b + (j ? ": " : b ? " " : "") + "[Array(" + L.length + ")]");
      } else if (Q) {
        let l = typeof L === "function" ? "[Function]" : String(L);
        let u = J(l, Y.value);
        b += (j ? ": " : b ? " " : "") + u;
        I.push(b);
      } else {
        I.push(b);
      }
    });
  }
  let F = Object.keys(A);
  if (F.length === 0) {
    return J("(empty)", Y.value);
  }
  if (F.length === 1 && F[0] !== undefined && F[0].trim() === "" && typeof A[F[0]] === "string") {
    let V = F[0];
    let K = J(vY1.lastBranch, Y.treeChar);
    let H = J(A[V], Y.value);
    return K + " " + H;
  }
  X(A, "", true);
  return I.join(`
`);
}