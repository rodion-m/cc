(A, B, Q, ...Z) => {
  if (A === "rgb") {
    if (B === "ansi16m") {
      return H$[Q].ansi16m(...Z);
    }
    if (B === "ansi256") {
      return H$[Q].ansi256(H$.rgbToAnsi256(...Z));
    }
    return H$[Q].ansi(H$.rgbToAnsi(...Z));
  }
  if (A === "hex") {
    return Qs1("rgb", B, Q, ...H$.hexToRgb(...Z));
  }
  return H$[Q][A](...Z);
}