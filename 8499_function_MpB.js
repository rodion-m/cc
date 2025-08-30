function MpB({
  messages: A
}) {
  if (A.length === 0) {
    return null;
  }
  return z4.default.createElement(k, {
    flexDirection: "column",
    gap: 0,
    marginBottom: 1
  }, z4.default.createElement(k, null, z4.default.createElement(O, {
    color: "warning"
  }, AA.warning, " Setup notes:")), A.map((B, Q) => z4.default.createElement(k, {
    key: Q,
    marginLeft: 2
  }, z4.default.createElement(O, {
    color: "secondaryText"
  }, "• ", B))));
}