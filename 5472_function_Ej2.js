async function Ej2() {
  let A = io();
  let B = `${A}.bak`;
  try {
    let {
      code: Q
    } = await Q2("defaults", ["export", "com.apple.Terminal", A]);
    if (Q !== 0) {
      return null;
    }
    if (M1().existsSync(A)) {
      await Q2("defaults", ["export", "com.apple.Terminal", B]);
      jB6(B);
      return B;
    }
    return null;
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
    return null;
  }
}