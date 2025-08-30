async function $P5() {
  let A = M1();
  let B = dlB();
  let Q = ON.errors();
  let Z = ON.baseLogs();
  let G = ulB(Q, B, false);
  try {
    if (A.existsSync(Z)) {
      let I = A.readdirSync(Z).filter(W => W.isDirectory() && W.name.startsWith("mcp-logs-")).map(W => $A1(Z, W.name));
      for (let W of I) {
        G = UP5(G, ulB(W, B, true));
        try {
          if (A.isDirEmptySync(W)) {
            A.rmdirSync(W);
          }
        } catch {}
      }
    }
  } catch (Y) {
    if (Y instanceof Error && "code" in Y && Y.code !== "ENOENT") {
      w1(Y);
    }
  }
  return G;
}