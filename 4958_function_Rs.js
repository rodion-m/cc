function Rs() {
  let A;
  let B = kB1();
  if (B !== undefined) {
    A = B;
  } else {
    let Q = g2() || {};
    A = process.env.ANTHROPIC_MODEL || Q.model || undefined;
  }
  if (o2() && !OG() && A?.includes("opus")) {
    return;
  }
  return A;
}