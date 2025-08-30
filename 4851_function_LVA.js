async function LVA(A) {
  let B = await LN().getLastLog(A);
  if (B !== null && B !== undefined) {
    let Q = B[B.length - 1];
    let {
      summaries: Z,
      checkpoints: G
    } = await Lo1(A);
    let Y = Q ? Z.get(Q.uuid) : undefined;
    return wVA(B, 0, Y, Array.from(G.values()));
  }
  return null;
}