async A => {
  return new Promise(B => {
    let Q = 0;
    let Z = 0;
    Q = Object.keys(A).length;
    if (Q === 0) {
      B({
        clients: [],
        tools: [],
        commands: []
      });
      return;
    }
    let G = [];
    let Y = [];
    let I = [];
    QC0(W => {
      G.push(W.client);
      Y.push(...W.tools);
      I.push(...W.commands);
      Z++;
      if (Z >= Q) {
        let J = I.reduce((X, F) => {
          let V = F.name.length + (F.description ?? "").length + (F.argumentHint ?? "").length;
          return X + V;
        }, 0);
        J1("tengu_mcp_tools_commands_loaded", {
          tools_count: Y.length,
          commands_count: I.length,
          commands_metadata_length: J
        });
        B({
          clients: G,
          tools: Y,
          commands: I
        });
      }
    }, A).catch(W => {
      RG("prefetchAllMcpResources", `Failed to get MCP resources: ${W instanceof Error ? W.message : String(W)}`);
      B({
        clients: [],
        tools: [],
        commands: []
      });
    });
  });
}