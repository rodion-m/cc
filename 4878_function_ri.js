function ri(A) {
  return A.replace(/^\t+/gm, B => "  ".repeat(B.length));
}