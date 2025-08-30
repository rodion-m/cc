function ugB({
  progressMessagesForMessage: A,
  tool: B,
  tools: Q,
  param: Z,
  verbose: G
}) {
  let [Y] = pB();
  if (typeof Z.content === "string" && Z.content.startsWith(aU)) {
    return OS.createElement(jA, {
      height: 1
    }, OS.createElement(t01, null));
  }
  if (typeof Z.content === "string" && Z.content.startsWith(eZ1)) {
    let I = Z.content.substring(eZ1.length);
    return OS.createElement(z_1, {
      plan: I,
      themeName: Y
    });
  }
  if (!B) {
    return OS.createElement(z5, {
      result: Z.content,
      verbose: G
    });
  }
  return B.renderToolUseErrorMessage(Z.content, {
    progressMessagesForMessage: de(A),
    tools: Q,
    verbose: G
  });
}