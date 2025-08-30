function S01() {
  let A = gv.useContext(ZvB);
  if (!A) {
    throw new Error("useMcpReconnect must be used within MCPConnectionManager");
  }
  return A.reconnectMcpServer;
}