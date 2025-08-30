function TM5(A, B) {
  return A.reduce((Q, Z) => {
    let G = B.options.tools.find(W => W.name === Z.name);
    let Y = G?.inputSchema.safeParse(Z.input);
    let I = Y?.success ? Boolean(G?.isConcurrencySafe(Y.data)) : false;
    if (I && Q[Q.length - 1]?.isConcurrencySafe) {
      Q[Q.length - 1].blocks.push(Z);
    } else {
      Q.push({
        isConcurrencySafe: I,
        blocks: [Z]
      });
    }
    return Q;
  }, []);
}