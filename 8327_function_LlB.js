({
  visibleOptionCount: A,
  defaultValue: B,
  options: Q
}) => {
  let Z = typeof A === "number" ? Math.min(A, Q.length) : Q.length;
  let G = new UA1(Q);
  let Y = B ?? [];
  return {
    optionMap: G,
    visibleOptionCount: Z,
    focusedValue: G.first?.value,
    visibleFromIndex: 0,
    visibleToIndex: Z,
    previousValue: Y,
    value: Y
  };
}