async function n_6() {
  try {
    let A = _k1();
    for (let B of A) {
      let Q = WBB(B);
      if (!Q) {
        try {
          M1().unlinkSync(B);
        } catch (Y) {
          w1(Y);
        }
        continue;
      }
      let Z = await CBB(Q.runningInWindows, Q.port);
      let G = false;
      if (Q.pid) {
        if (!IBB(Q.pid)) {
          if (JQ() !== "wsl") {
            G = true;
          } else if (!(await vD0(Z, Q.port))) {
            G = true;
          }
        }
      } else if (!(await vD0(Z, Q.port))) {
        G = true;
      }
      if (G) {
        try {
          M1().unlinkSync(B);
        } catch (Y) {
          w1(Y);
        }
      }
    }
  } catch (A) {
    w1(A);
  }
}