function lj2({
  isFocused: A,
  isSelected: B,
  children: Q,
  shouldShowDownArrow: Z,
  shouldShowUpArrow: G
}) {
  return c_.default.createElement(k, null, A ? c_.default.createElement(O, {
    color: "suggestion"
  }, AA.pointer, " ") : Z ? c_.default.createElement(O, {
    color: "secondaryText"
  }, AA.arrowDown, " ") : G ? c_.default.createElement(O, {
    color: "secondaryText"
  }, AA.arrowUp, " ") : c_.default.createElement(O, null, "  "), c_.default.createElement(O, {
    color: B ? "success" : A ? "suggestion" : undefined
  }, Q), B && c_.default.createElement(O, {
    color: "success"
  }, AA.tick));
}