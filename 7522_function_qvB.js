function qvB(A, B) {
  let Q = M1();
  if (!Q.existsSync($S(B))) {
    Q.mkdirSync($S(B));
  }
  let Z = `${B}.tmp.${process.pid}.${Date.now()}`;
  try {
    Q.copyFileSync(A, Z);
    Q.chmodSync(Z, 493);
    Q.renameSync(Z, B);
  } catch (G) {
    try {
      if (Q.existsSync(Z)) {
        Q.unlinkSync(Z);
      }
    } catch {}
    throw G;
  }
}