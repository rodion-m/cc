function PN2(A, B, Q) {
  let Z = LN2(A);
  let G = M1();
  if (!G.existsSync(Z)) {
    G.mkdirSync(Z);
  }
  let Y;
  try {
    let I = `${A}.lock`;
    let W = Date.now();
    Y = MN2.lockSync(A, {
      lockfilePath: I
    });
    if (Date.now() - W > 100) {
      x1("Lock acquisition took longer than expected - another Claude instance may be running");
    }
    let X = D_(A, B);
    let F = Q(X);
    let V = Object.fromEntries(Object.entries(F).filter(([K, H]) => JSON.stringify(H) !== JSON.stringify(B[K])));
    if (G.existsSync(A)) {
      try {
        let K = `${A}.backup`;
        G.copyFileSync(A, K);
      } catch (K) {
        zA(`Failed to backup config: ${K}`);
      }
    }
    NN(A, JSON.stringify(V, null, 2));
  } finally {
    if (Y) {
      Y();
    }
  }
}