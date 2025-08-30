function RG(A, B) {
  zA(o1.red(`MCP server "${A}" ${B}`));
  if ((g2() || {}).cleanupPeriodDays === 0) {
    return;
  }
  try {
    let Z = ON.mcpLogs(A);
    let G = B instanceof Error ? B.stack || B.message : String(B);
    let Y = new Date().toISOString();
    let I = LY0(Z, MY0 + ".txt");
    if (!M1().existsSync(Z)) {
      M1().mkdirSync(Z);
    }
    if (!M1().existsSync(I)) {
      M1().writeFileSync(I, "[]", {
        encoding: "utf8",
        flush: false
      });
    }
    let W = {
      error: G,
      timestamp: Y,
      sessionId: i2(),
      cwd: M1().cwd()
    };
    let J = OY0(I);
    J.push(W);
    M1().writeFileSync(I, JSON.stringify(J, null, 2), {
      encoding: "utf8",
      flush: false
    });
  } catch {}
}