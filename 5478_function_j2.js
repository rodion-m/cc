async function $j2() {
  let A = ZT1();
  let B = `${A}.bak`;
  try {
    await Q2("defaults", ["export", "com.googlecode.iterm2", A]);
    if (M1().existsSync(A)) {
      M1().copyFileSync(A, B);
      xB6(B);
      return B;
    }
    return null;
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
    return null;
  }
}