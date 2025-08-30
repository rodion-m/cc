async function* K1B(A, B = Infinity) {
  let Q = Y => {
    let I = Y.next().then(({
      done: W,
      value: J
    }) => ({
      done: W,
      value: J,
      generator: Y,
      promise: I
    }));
    return I;
  };
  let Z = [...A];
  let G = new Set();
  while (G.size < B && Z.length > 0) {
    let Y = Z.shift();
    G.add(Q(Y));
  }
  while (G.size > 0) {
    let {
      done: Y,
      value: I,
      generator: W,
      promise: J
    } = await Promise.race(G);
    G.delete(J);
    if (!Y) {
      G.add(Q(W));
      if (I !== undefined) {
        yield I;
      }
    } else if (Z.length > 0) {
      let X = Z.shift();
      G.add(Q(X));
    }
  }
}