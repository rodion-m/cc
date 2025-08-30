function _cB() {
  let [A, B] = DW1.useState(() => {
    let Y = vI(false);
    if (!EU() || o2()) {
      return "valid";
    }
    if (Y) {
      return "loading";
    }
    return "missing";
  });
  let [Q, Z] = DW1.useState(null);
  let G = DW1.useCallback(async () => {
    if (!EU() || o2()) {
      return;
    }
    let Y = vI(false);
    if (!Y) {
      B("missing");
      return;
    }
    try {
      let W = (await cQB(Y, false)) ? "valid" : "invalid";
      B(W);
      return;
    } catch (I) {
      Z(I);
      B("error");
      return;
    }
  }, []);
  return {
    status: A,
    reverify: G,
    error: Q
  };
}