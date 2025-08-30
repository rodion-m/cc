function _R(A, B = "utf8") {
  try {
    let Q = M1();
    let {
      resolvedPath: Z
    } = OK(Q, A);
    let {
      buffer: G,
      bytesRead: Y
    } = Q.readSync(Z, {
      length: 4096
    });
    let I = G.toString(B, 0, Y);
    return hI9(I);
  } catch (Q) {
    w1(Q);
    return "LF";
  }
}