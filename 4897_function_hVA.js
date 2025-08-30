function hVA(A) {
  let B = M1();
  try {
    if (!B.existsSync(A)) {
      B.mkdirSync(A);
    }
    return true;
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
    return false;
  }
}