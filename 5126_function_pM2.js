function pM2(A, B, {
  signal: Q,
  edges: Z
} = {}) {
  let G = undefined;
  let Y = null;
  let I = Z != null && Z.includes("leading");
  let W = Z == null || Z.includes("trailing");
  let J = () => {
    if (Y !== null) {
      A.apply(G, Y);
      G = undefined;
      Y = null;
    }
  };
  let X = () => {
    if (W) {
      J();
    }
    H();
  };
  let F = null;
  let V = () => {
    if (F != null) {
      clearTimeout(F);
    }
    F = setTimeout(() => {
      F = null;
      X();
    }, B);
  };
  let K = () => {
    if (F !== null) {
      clearTimeout(F);
      F = null;
    }
  };
  let H = () => {
    K();
    G = undefined;
    Y = null;
  };
  let z = () => {
    K();
    J();
  };
  let D = function (...C) {
    if (Q?.aborted) {
      return;
    }
    G = this;
    Y = C;
    let w = F == null;
    V();
    if (I && w) {
      J();
    }
  };
  D.schedule = V;
  D.cancel = H;
  D.flush = z;
  Q?.addEventListener("abort", H, {
    once: true
  });
  return D;
}