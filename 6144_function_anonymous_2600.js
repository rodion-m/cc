async (A, B, Q) => {
  let Z = DV(A);
  let [G, ...Y] = await Promise.all([Po2(A, B, Q), ...Z.map(async W => ({
    subcommand: W,
    prefix: await Po2(W, B, Q)
  }))]);
  if (!G) {
    return null;
  }
  let I = Y.reduce((W, {
    subcommand: J,
    prefix: X
  }) => {
    if (X) {
      W.set(J, X);
    }
    return W;
  }, new Map());
  return {
    ...G,
    subcommandPrefixes: I
  };
}