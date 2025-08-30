function uf1({
  children: A,
  dynamicMcpConfig: B,
  isStrictMcpConfig: Q
}) {
  let {
    reconnectMcpServer: Z
  } = QvB(B, Q);
  let G = gv.useMemo(() => ({
    reconnectMcpServer: Z
  }), [Z]);
  return gv.default.createElement(ZvB.Provider, {
    value: G
  }, A);
}