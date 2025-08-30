function egB({
  addMargin: A,
  param: {
    text: B
  }
}) {
  let {
    columns: Q
  } = CQ();
  if (!B) {
    w1(new Error("No content found in user prompt message"));
    return null;
  }
  return e01.default.createElement(k, {
    flexDirection: "row",
    marginTop: A ? 1 : 0,
    width: "100%"
  }, e01.default.createElement(k, {
    minWidth: 2,
    width: 2
  }, e01.default.createElement(O, {
    color: "secondaryText"
  }, ">")), e01.default.createElement(k, {
    flexDirection: "column",
    width: Q - 4
  }, e01.default.createElement(O, {
    color: "secondaryText",
    wrap: "wrap"
  }, B.trim())));
}