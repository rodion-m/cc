function _R1(A) {
  let {
    items: B,
    children: Q,
    style: Z
  } = A;
  let [G, Y] = mL.useState(0);
  let I = mL.useMemo(() => {
    return B.slice(G);
  }, [B, G]);
  mL.useLayoutEffect(() => {
    Y(B.length);
  }, [B.length]);
  let W = I.map((X, F) => {
    return Q(X, G + F);
  });
  let J = mL.useMemo(() => ({
    position: "absolute",
    flexDirection: "column",
    ...Z
  }), [Z]);
  return mL.default.createElement(LP2, null, mL.default.createElement("ink-box", {
    internal_static: true,
    style: J
  }, W));
}