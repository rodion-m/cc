function GuB({
  param: {
    thinking: A
  },
  addMargin: B = false
}) {
  let [Q] = pB();
  if (!A) {
    return null;
  }
  return sI1.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    marginTop: B ? 1 : 0,
    width: "100%"
  }, sI1.default.createElement(O, {
    color: "secondaryText",
    italic: true
  }, "✻ Thinking…"), sI1.default.createElement(k, {
    paddingLeft: 2
  }, sI1.default.createElement(O, {
    color: "secondaryText",
    italic: true
  }, YX(A, Q))));
}