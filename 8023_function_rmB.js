async function rmB(A, B, Q) {
  try {
    if (!Q || Q.type !== "connected") {
      throw new Error("IDE client not available");
    }
    await mP("close_tab", {
      tab_name: A
    }, Q, B.options.isNonInteractiveSession);
  } catch (Z) {
    w1(Z);
  }
}