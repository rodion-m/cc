function ah1({
  initialModel: A,
  onComplete: B,
  onCancel: Q
}) {
  let Z = RE.useMemo(() => LA2(), []);
  let G = RE.useMemo(() => {
    if (A && Z.some(Y => Y.value === A)) {
      return A;
    }
    return "sonnet";
  }, [A, Z]);
  return RE.createElement(k, {
    flexDirection: "column"
  }, RE.createElement(k, {
    marginBottom: 1
  }, RE.createElement(O, {
    dimColor: true
  }, "Model determines the agent's reasoning capabilities and speed.")), RE.createElement(SA, {
    options: Z,
    defaultValue: G,
    onChange: Y => {
      B(Y);
    },
    onCancel: () => Q ? Q() : B(A)
  }));
}