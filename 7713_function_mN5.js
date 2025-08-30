function mN5({
  message: A,
  messages: B,
  addMargin: Q,
  tools: Z,
  progressMessagesForMessage: G,
  param: Y,
  style: I,
  verbose: W
}) {
  let {
    columns: J
  } = CQ();
  switch (Y.type) {
    case "text":
      return p3.createElement(fh1, {
        addMargin: Q,
        param: Y,
        verbose: W
      });
    case "tool_result":
      return p3.createElement(igB, {
        param: Y,
        message: A,
        messages: B,
        progressMessagesForMessage: G,
        style: I,
        tools: Z,
        verbose: W,
        width: J - 5
      });
    default:
      return;
  }
}