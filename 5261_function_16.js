(A, B, Q) => {
  if (!B) {
    return A;
  }
  if (B.startsWith("#")) {
    if (Q === "foreground") {
      return o1.hex(B)(A);
    } else {
      return o1.bgHex(B)(A);
    }
  }
  if (B.startsWith("ansi256")) {
    let Z = E16.exec(B);
    if (!Z) {
      return A;
    }
    let G = Number(Z[1]);
    if (Q === "foreground") {
      return o1.ansi256(G)(A);
    } else {
      return o1.bgAnsi256(G)(A);
    }
  }
  if (B.startsWith("rgb")) {
    let Z = U16.exec(B);
    if (!Z) {
      return A;
    }
    let G = Number(Z[1]);
    let Y = Number(Z[2]);
    let I = Number(Z[3]);
    if (Q === "foreground") {
      return o1.rgb(G, Y, I)(A);
    } else {
      return o1.bgRgb(G, Y, I)(A);
    }
  }
  return A;
}