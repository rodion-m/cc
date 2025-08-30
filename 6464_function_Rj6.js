function Rj6(A) {
  let B = [];
  let Q = 0;
  while (Q < A.length) {
    let Z = A[Q];
    if (!Z) {
      Q++;
      continue;
    }
    if (Z.type === "remove") {
      let G = [Z];
      let Y = Q + 1;
      while (Y < A.length && A[Y]?.type === "remove") {
        let W = A[Y];
        if (W) {
          G.push(W);
        }
        Y++;
      }
      let I = [];
      while (Y < A.length && A[Y]?.type === "add") {
        let W = A[Y];
        if (W) {
          I.push(W);
        }
        Y++;
      }
      if (G.length > 0 && I.length > 0) {
        let W = Math.min(G.length, I.length);
        for (let J = 0; J < W; J++) {
          let X = G[J];
          let F = I[J];
          if (X && F) {
            X.wordDiff = true;
            F.wordDiff = true;
            X.matchedLine = F;
            F.matchedLine = X;
          }
        }
        B.push(...G.filter(Boolean));
        B.push(...I.filter(Boolean));
        Q = Y;
      } else {
        B.push(Z);
        Q++;
      }
    } else {
      B.push(Z);
      Q++;
    }
  }
  return B;
}