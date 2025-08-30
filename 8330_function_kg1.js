function kg1({
  isDisabled: A = false,
  visibleOptionCount: B = 5,
  highlightText: Q,
  options: Z,
  defaultValue: G,
  onChange: Y,
  onSubmit: I
}) {
  let W = MlB({
    visibleOptionCount: B,
    options: Z,
    defaultValue: G,
    onChange: Y,
    onSubmit: I
  });
  OlB({
    isDisabled: A,
    state: W
  });
  return EA1.default.createElement(k, {
    flexDirection: "column"
  }, W.visibleOptions.map(J => {
    let X = J.label;
    if (Q && J.label.includes(Q)) {
      let F = J.label.indexOf(Q);
      X = EA1.default.createElement(EA1.default.Fragment, null, J.label.slice(0, F), EA1.default.createElement(O, {
        bold: true
      }, Q), J.label.slice(F + Q.length));
    }
    return EA1.default.createElement(qlB, {
      key: J.value,
      isFocused: !A && W.focusedValue === J.value,
      isSelected: W.value.includes(J.value)
    }, X);
  }));
}