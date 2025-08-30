function qO5({
  title: A,
  decisionReason: B
}) {
  let [Q] = pB();
  function Z() {
    switch (B.type) {
      case "subcommandResults":
        return B9.default.createElement(k, {
          flexDirection: "column"
        }, Array.from(B.reasons.entries()).map(([G, Y]) => {
          let I = Y.behavior === "allow" ? eB("success", Q)(AA.tick) : eB("error", Q)(AA.cross);
          return B9.default.createElement(k, {
            flexDirection: "column",
            key: G
          }, B9.default.createElement(O, null, I, " ", G), Y.decisionReason !== undefined && Y.decisionReason.type !== "subcommandResults" && B9.default.createElement(O, null, "  ", "⎿", "  ", QdB(Y.decisionReason)), Y.behavior === "ask" && (() => {
            let W = hi(Y.suggestions);
            if (W.length > 0) {
              return B9.default.createElement(O, null, "  ", "⎿", "  ", "Suggested rules:", " ", W.map(J => o1.bold(r6(J))).join(", "));
            } else {
              return null;
            }
          })());
        }));
      default:
        return B9.default.createElement(O, null, QdB(B));
    }
  }
  return B9.default.createElement(k, {
    flexDirection: "column"
  }, A && B9.default.createElement(O, null, A), Z());
}