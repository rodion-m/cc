function Wf6() {
  try {
    if (!M1().existsSync(iB())) {
      M1().mkdirSync(iB());
    }
    if (M1().existsSync(zm())) {
      let A = M1().statSync(zm());
      if (Date.now() - A.mtimeMs < If6) {
        return false;
      }
      try {
        M1().unlinkSync(zm());
      } catch (Q) {
        w1(Q);
        return false;
      }
    }
    M1().writeFileSync(zm(), `${process.pid}`, {
      encoding: "utf8",
      flush: false
    });
    return true;
  } catch (A) {
    w1(A);
    return false;
  }
}