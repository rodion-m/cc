function axB({
  warnings: A,
  onContinue: B
}) {
  s0((Q, Z) => {
    if (Z.return) {
      B();
    }
  });
  return KX.default.createElement(KX.default.Fragment, null, KX.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, KX.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, KX.default.createElement(O, {
    bold: true
  }, AA.warning, " Setup Warnings"), KX.default.createElement(O, {
    dimColor: true
  }, "We found some potential issues, but you can continue anyway")), A.map((Q, Z) => KX.default.createElement(k, {
    key: Z,
    flexDirection: "column",
    marginBottom: 1
  }, KX.default.createElement(O, {
    color: "warning",
    bold: true
  }, Q.title), KX.default.createElement(O, null, Q.message), Q.instructions.length > 0 && KX.default.createElement(k, {
    flexDirection: "column",
    marginLeft: 2,
    marginTop: 1
  }, Q.instructions.map((G, Y) => KX.default.createElement(O, {
    key: Y,
    dimColor: true
  }, "• ", G))))), KX.default.createElement(k, {
    marginTop: 1
  }, KX.default.createElement(O, {
    bold: true,
    color: "permission"
  }, "Press Enter to continue anyway, or Ctrl+C to exit and fix issues")), KX.default.createElement(k, {
    marginTop: 1
  }, KX.default.createElement(O, {
    dimColor: true
  }, "You can also try the manual setup steps if needed:", " ", KX.default.createElement(O, {
    color: "claude"
  }, GO)))));
}