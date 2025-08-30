function _N5(A, B, {
  theme: Q,
  verbose: Z
}) {
  try {
    let G = A.inputSchema.safeParse(B);
    if (!G.success) {
      return "";
    }
    return A.renderToolUseMessage(G.data, {
      theme: Q,
      verbose: Z
    });
  } catch (G) {
    w1(new Error(`Error rendering tool use message for ${A.name}: ${G}`));
    return "";
  }
}