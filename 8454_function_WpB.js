({
  visibleOptionCount: A,
  defaultValue: B,
  options: Q
}) => {
  let Z = typeof A === "number" ? Math.min(A, Q.length) : Q.length;
  let G = new UA1(Q);
  return {
    optionMap: G,
    visibleOptionCount: Z,
    focusedValue: G.first?.value,
    visibleFromIndex: 0,
    visibleToIndex: Z,
    previousValue: B,
    value: B
  };
}