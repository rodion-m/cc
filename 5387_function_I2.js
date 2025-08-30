function I2(A) {
  let [B, Q] = PP2.useState({
    pending: false,
    keyName: null
  });
  let Z = YP(Y => Q({
    pending: Y,
    keyName: "Ctrl-C"
  }), A ? A : async () => {
    await t9(0);
  });
  let G = YP(Y => Q({
    pending: Y,
    keyName: "Ctrl-D"
  }), A ? A : async () => {
    await t9(0);
  });
  s0((Y, I) => {
    if (I.ctrl && Y === "c") {
      Z();
    }
    if (I.ctrl && Y === "d") {
      G();
    }
  });
  return B;
}