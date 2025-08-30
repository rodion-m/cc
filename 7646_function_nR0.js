function nR0({
  count: A,
  countLabel: B,
  secondaryCount: Q,
  secondaryLabel: Z,
  content: G,
  verbose: Y
}) {
  let I = fG.default.createElement(fG.default.Fragment, null, "Found ", fG.default.createElement(O, {
    bold: true
  }, A, " "), A === 0 || A > 1 ? B : B.slice(0, -1));
  let W = Q !== undefined && Z ? fG.default.createElement(fG.default.Fragment, null, " ", "across ", fG.default.createElement(O, {
    bold: true
  }, Q, " "), Q === 0 || Q > 1 ? Z : Z.slice(0, -1)) : null;
  if (Y) {
    return fG.default.createElement(k, {
      flexDirection: "column"
    }, fG.default.createElement(k, {
      flexDirection: "row"
    }, fG.default.createElement(O, null, "\xA0\xA0⎿ \xA0", I, W)), fG.default.createElement(k, {
      marginLeft: 5
    }, fG.default.createElement(O, null, G)));
  }
  return fG.default.createElement(jA, {
    height: 1
  }, fG.default.createElement(O, null, I, W, " ", A > 0 && fG.default.createElement(et, null)));
}