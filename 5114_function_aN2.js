function aN2() {
  let A = SY0();
  if (!A) {
    return null;
  }
  let B = M1();
  let Q = A.startsWith("~") ? A.replace("~", tM1()) : A;
  try {
    if (B.existsSync(Q)) {
      let Z = B.statSync(Q);
      if (Z.isFile() || Z.isSymbolicLink()) {
        return A;
      }
    }
  } catch {}
  return null;
}