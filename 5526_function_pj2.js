({
  visibleOptionCount: A,
  defaultValue: B,
  options: Q,
  initialFocusValue: Z
}) => {
  let G = typeof A === "number" ? Math.min(A, Q.length) : Q.length;
  let Y = new XT1(Q);
  return {
    optionMap: Y,
    visibleOptionCount: G,
    focusedValue: Z || Y.first?.value,
    visibleFromIndex: 0,
    visibleToIndex: G,
    value: B
  };
}