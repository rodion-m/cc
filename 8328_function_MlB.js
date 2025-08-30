({
  visibleOptionCount: A = 5,
  options: B,
  defaultValue: Q,
  onChange: Z,
  onSubmit: G
}) => {
  let [Y, I] = wD.useReducer(zP5, {
    visibleOptionCount: A,
    defaultValue: Q,
    options: B
  }, LlB);
  let [W, J] = wD.useState(B);
  if (B !== W && !NlB(B, W)) {
    I({
      type: "reset",
      state: LlB({
        visibleOptionCount: A,
        defaultValue: Q,
        options: B
      })
    });
    J(B);
  }
  let X = wD.useCallback(() => {
    I({
      type: "focus-next-option"
    });
  }, []);
  let F = wD.useCallback(() => {
    I({
      type: "focus-previous-option"
    });
  }, []);
  let V = wD.useCallback(() => {
    I({
      type: "toggle-focused-option"
    });
  }, []);
  let K = wD.useCallback(() => {
    G?.(Y.value);
  }, [Y.value, G]);
  let H = wD.useMemo(() => {
    return B.map((z, D) => ({
      ...z,
      index: D
    })).slice(Y.visibleFromIndex, Y.visibleToIndex);
  }, [B, Y.visibleFromIndex, Y.visibleToIndex]);
  wD.useEffect(() => {
    if (!NlB(Y.previousValue, Y.value)) {
      Z?.(Y.value);
    }
  }, [Y.previousValue, Y.value, B, Z]);
  return {
    focusedValue: Y.focusedValue,
    visibleFromIndex: Y.visibleFromIndex,
    visibleToIndex: Y.visibleToIndex,
    value: Y.value,
    visibleOptions: H,
    focusNextOption: X,
    focusPreviousOption: F,
    toggleFocusedOption: V,
    submit: K
  };
}