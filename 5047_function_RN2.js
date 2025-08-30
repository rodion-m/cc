function RN2(A, B, Q, Z = true) {
  if (Q) {
    let G = V0();
    if (!(A in G) || !Array.isArray(G[A])) {
      console.error(`Error: '${A}' is not a valid array config key in global config`);
      if (Z) {
        process.exit(1);
      } else {
        return;
      }
    }
    let Y = A;
    let I = G[Y];
    if (!I) {
      I = [];
    }
    let W = new Set(B);
    let J = I.filter(X => !W.has(X));
    if (I.length !== J.length) {
      PA({
        ...G,
        [Y]: J.sort()
      });
    }
  } else {
    let G = D9();
    let Y = AP[A];
    if (!(A in AP) || !Array.isArray(Y)) {
      console.error(`Error: '${A}' is not a valid array config key in project config`);
      if (Z) {
        process.exit(1);
      } else {
        return;
      }
    }
    let I = A;
    let W = G[I];
    if (!W) {
      W = [];
    }
    let J = new Set(B);
    let X = W.filter(F => !J.has(F));
    if (W.length !== X.length) {
      u8({
        ...G,
        [I]: X.sort()
      });
    }
  }
  if (Z) {
    process.exit(0);
  }
}