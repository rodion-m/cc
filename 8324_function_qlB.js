function qlB({
  isFocused: A,
  isSelected: B,
  children: Q
}) {
  return LW1.default.createElement(k, {
    gap: 1,
    paddingLeft: A ? 0 : 2
  }, A && LW1.default.createElement(O, {
    color: "suggestion"
  }, AA.pointer), LW1.default.createElement(O, {
    color: B ? "success" : A ? "suggestion" : undefined
  }, Q), B && LW1.default.createElement(O, {
    color: "success"
  }, AA.tick));
}