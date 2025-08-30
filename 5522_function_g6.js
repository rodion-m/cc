function g6(A) {
  let [B] = pB();
  let {
    isFocused: Q,
    filterFocusSequences: Z
  } = dj2();
  let G = WT1({
    value: A.value,
    onChange: A.onChange,
    onSubmit: A.onSubmit,
    onExit: A.onExit,
    onExitMessage: A.onExitMessage,
    onMessage: A.onMessage,
    onHistoryReset: A.onHistoryReset,
    onHistoryUp: A.onHistoryUp,
    onHistoryDown: A.onHistoryDown,
    focus: A.focus,
    mask: A.mask,
    multiline: A.multiline,
    cursorChar: A.showCursor ? " " : "",
    highlightPastedText: A.highlightPastedText,
    invert: Q ? o1.inverse : Y => Y,
    themeText: eB("text", B),
    columns: A.columns,
    onImagePaste: A.onImagePaste,
    disableCursorMovementForUpDownKeys: A.disableCursorMovementForUpDownKeys,
    externalOffset: A.cursorOffset,
    onOffsetChange: A.onChangeCursorOffset,
    inputFilter: Z
  });
  return cj2.default.createElement(JT1, {
    inputState: G,
    terminalFocus: Q,
    ...A
  });
}