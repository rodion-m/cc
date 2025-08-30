function FpB({
  isDisabled: A = false,
  visibleOptionCount: B = 5,
  highlightText: Q,
  options: Z,
  defaultValue: G,
  onChange: Y
}) {
  let I = JpB({
    visibleOptionCount: B,
    options: Z,
    defaultValue: G,
    onChange: Y
  });
  XpB({
    isDisabled: A,
    state: I
  });
  return qA1.default.createElement(k, {
    flexDirection: "column"
  }, I.visibleOptions.map(W => {
    let J = W.label;
    if (Q && W.label.includes(Q)) {
      let X = W.label.indexOf(Q);
      J = qA1.default.createElement(qA1.default.Fragment, null, W.label.slice(0, X), qA1.default.createElement(O, {
        bold: true
      }, Q), W.label.slice(X + Q.length));
    }
    return qA1.default.createElement(IpB, {
      key: W.value,
      isFocused: !A && I.focusedValue === W.value,
      isSelected: I.value === W.value
    }, J);
  }));
}