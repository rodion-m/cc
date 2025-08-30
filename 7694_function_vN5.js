function vN5(A, B, Q, {
  verbose: Z,
  inProgressToolCallCount: G
}, Y) {
  let I = Q.filter(J => J.data?.type !== "running_hook");
  let W = Q.filter(J => J.data?.type === "running_hook");
  try {
    let J = A.renderToolUseProgressMessage(I, {
      tools: B,
      verbose: Z,
      terminalSize: Y,
      inProgressToolCallCount: G ?? 1
    });
    let X = xN5(W);
    return RF.default.createElement(RF.default.Fragment, null, X, J);
  } catch (J) {
    w1(new Error(`Error rendering tool use progress message for ${A.name}: ${J}`));
    return null;
  }
}