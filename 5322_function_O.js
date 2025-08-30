function O({
  color: A,
  backgroundColor: B,
  dimColor: Q = false,
  bold: Z = false,
  italic: G = false,
  underline: Y = false,
  strikethrough: I = false,
  inverse: W = false,
  wrap: J = "wrap",
  children: X
}) {
  let [F] = pB();
  if (X === undefined || X === null) {
    return null;
  }
  return FP2.default.createElement("ink-text", {
    style: {
      flexGrow: 0,
      flexShrink: 1,
      flexDirection: "row",
      textWrap: J
    },
    internal_transform: K => {
      if (Q) {
        K = o1.dim(K);
      }
      if (A) {
        K = eB(A, F)(K);
      }
      if (B) {
        K = eB(B, F, "background")(K);
      }
      if (Z) {
        K = o1.bold(K);
      }
      if (G) {
        K = o1.italic(K);
      }
      if (Y) {
        K = o1.underline(K);
      }
      if (I) {
        K = o1.strikethrough(K);
      }
      if (W) {
        K = o1.inverse(K);
      }
      return K;
    }
  }, X);
}