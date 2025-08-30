function bh1({
  param: {
    text: A
  },
  addMargin: B
}) {
  let Q = T4(A, "bash-input");
  if (!Q) {
    return null;
  }
  return TS.createElement(k, {
    flexDirection: "column",
    marginTop: B ? 1 : 0,
    width: "100%"
  }, TS.createElement(k, null, TS.createElement(O, {
    color: "bashBorder"
  }, "!"), TS.createElement(O, {
    color: "secondaryText"
  }, " ", Q)));
}