function UdB({
  toolUseConfirm: A,
  toolUseContext: B,
  onDone: Q,
  onReject: Z,
  verbose: G
}) {
  s0((W, J) => {
    if (J.ctrl && W === "c") {
      Q();
      Z();
      A.onReject();
    }
  });
  let Y = A.tool.userFacingName(A.input);
  WdB(`Claude needs your permission to use ${Y}`);
  let I = uO5(A.tool);
  return RT0.createElement(I, {
    toolUseContext: B,
    toolUseConfirm: A,
    onDone: Q,
    onReject: Z,
    verbose: G
  });
}