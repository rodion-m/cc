function xcB(A, B, Q, Z, G, Y, I, W, J) {
  s0((X, F) => {
    if (!F.escape) {
      return;
    }
    if (G === "transcript") {
      return;
    }
    if (Y?.aborted) {
      return;
    }
    if (!Y) {
      return;
    }
    if (Q) {
      return;
    }
    if (HA1() && W === "INSERT") {
      return;
    }
    if (Z.length > 0) {
      if (I) {
        I();
      }
    }
    J1("tengu_cancel", {});
    A(() => []);
    B();
  });
}