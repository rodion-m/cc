async function Ly(A, B, Q) {
  if (!RK()) {
    await W99();
  }
  I99().catch(Z => {
    w1(Z instanceof Error ? Z : new Error(String(Z)));
  });
  return new Promise(Z => {
    Y99(A, B, Q, (G, Y, I) => {
      if (!G) {
        Z(Y.trim().split(`
`).filter(Boolean));
        return;
      }
      if (G.code === 1) {
        Z([]);
        return;
      }
      let W = Y && Y.trim().length > 0;
      let J = G.signal === "SIGTERM" || G.code === "ABORT_ERR";
      let X = G.code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER";
      let F = G.code === 2;
      let V = (J || X || F) && W;
      let K = [];
      if (V) {
        K = Y.trim().split(`
`).filter(Boolean);
        if (K.length > 0 && (J || X)) {
          K = K.slice(0, -1);
        }
      }
      x1(`rg error (signal=${G.signal}, code=${G.code}, stderr: ${I}), ${K.length} results`);
      if (G.code !== 2) {
        w1(G);
      }
      Z(K);
    });
  });
}