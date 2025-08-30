({
  isDisabled: A = false,
  state: B
}) => {
  s0((Q, Z) => {
    if (Z.downArrow) {
      B.focusNextOption();
    }
    if (Z.upArrow) {
      B.focusPreviousOption();
    }
    if (Q === " ") {
      B.toggleFocusedOption();
    }
    if (Z.return) {
      B.submit();
    }
  }, {
    isActive: !A
  });
}