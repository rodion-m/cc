function FdB({
  toolUseConfirm: A,
  onDone: B,
  onReject: Q,
  verbose: Z,
  toolUseContext: G
}) {
  let [Y] = pB();
  let I = xO5(A);
  let W = A.tool.userFacingName(A.input);
  let J = A.tool.isReadOnly(A.input);
  let F = `${J ? "Read" : "Edit"} file`;
  let V = H => H;
  if (!I) {
    return XW1.default.createElement(zg1, {
      toolUseConfirm: A,
      toolUseContext: G,
      onDone: B,
      onReject: Q,
      verbose: Z
    });
  }
  let K = XW1.default.createElement(k, {
    flexDirection: "column",
    paddingX: 2,
    paddingY: 1
  }, XW1.default.createElement(O, null, W, "(", A.tool.renderToolUseMessage(A.input, {
    theme: Y,
    verbose: Z
  }), ")"));
  return XW1.default.createElement(DO, {
    toolUseConfirm: A,
    toolUseContext: G,
    onDone: B,
    onReject: Q,
    title: F,
    content: K,
    path: I,
    parseInput: V,
    operationType: J ? "read" : "write",
    completionType: "tool_use_single",
    languageName: "none"
  });
}