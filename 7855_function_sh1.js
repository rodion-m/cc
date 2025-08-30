function sh1({
  agentName: A,
  currentColor: B = "automatic",
  onConfirm: Q
}) {
  let [Z, G] = gV.useState(Math.max(0, JA1.findIndex(I => I === B)));
  s0((I, W) => {
    if (W.upArrow) {
      G(J => J > 0 ? J - 1 : JA1.length - 1);
    } else if (W.downArrow) {
      G(J => J < JA1.length - 1 ? J + 1 : 0);
    } else if (W.return) {
      let J = JA1[Z];
      Q(J === "automatic" ? undefined : J);
    }
  });
  let Y = JA1[Z];
  return gV.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, gV.default.createElement(k, {
    flexDirection: "column"
  }, JA1.map((I, W) => {
    let J = W === Z;
    return gV.default.createElement(k, {
      key: I,
      flexDirection: "row",
      gap: 1
    }, gV.default.createElement(O, {
      color: J ? "suggestion" : undefined
    }, J ? AA.pointer : " "), I === "automatic" ? gV.default.createElement(O, {
      bold: J
    }, "Automatic color") : gV.default.createElement(k, {
      gap: 1
    }, gV.default.createElement(O, {
      backgroundColor: RY1[I],
      color: "inverseText"
    }, " "), gV.default.createElement(O, {
      bold: J
    }, I.charAt(0).toUpperCase() + I.slice(1))));
  })), gV.default.createElement(k, {
    marginTop: 1
  }, gV.default.createElement(O, null, "Preview: "), Y === undefined || Y === "automatic" ? gV.default.createElement(O, {
    inverse: true,
    bold: true
  }, " ", A, " ") : gV.default.createElement(O, {
    backgroundColor: RY1[Y],
    color: "inverseText",
    bold: true
  }, " ", A, " ")));
}