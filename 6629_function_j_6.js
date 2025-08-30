function j_6(A, B = "", Q = {}) {
  if (B.endsWith("/")) {
    B = B.slice(0, -1);
  }
  if (Q.prependPathname) {
    return `${B}/.well-known/${A}`;
  } else {
    return `/.well-known/${A}${B}`;
  }
}