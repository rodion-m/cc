function fL(A, B, Q) {
  let Z = [...A];
  let G = [];
  let Y = typeof Q === "number" ? Q : Z.length;
  let I = false;
  let W;
  let J = 0;
  let X = "";
  for (let [F, V] of Z.entries()) {
    let K = false;
    if (YR2.includes(V)) {
      let H = /\d[^m]*/.exec(A.slice(F, F + 18));
      W = H && H.length > 0 ? H[0] : undefined;
      if (J < Y) {
        I = true;
        if (W !== undefined) {
          G.push(W);
        }
      }
    } else if (I && V === "m") {
      I = false;
      K = true;
    }
    if (!I && !K) {
      J++;
    }
    if (!Pt4.test(V) && c81(V.codePointAt())) {
      J++;
      if (typeof Q !== "number") {
        Y++;
      }
    }
    if (J > B && J <= Y) {
      X += V;
    } else if (J === B && !I && W !== undefined) {
      X = GR2(G);
    } else if (J >= Y) {
      X += GR2(G, true, W);
      break;
    }
  }
  return X;
}