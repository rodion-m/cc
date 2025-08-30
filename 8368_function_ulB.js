function ulB(A, B, Q) {
  let Z = {
    messages: 0,
    errors: 0
  };
  try {
    let G = M1().readdirSync(A);
    for (let Y of G) {
      try {
        if (EP5(Y.name) < B) {
          M1().unlinkSync($A1(A, Y.name));
          if (Q) {
            Z.messages++;
          } else {
            Z.errors++;
          }
        }
      } catch (I) {
        w1(I);
      }
    }
  } catch (G) {
    if (G instanceof Error && "code" in G && G.code !== "ENOENT") {
      w1(G);
    }
  }
  return Z;
}