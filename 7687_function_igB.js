function igB({
  param: A,
  message: B,
  messages: Q,
  progressMessagesForMessage: Z,
  style: G,
  tools: Y,
  verbose: I,
  width: W
}) {
  let J = pgB(A.tool_use_id, Y, Q);
  if (!J) {
    return null;
  }
  if (A.content === mx) {
    return RS.createElement(ggB, null);
  }
  if (A.content === tZ1 || A.content === aU) {
    return RS.createElement(mgB, {
      input: J.toolUse.input,
      progressMessagesForMessage: Z,
      tool: J.tool,
      tools: Y,
      messages: Q,
      style: G,
      verbose: I
    });
  }
  if (A.is_error) {
    return RS.createElement(ugB, {
      progressMessagesForMessage: Z,
      tool: J.tool,
      tools: Y,
      param: A,
      verbose: I
    });
  }
  return RS.createElement(cgB, {
    message: B,
    progressMessagesForMessage: Z,
    style: G,
    tool: J.tool,
    tools: Y,
    verbose: I,
    width: W
  });
}