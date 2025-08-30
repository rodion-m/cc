function B9Q(A, B) {
  A = A || 10;
  let Q = new Array(A);
  let Z = new Array(A);
  let G = 0;
  let Y = 0;
  let I;
  B = B !== undefined ? B : 1000;
  return function W(J) {
    let X = Date.now();
    let F = Z[Y];
    if (!I) {
      I = X;
    }
    Q[G] = J;
    Z[G] = X;
    let V = Y;
    let K = 0;
    while (V !== G) {
      K += Q[V++];
      V = V % A;
    }
    G = (G + 1) % A;
    if (G === Y) {
      Y = (Y + 1) % A;
    }
    if (X - I < B) {
      return;
    }
    let H = F && X - F;
    if (H) {
      return Math.round(K * 1000 / H);
    } else {
      return undefined;
    }
  };
}