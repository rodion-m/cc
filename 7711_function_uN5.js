function uN5({
  content: A,
  addMargin: B,
  dot: Q,
  color: Z,
  dimColor: G
}) {
  let {
    columns: Y
  } = CQ();
  return hV.createElement(k, {
    flexDirection: "row",
    marginTop: B ? 1 : 0,
    width: "100%"
  }, Q && hV.createElement(k, {
    minWidth: 2
  }, hV.createElement(O, {
    color: Z,
    dimColor: G
  }, qM)), hV.createElement(k, {
    flexDirection: "column",
    width: Y - 10
  }, hV.createElement(O, {
    color: Z,
    dimColor: G,
    wrap: "wrap"
  }, A.trim())));
}