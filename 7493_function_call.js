async call() {
    let A = [];
    try {
      let Q = new Promise((Z, G) => {
        setTimeout(() => G(new Error("Timeout")), 500);
      });
      await Promise.race([XO0(), Q]);
      A = FO0(DI1());
    } catch {}
    if (A.length > 0) {
      return JvB(A);
    }
    let B = FO0();
    if (B.length > 0) {
      return JvB(B);
    }
    return `See the full changelog at: ${IvB}`;
  }