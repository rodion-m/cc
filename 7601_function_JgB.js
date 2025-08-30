function JgB({
  selectedTab: A
}) {
  return xd.default.createElement(xd.default.Fragment, null, xd.default.createElement(k, {
    flexDirection: "row",
    gap: 1,
    marginBottom: 1
  }, xd.default.createElement(O, {
    bold: true,
    color: "permission"
  }, "Permissions:"), OF.map(B => xd.default.createElement(O, {
    key: B,
    backgroundColor: A === B ? "permission" : undefined,
    color: A === B ? "inverseText" : undefined,
    bold: A === B
  }, ` ${VN5(B)} `))), xd.default.createElement(O, null, KN5(A)));
}