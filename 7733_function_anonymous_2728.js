async function (A, B, Q) {
  J1("tengu_add_memory_start", {});
  aN5();
  let Z = byB(Q);
  if (!M1().existsSync(XuB(Q))) {
    try {
      M1().mkdirSync(XuB(Q));
    } catch (G) {
      w1(G instanceof Error ? G : new Error(String(G)));
    }
  }
  try {
    let G = nN5(A);
    let Y = Z.replace(/\n+$/, "");
    let I = Y ? `${Y}
${G}` : G;
    M1().writeFileSync(Q, I, {
      encoding: "utf8",
      flush: true
    });
    B.readFileState.set(Q, {
      content: I,
      timestamp: M1().statSync(Q).mtimeMs
    });
    J1("tengu_add_memory_success", {});
    B.addNotification?.({
      jsx: BT0.createElement(uyB, {
        memoryPath: Q
      })
    }, {
      timeoutMs: 10000
    });
  } catch (G) {
    J1("tengu_add_memory_failure", {});
    B.addNotification?.({
      text: "Failed to save memory: " + (G instanceof Error ? G.message : String(G)),
      color: "error"
    });
    throw G;
  }
}