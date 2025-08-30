function RJ(A) {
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
    if (Y >= 2) {
      if (G[0] === 255 && G[1] === 254) {
        return "utf16le";
      }
    }
    if (Y >= 3 && G[0] === 239 && G[1] === 187 && G[2] === 191) {
      return "utf8";
    }
    if (G.slice(0, Y).toString("utf8").length > 0) {
      return "utf8";
    } else {
      return "ascii";
    }
  } catch (Q) {
    w1(Q);
    return "utf8";
  }
}