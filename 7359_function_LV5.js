function LV5() {
  let [A, B] = UH.useState(true);
  XF(() => {
    B(Q => !Q);
  }, 500);
  return M2.createElement(k, {
    flexWrap: "wrap",
    flexGrow: 0,
    height: 1,
    width: 2
  }, M2.createElement(O, {
    dimColor: true
  }, A ? "⚒" : " "));
}