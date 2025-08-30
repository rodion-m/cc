function jA({
  children: A,
  height: B
}) {
  if (sj2.useContext(rj2)) {
    return A;
  }
  return Ww.createElement(wQ6, null, Ww.createElement(k, {
    flexDirection: "row",
    height: B,
    overflowY: "hidden"
  }, Ww.createElement(O, null, "  ", "⎿ \xA0"), A));
}