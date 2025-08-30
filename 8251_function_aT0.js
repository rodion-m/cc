function aT0() {
  let B = g2()?.statusLine;
  let Q = B !== undefined;
  if (Q && B) {
    x1(`StatusLine is enabled with command: ${B.command}`);
  }
  return Q;
}