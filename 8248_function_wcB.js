function wcB({
  mcpClients: A = []
}) {
  let B = A.filter(Y => Y.type === "failed" && Y.config.type !== "sse-ide" && Y.config.type !== "ws-ide");
  let Q = A.filter(Y => Y.type === "needs-auth");
  let Z = B.length > 0 || Q.length > 0;
  let G = D01(Z ? nT0 : 0);
  if (!Z || G) {
    return null;
  }
  return qI.createElement(k, {
    gap: 1
  }, B.length > 0 && qI.createElement(qI.Fragment, null, qI.createElement(O, {
    color: "error"
  }, B.length, " MCP", " ", B.length === 1 ? "server" : "servers", " failed"), qI.createElement(O, {
    dimColor: true
  }, "· /mcp for info")), Q.length > 0 && B.length === 0 && qI.createElement(qI.Fragment, null, qI.createElement(O, {
    color: "warning"
  }, Q.length, " MCP", " ", Q.length === 1 ? "server needs" : "servers need", " ", "auth"), qI.createElement(O, {
    dimColor: true
  }, "· /mcp for info")));
}