({
  visibleOptionCount: A = 5,
  options: B,
  defaultValue: Q,
  onChange: Z,
  onCancel: G,
  onFocus: Y,
  focusValue: I
}) => {
  let [W, J] = pz.useReducer(CQ6, {
    visibleOptionCount: A,
    defaultValue: Q,
    options: B,
    initialFocusValue: I
  }, pj2);
  let [X, F] = pz.useState(B);
  if (B !== X && !DQ6(B, X)) {
    J({
      type: "reset",
      state: pj2({
        visibleOptionCount: A,
        defaultValue: W.value || Q,
        options: B,
        initialFocusValue: W.focusedValue || I
      })
    });
    F(B);
  }
  let V = pz.useCallback(() => {
    J({
      type: "focus-next-option"
    });
  }, []);
  let K = pz.useCallback(() => {
    J({
      type: "focus-previous-option"
    });
  }, []);
  let H = pz.useCallback(() => {
    J({
      type: "select-focused-option"
    });
  }, []);
  let z = pz.useMemo(() => {
    return B.map((D, C) => ({
      ...D,
      index: C
    })).slice(W.visibleFromIndex, W.visibleToIndex);
  }, [B, W.visibleFromIndex, W.visibleToIndex]);
  pz.useEffect(() => {
    if (W.focusedValue) {
      Y?.(W.focusedValue);
    }
  }, [W.focusedValue, Y]);
  pz.useEffect(() => {
    if (I) {
      J({
        type: "set-focus",
        value: I
      });
    }
  }, [I]);
  return {
    focusedValue: W.focusedValue,
    visibleFromIndex: W.visibleFromIndex,
    visibleToIndex: W.visibleToIndex,
    value: W.value,
    visibleOptions: z,
    focusNextOption: V,
    focusPreviousOption: K,
    selectFocusedOption: H,
    onChange: Z,
    onCancel: G,
    options: B
  };
}