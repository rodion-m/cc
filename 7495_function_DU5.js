function DU5({
  onDone: A,
  onResume: B
}) {
  let [Q, Z] = YO.useState([]);
  let [G, Y] = YO.useState(true);
  let {
    rows: I
  } = CQ();
  YO.useEffect(() => {
    async function F() {
      try {
        let V = await zo();
        if (V.length === 0) {
          A("No conversations found to resume");
        } else {
          Z(V);
        }
      } catch (V) {
        A("Failed to load conversations");
      } finally {
        Y(false);
      }
    }
    F();
  }, [A]);
  async function W(F) {
    let V = Q[F];
    if (!V) {
      A("Failed to load selected conversation");
      return;
    }
    let K = pF(V.messages.find(H => H.sessionId)?.sessionId);
    if (!K) {
      A("Failed to resume conversation");
      return;
    }
    B(K, V);
  }
  function J() {
    A();
  }
  if (G) {
    return null;
  }
  let X = Q.filter(F => !F.isSidechain);
  return YO.createElement(CI1, {
    logs: X,
    maxHeight: I - 2,
    onCancel: J,
    onSelect: W
  });
}