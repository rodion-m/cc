async function O9B(A, B, Q = 5000) {
  let Z = g2();
  let G = Z?.statusLine;
  if (Z?.disableAllHooks === true) {
    return;
  }
  if (!G || G.type !== "command") {
    return;
  }
  let Y = B || AbortSignal.timeout(Q);
  try {
    let I = JSON.stringify(A);
    let W = await mC0(G.command, I, Y);
    if (W.aborted) {
      return;
    }
    if (W.status === 0) {
      let J = W.stdout.trim().split(`
`).flatMap(X => X.trim() || []).join(`
`);
      if (J) {
        return J;
      }
    }
    return;
  } catch (I) {
    zA(`Status hook failed: ${I}`);
    return;
  }
}