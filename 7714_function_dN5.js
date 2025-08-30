function dN5({
  param: A,
  addMargin: B,
  tools: Q,
  verbose: Z,
  erroredToolUseIDs: G,
  inProgressToolUseIDs: Y,
  resolvedToolUseIDs: I,
  progressMessagesForMessage: W,
  shouldAnimate: J,
  shouldShowDot: X,
  width: F,
  inProgressToolCallCount: V
}) {
  switch (A.type) {
    case "tool_use":
      return p3.createElement(rgB, {
        param: A,
        addMargin: B,
        tools: Q,
        verbose: Z,
        erroredToolUseIDs: G,
        inProgressToolUseIDs: Y,
        resolvedToolUseIDs: I,
        progressMessagesForMessage: W,
        shouldAnimate: J,
        shouldShowDot: X,
        inProgressToolCallCount: V
      });
    case "text":
      return p3.createElement(ogB, {
        param: A,
        addMargin: B,
        shouldShowDot: X,
        width: F
      });
    case "redacted_thinking":
      return p3.createElement(YuB, {
        addMargin: B
      });
    case "thinking":
      return p3.createElement(GuB, {
        addMargin: B,
        param: A
      });
    default:
      w1(new Error(`Unable to render message type: ${A.type}`));
      return null;
  }
}