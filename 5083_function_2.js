function $2(A, B) {
  x1(`MCP server "${A}": ${B}`);
  try {
    let Q = ON.mcpLogs(A);
    let Z = new Date().toISOString();
    let G = LY0(Q, MY0 + ".txt");
    if (!M1().existsSync(Q)) {
      M1().mkdirSync(Q);
    }
    if (!M1().existsSync(G)) {
      M1().writeFileSync(G, "[]", {
        encoding: "utf8",
        flush: false
      });
    }
    let Y = {
      debug: B,
      timestamp: Z,
      sessionId: i2(),
      cwd: M1().cwd()
    };
    let I = OY0(G);
    I.push(Y);
    M1().writeFileSync(G, JSON.stringify(I, null, 2), {
      encoding: "utf8",
      flush: false
    });
  } catch {}
}