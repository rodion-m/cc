function bN5(A) {
  try {
    return A.renderToolUseQueuedMessage?.();
  } catch (B) {
    w1(new Error(`Error rendering tool use queued message for ${A.name}: ${B}`));
    return null;
  }
}