function BA1({
  message: A,
  messages: B,
  addMargin: Q,
  tools: Z,
  verbose: G,
  erroredToolUseIDs: Y,
  inProgressToolUseIDs: I,
  resolvedToolUseIDs: W,
  progressMessagesForMessage: J,
  shouldAnimate: X,
  shouldShowDot: F,
  style: V,
  width: K
}) {
  switch (A.type) {
    case "attachment":
      return p3.createElement(WuB, {
        addMargin: Q,
        attachment: A.attachment,
        verbose: G
      });
    case "assistant":
      return p3.createElement(k, {
        flexDirection: "column",
        width: "100%"
      }, A.message.content.map((H, z) => p3.createElement(dN5, {
        key: z,
        param: H,
        addMargin: Q,
        tools: Z,
        verbose: G,
        erroredToolUseIDs: Y,
        inProgressToolUseIDs: I,
        resolvedToolUseIDs: W,
        progressMessagesForMessage: J,
        shouldAnimate: X,
        shouldShowDot: F,
        width: K,
        inProgressToolCallCount: I.size
      })));
    case "user":
      return p3.createElement(k, {
        flexDirection: "column",
        width: "100%"
      }, A.message.content.map((H, z) => p3.createElement(mN5, {
        key: z,
        message: A,
        messages: B,
        addMargin: Q,
        tools: Z,
        progressMessagesForMessage: J,
        param: H,
        style: V,
        verbose: G
      })));
    case "system":
      return p3.createElement(JuB, {
        message: A,
        addMargin: Q,
        verbose: G
      });
  }
}