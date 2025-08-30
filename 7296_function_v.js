function $v({
  title: A,
  subtitle: B,
  children: Q,
  onCancel: Z,
  borderColor: G = "secondaryBorder"
}) {
  let Y = I2();
  s0((I, W) => {
    if (W.escape) {
      Z();
      return;
    }
  });
  return GD.default.createElement(GD.default.Fragment, null, GD.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1,
    paddingBottom: 1,
    borderStyle: "round",
    borderColor: G,
    gap: 1
  }, GD.default.createElement(k, {
    flexDirection: "column"
  }, GD.default.createElement(O, {
    bold: true
  }, A), B && GD.default.createElement(O, {
    dimColor: true
  }, B)), Q), GD.default.createElement(k, {
    marginLeft: 3
  }, GD.default.createElement(O, {
    dimColor: true
  }, Y.pending ? GD.default.createElement(GD.default.Fragment, null, "Press ", Y.keyName, " again to exit") : GD.default.createElement(GD.default.Fragment, null, "Enter to confirm · Esc to exit"))));
}