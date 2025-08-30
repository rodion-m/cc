function YH({
  patch: A,
  dim: B,
  skipUnchanged: Q,
  hideLineNumbers: Z,
  width: G
}) {
  let Y = yx.useRef(null);
  let [I, W] = yx.useState(G || Mj6);
  yx.useEffect(() => {
    if (!G && Y.current) {
      let {
        width: F
      } = FW0(Y.current);
      if (F > 0) {
        W(F - 2);
      }
    }
  }, [G]);
  let [J] = pB();
  let X = yx.useMemo(() => Sj6(A.lines, A.oldStart, I, B, Q, Z, J), [A.lines, A.oldStart, I, B, Q, Z, J]);
  return c4.createElement(k, {
    flexDirection: "column",
    flexGrow: 1,
    ref: Y
  }, X.map((F, V) => c4.createElement(k, {
    key: V
  }, F)));
}