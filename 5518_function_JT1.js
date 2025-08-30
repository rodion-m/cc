function JT1({
  inputState: A,
  children: B,
  terminalFocus: Q,
  ...Z
}) {
  let {
    onInput: G,
    renderedValue: Y
  } = A;
  let {
    wrappedOnInput: I,
    isPasting: W
  } = gj2({
    onPaste: Z.onPaste,
    onInput: (H, z) => {
      if (W && z.return) {
        return;
      }
      G(H, z);
    },
    onImagePaste: Z.onImagePaste
  });
  let {
    onIsPastingChange: J
  } = Z;
  C71.default.useEffect(() => {
    if (J) {
      J(W);
    }
  }, [W, J]);
  let {
    showPlaceholder: X,
    renderedPlaceholder: F
  } = uj2({
    placeholder: Z.placeholder,
    value: Z.value,
    showCursor: Z.showCursor,
    focus: Z.focus,
    terminalFocus: Q
  });
  s0(I, {
    isActive: Z.focus
  });
  let V = Z.value && Z.value.trim().indexOf(" ") === -1 || Z.value && Z.value.endsWith(" ");
  let K = Boolean(Z.argumentHint && Z.value && V && Z.value.startsWith("/"));
  return C71.default.createElement(k, null, C71.default.createElement(O, {
    wrap: "truncate-end"
  }, X ? F : Y, K && C71.default.createElement(O, {
    color: "secondaryText"
  }, Z.value?.endsWith(" ") ? "" : " ", Z.argumentHint), B));
}