function pT0(A) {
  let [B] = pB();
  let Q = AcB({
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
    invert: o1.inverse,
    themeText: eB("text", B),
    columns: A.columns,
    onImagePaste: A.onImagePaste,
    disableCursorMovementForUpDownKeys: A.disableCursorMovementForUpDownKeys,
    externalOffset: A.cursorOffset,
    onOffsetChange: A.onChangeCursorOffset,
    onModeChange: A.onModeChange,
    isMessageLoading: A.isLoading,
    onUndo: A.onUndo
  });
  let {
    mode: Z,
    setMode: G
  } = Q;
  Lg1.default.useEffect(() => {
    if (A.initialMode && A.initialMode !== Z) {
      G(A.initialMode);
    }
  }, [A.initialMode, Z, G]);
  return Lg1.default.createElement(k, {
    flexDirection: "column"
  }, Lg1.default.createElement(JT1, {
    inputState: Q,
    terminalFocus: true,
    ...A
  }));
}