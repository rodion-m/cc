({
  visibleOptionCount: A = 5,
  options: B,
  defaultValue: Q,
  onChange: Z
}) => {
  let [G, Y] = _E.useReducer(cP5, {
    visibleOptionCount: A,
    defaultValue: Q,
    options: B
  }, WpB);
  let [I, W] = _E.useState(B);
  if (B !== I && !dP5(B, I)) {
    Y({
      type: "reset",
      state: WpB({
        visibleOptionCount: A,
        defaultValue: Q,
        options: B
      })
    });
    W(B);
  }
  let J = _E.useCallback(() => {
    Y({
      type: "focus-next-option"
    });
  }, []);
  let X = _E.useCallback(() => {
    Y({
      type: "focus-previous-option"
    });
  }, []);
  let F = _E.useCallback(() => {
    Y({
      type: "select-focused-option"
    });
  }, []);
  let V = _E.useMemo(() => {
    return B.map((K, H) => ({
      ...K,
      index: H
    })).slice(G.visibleFromIndex, G.visibleToIndex);
  }, [B, G.visibleFromIndex, G.visibleToIndex]);
  _E.useEffect(() => {
    if (G.value && G.previousValue !== G.value) {
      Z?.(G.value);
    }
  }, [G.previousValue, G.value, B, Z]);
  return {
    focusedValue: G.focusedValue,
    visibleFromIndex: G.visibleFromIndex,
    visibleToIndex: G.visibleToIndex,
    value: G.value,
    visibleOptions: V,
    focusNextOption: J,
    focusPreviousOption: X,
    selectFocusedOption: F
  };
}