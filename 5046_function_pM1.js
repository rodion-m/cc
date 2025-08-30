function pM1(A, B, Q, Z = true) {
  if (!Fo(A, Q)) {
    if (Q) {
      console.error(`Error: '${A}' is not a valid array config key in global config`);
    } else {
      console.error(`Error: '${A}' is not a valid array config key in project config`);
    }
    if (Z) {
      process.exit(1);
    } else {
      return;
    }
  }
  if (Q) {
    let G = V0();
    let Y = A;
    let I = G[Y] || [];
    let W = new Set(I);
    let J = W.size;
    for (let X of B) {
      W.add(X);
    }
    if (W.size > J) {
      let X = Array.from(W).sort();
      PA({
        ...G,
        [Y]: X
      });
    }
  } else {
    let G = A;
    Aa4(G, B);
    let Y = D9();
    let I = Y[G] || [];
    let W = new Set(I);
    let J = W.size;
    for (let X of B) {
      W.add(X);
    }
    if (W.size > J) {
      let X = Array.from(W).sort();
      u8({
        ...Y,
        [G]: X
      });
    }
  }
  if (Z) {
    process.exit(0);
  }
}