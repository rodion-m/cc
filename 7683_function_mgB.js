function mgB({
  input: A,
  progressMessagesForMessage: B,
  style: Q,
  tool: Z,
  tools: G,
  messages: Y,
  verbose: I
}) {
  let {
    columns: W
  } = CQ();
  let [J] = pB();
  if (!Z) {
    return iI1.createElement(l8, null);
  }
  let X = Z.inputSchema.safeParse(A);
  if (!X.success) {
    return iI1.createElement(l8, null);
  }
  return Z.renderToolUseRejectedMessage(X.data, {
    columns: W,
    messages: Y,
    tools: G,
    verbose: I,
    progressMessagesForMessage: de(B),
    style: Q,
    theme: J
  });
}