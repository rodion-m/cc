function SA({
  isDisabled: A = false,
  visibleOptionCount: B = 5,
  highlightText: Q,
  options: Z,
  defaultValue: G,
  onCancel: Y,
  onChange: I,
  onFocus: W,
  focusValue: J
}) {
  let X = ij2({
    visibleOptionCount: B,
    options: Z,
    defaultValue: G,
    onChange: I,
    onCancel: Y,
    onFocus: W,
    focusValue: J
  });
  nj2({
    isDisabled: A,
    state: X
  });
  let F = {
    container: () => ({
      flexDirection: "column"
    }),
    highlightedText: () => ({
      bold: true
    })
  };
  let V = X.options.length.toString().length;
  let K = Math.max(...X.options.map(H => {
    return `${(X.options.findIndex(C => C.value === H.value) + 1).toString()}.`.padEnd(V).length + H.label.length;
  }));
  return Mu.default.createElement(k, {
    ...F.container()
  }, X.visibleOptions.map((H, z) => {
    let D = H.label;
    let C = D;
    if (Q && D.includes(Q)) {
      let l = D.indexOf(Q);
      C = Mu.default.createElement(Mu.default.Fragment, null, D.slice(0, l), Mu.default.createElement(O, {
        ...F.highlightedText()
      }, Q), D.slice(l + Q.length));
    }
    let w = H.index === X.visibleFromIndex;
    let L = H.index === X.visibleToIndex - 1;
    let N = X.visibleToIndex < Z.length;
    let T = X.visibleFromIndex > 0;
    let P = `${X.visibleFromIndex + z + 1}.`.padEnd(V);
    let _ = P.length + D.length;
    let b = K + 2 - _;
    let j = Math.max(2, b);
    return Mu.default.createElement(lj2, {
      key: H.value,
      isFocused: !A && X.focusedValue === H.value,
      isSelected: X.value === H.value,
      shouldShowDownArrow: N && L,
      shouldShowUpArrow: T && w
    }, o1.dim(P), " ", C, H.description && Mu.default.createElement(O, {
      dimColor: H.dimDescription !== false
    }, "  ".padEnd(j), H.description));
  }));
}