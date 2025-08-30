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
    if (Z.return) {
      B.selectFocusedOption();
    }
  }, {
    isActive: !A
  });
}