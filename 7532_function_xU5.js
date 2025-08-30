function xU5(A) {
  let B = M1();
  try {
    if (B.existsSync(A)) {
      let Q = B.readlinkSync(A);
      let Z = mv($S(A), Q);
      if (B.existsSync(Z) && j01(Z)) {
        return Z;
      }
    }
  } catch {}
  return null;
}