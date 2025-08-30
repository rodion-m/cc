async function cD0(A, B, Q) {
  if (!A) {
    return;
  }
  if (dD0(A) <= mD0() * Qx6) {
    return;
  }
  try {
    let Y = await vP(typeof A === "string" ? [{
      role: "user",
      content: A
    }] : [{
      role: "user",
      content: A
    }], [], Q);
    if (Y && Y > mD0()) {
      throw new mZ1(B, Y);
    }
  } catch (G) {
    if (G instanceof mZ1) {
      throw G;
    }
    w1(G instanceof Error ? G : new Error(String(G)));
  }
}