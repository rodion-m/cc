function NQ6({
  message: A,
  args: B,
  onDone: Q
}) {
  FP.useEffect(() => {
    let Z = setTimeout(Q, 0);
    return () => clearTimeout(Z);
  }, [Q]);
  return FP.default.createElement(k, {
    flexDirection: "column"
  }, FP.default.createElement(O, {
    color: "secondaryText"
  }, "> /add-dir ", B), FP.default.createElement(jA, null, FP.default.createElement(O, null, A)));
}