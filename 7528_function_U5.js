function _U5(A, B) {
  let Q = M1();
  if (Nd().startsWith("win32")) {
    try {
      let I = $S(A);
      if (!Q.existsSync(I)) {
        Q.mkdirSync(I);
      }
      if (Q.existsSync(A)) {
        try {
          let J = Q.statSync(A);
          let X = Q.statSync(B);
          if (J.size === X.size) {
            return false;
          }
        } catch {}
        let W = `${A}.old.${Date.now()}`;
        Q.renameSync(A, W);
        try {
          Q.copyFileSync(B, A);
          try {
            Q.unlinkSync(W);
          } catch {}
        } catch (J) {
          try {
            Q.renameSync(W, A);
          } catch (X) {
            let F = new Error(`Failed to restore old executable: ${X}`, {
              cause: J
            });
            w1(F);
            throw F;
          }
          throw J;
        }
      } else {
        if (!Q.existsSync(B)) {
          throw new Error(`Source file does not exist: ${B}`);
        }
        Q.copyFileSync(B, A);
      }
      return true;
    } catch (I) {
      w1(new Error(`Failed to copy executable from ${B} to ${A}: ${I}`));
      return false;
    }
  }
  try {
    if (Q.existsSync(A)) {
      try {
        let I = Q.readlinkSync(A);
        let W = mv($S(A), I);
        let J = mv(B);
        if (W === J) {
          return false;
        }
      } catch {}
      Q.unlinkSync(A);
    }
  } catch (I) {
    w1(new Error(`Failed to check/remove existing symlink: ${I}`));
  }
  let Y = `${A}.tmp.${process.pid}.${Date.now()}`;
  try {
    Q.symlinkSync(B, Y);
    Q.renameSync(Y, A);
    return true;
  } catch (I) {
    try {
      if (Q.existsSync(Y)) {
        Q.unlinkSync(Y);
      }
    } catch {}
    w1(new Error(`Failed to create symlink from ${A} to ${B}: ${I}`));
    return false;
  }
}