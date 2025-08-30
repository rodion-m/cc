function WO0({
  serverName: A,
  onComplete: B
}) {
  let [Q] = pB();
  let [Z] = k9();
  let G = S01();
  let [Y, I] = HX.useState(true);
  let [W, J] = HX.useState(null);
  HX.useEffect(() => {
    async function X() {
      try {
        if (!Z.mcp.clients.find(K => K.name === A)) {
          J(`MCP server "${A}" not found`);
          I(false);
          return;
        }
        switch ((await G(A)).client.type) {
          case "connected":
            B(`Successfully reconnected to ${A}`);
            break;
          case "needs-auth":
            J(`${A} requires authentication`);
            I(false);
            B(`${A} requires authentication. Use /mcp to authenticate.`);
            break;
          case "pending":
          case "failed":
            J(`Failed to reconnect to ${A}`);
            I(false);
            B(`Failed to reconnect to ${A}`);
            break;
        }
      } catch (F) {
        let V = F instanceof Error ? F.message : String(F);
        J(V);
        I(false);
        B(`Error: ${V}`);
      }
    }
    X();
  }, [A, G, Z.mcp.clients, B]);
  if (Y) {
    return HX.default.createElement(k, {
      flexDirection: "column",
      gap: 1,
      padding: 1
    }, HX.default.createElement(O, {
      color: "text"
    }, "Reconnecting to ", HX.default.createElement(O, {
      bold: true
    }, A)), HX.default.createElement(k, null, HX.default.createElement(c6, null), HX.default.createElement(O, null, " Establishing connection to MCP server")));
  }
  if (W) {
    return HX.default.createElement(k, {
      flexDirection: "column",
      gap: 1,
      padding: 1
    }, HX.default.createElement(k, null, HX.default.createElement(O, null, eB("error", Q)(AA.cross), " "), HX.default.createElement(O, {
      color: "error"
    }, "Failed to reconnect to ", A)), HX.default.createElement(O, {
      dimColor: true
    }, "Error: ", W));
  }
  return null;
}