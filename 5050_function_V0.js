function V0() {
  try {
    let A = M1().existsSync(NJ()) ? M1().statSync(NJ()) : null;
    if (eT.config && A) {
      if (A.mtimeMs <= eT.mtime) {
        return eT.config;
      }
    }
    let B = EY0(D_(NJ(), nK));
    if (A) {
      eT = {
        config: B,
        mtime: A.mtimeMs
      };
    } else {
      eT = {
        config: B,
        mtime: Date.now()
      };
    }
    return EY0(B);
  } catch {
    return EY0(D_(NJ(), nK));
  }
}