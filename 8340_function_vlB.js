function vlB({
  context: A,
  commands: B,
  logs: Q,
  initialTools: Z,
  mcpClients: G,
  dynamicMcpConfig: Y,
  appState: I,
  onChangeAppState: W,
  debug: J,
  strictMcpConfig: X = false,
  appendSystemPrompt: F,
  agentDefinitions: V
}) {
  let {
    rows: K
  } = CQ();
  let H = Q.filter(C => !C.isSidechain);
  I2();
  function z() {
    process.exit(1);
  }
  async function D(C) {
    let w = Q[C];
    if (!w) {
      return;
    }
    try {
      A.unmount?.();
      let L = await Qb(w, Z);
      if (!L) {
        throw new Error("Failed to load conversation");
      }
      await G3();
      K5(xg1.default.createElement(h7, {
        initialState: I,
        onChangeAppState: W
      }, xg1.default.createElement(CA1, {
        initialPrompt: "",
        debug: J,
        commands: B,
        initialTools: Z,
        initialMessages: L.messages,
        initialCheckpoints: L.log.checkpoints,
        mcpClients: G,
        dynamicMcpConfig: Y,
        strictMcpConfig: X,
        appendSystemPrompt: F,
        agentDefinitions: V
      })), {
        exitOnCtrlC: false
      });
    } catch (L) {
      w1(L);
      throw L;
    }
  }
  return xg1.default.createElement(CI1, {
    logs: H,
    maxHeight: K,
    onCancel: z,
    onSelect: D
  });
}