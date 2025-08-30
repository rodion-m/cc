({
  isDisabled: A = false,
  state: B
}) => {
  s0((Q, Z) => {
    if (Z.downArrow || Z.ctrl && Q === "n" || !Z.ctrl && !Z.shift && Q === "j") {
      B.focusNextOption();
    }
    if (Z.upArrow || Z.ctrl && Q === "p" || !Z.ctrl && !Z.shift && Q === "k") {
      B.focusPreviousOption();
    }
    if (Z.return && B.focusedValue) {
      B.selectFocusedOption?.();
      B.onChange?.(B.focusedValue);
    }
    if (/^[0-9]+$/.test(Q)) {
      let G = parseInt(Q) - 1;
      if (G >= 0 && G < B.options.length) {
        B.onChange?.(B.options[G].value);
        return;
      }
    }
    if (Z.escape) {
      B.onCancel?.();
    }
  }, {
    isActive: !A
  });
}