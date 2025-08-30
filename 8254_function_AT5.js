function AT5({
  item: A,
  maxColumnWidth: B,
  isSelected: Q
}) {
  let Z = CQ().columns;
  let G = Z < 80;
  let Y = B ?? A.displayText.length + 5;
  let I = A.color || (Q ? "suggestion" : undefined);
  let W = !Q;
  return mV.createElement(k, {
    key: A.id,
    flexDirection: G ? "column" : "row"
  }, mV.createElement(k, {
    width: G ? undefined : Y
  }, mV.createElement(O, {
    color: I,
    dimColor: W
  }, A.displayText)), A.description && mV.createElement(k, {
    width: Z - (G ? 4 : Y + 4),
    paddingLeft: G ? 4 : 0
  }, mV.createElement(O, {
    color: Q ? "suggestion" : undefined,
    dimColor: !Q,
    wrap: "wrap"
  }, A.description)));
}