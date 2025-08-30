function sgB({
  isError: A,
  isUnresolved: B,
  shouldAnimate: Q
}) {
  let Z = agB(Q);
  return rR0.default.createElement(k, {
    minWidth: 2
  }, rR0.default.createElement(O, {
    color: B ? "secondaryText" : A ? "error" : "success"
  }, !Q || Z || A || !B ? qM : "  "));
}