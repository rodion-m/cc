function IpB({
  isFocused: A,
  isSelected: B,
  children: Q
}) {
  return SW1.default.createElement(k, {
    gap: 1,
    paddingLeft: A ? 0 : 2
  }, A && SW1.default.createElement(O, {
    color: "suggestion"
  }, AA.pointer), SW1.default.createElement(O, {
    color: B ? "success" : A ? "suggestion" : undefined
  }, Q), B && SW1.default.createElement(O, {
    color: "success"
  }, AA.tick));
}