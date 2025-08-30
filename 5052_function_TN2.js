function TN2(A, B, Q) {
  let Z = LN2(A);
  let G = M1();
  if (!G.existsSync(Z)) {
    G.mkdirSync(Z);
  }
  let Y = Object.fromEntries(Object.entries(B).filter(([I, W]) => JSON.stringify(W) !== JSON.stringify(Q[I])));
  NN(A, JSON.stringify(Y, null, 2));
}