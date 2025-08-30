function TN6(A, B, Q) {
  let Z = M1();
  let G = i2();
  let Y = Zo2(S$(KQ()), MN6, G);
  let I = Zo2(Y, ON6(Q));
  if (!hVA(Y)) {
    w1(new Error(`Failed to create directory for bash output: ${Y}`));
    return "";
  }
  try {
    Z.writeFileSync(I, RN6(Q, A, B), {
      encoding: "utf-8",
      flush: true
    });
    return I;
  } catch (W) {
    w1(W instanceof Error ? W : new Error(String(W)));
    return "";
  }
}