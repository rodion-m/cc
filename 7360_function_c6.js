function c6() {
  let [A, B] = UH.useState(0);
  let {
    isConnected: Q
  } = BL0();
  XF(() => {
    B(G => (G + 1) % $SB.length);
  }, 120);
  return M2.createElement(k, {
    flexWrap: "wrap",
    height: 1,
    width: 2
  }, M2.createElement(O, {
    color: Q === false ? "secondaryText" : "text"
  }, $SB[A]));
}