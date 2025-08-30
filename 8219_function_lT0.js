function lT0(A) {
  let {
    displayText: B,
    mode: Q,
    hasAtPrefix: Z,
    needsQuotes: G,
    isQuoted: Y,
    isComplete: I
  } = A;
  let W = I ? " " : "";
  if (Y || G) {
    if (Q === "bash") {
      return `"${B}"${W}`;
    } else {
      return `@"${B}"${W}`;
    }
  } else if (Z) {
    if (Q === "bash") {
      return `${B}${W}`;
    } else {
      return `@${B}${W}`;
    }
  } else {
    return B;
  }
}