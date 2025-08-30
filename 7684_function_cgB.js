function cgB({
  message: A,
  progressMessagesForMessage: B,
  style: Q,
  tool: Z,
  tools: G,
  verbose: Y,
  width: I
}) {
  let [W] = pB();
  if (!A.toolUseResult || !Z) {
    return null;
  }
  let J = Z.renderToolResultMessage(A.toolUseResult, de(B), {
    style: Q,
    theme: W,
    tools: G,
    verbose: Y
  });
  if (J === null) {
    return null;
  }
  return nI1.createElement(k, {
    flexDirection: "row",
    width: I
  }, J, nI1.createElement(O, null, dgB));
}