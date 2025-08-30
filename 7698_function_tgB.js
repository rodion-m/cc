function tgB({
  addMargin: A,
  param: {
    text: B
  }
}) {
  let Q = T4(B, "command-message");
  let Z = T4(B, "command-args");
  if (!Q) {
    return null;
  }
  return aI1.createElement(k, {
    flexDirection: "column",
    marginTop: A ? 1 : 0,
    width: "100%"
  }, aI1.createElement(O, {
    color: "secondaryText"
  }, "> /", Q, " ", Z));
}