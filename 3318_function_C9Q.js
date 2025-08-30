(A, B) => {
  let {
    length: Q
  } = A = A ? A.filter(Boolean) : [];
  if (B || Q) {
    let Z = new AbortController();
    let G;
    let Y = function (X) {
      if (!G) {
        G = true;
        W();
        let F = X instanceof Error ? X : this.reason;
        Z.abort(F instanceof c2 ? F : new oH(F instanceof Error ? F.message : F));
      }
    };
    let I = B && setTimeout(() => {
      I = null;
      Y(new c2(`timeout ${B} of ms exceeded`, c2.ETIMEDOUT));
    }, B);
    let W = () => {
      if (A) {
        if (I) {
          clearTimeout(I);
        }
        I = null;
        A.forEach(X => {
          if (X.unsubscribe) {
            X.unsubscribe(Y);
          } else {
            X.removeEventListener("abort", Y);
          }
        });
        A = null;
      }
    };
    A.forEach(X => X.addEventListener("abort", Y));
    let {
      signal: J
    } = Z;
    J.unsubscribe = () => P0.asap(W);
    return J;
  }
}