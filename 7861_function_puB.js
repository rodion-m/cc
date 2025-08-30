function puB({
  agent: A,
  tools: B,
  onBack: Q
}) {
  let [Z] = pB();
  let G = o01(A.tools, B, A.source);
  let Y = MuB(A);
  let I = m11(A.agentType);
  s0((J, X) => {
    if (X.escape || X.return) {
      Q();
    }
  });
  function W() {
    if (G.hasWildcard) {
      return TQ.createElement(O, null, "All tools");
    }
    if (A.tools.length === 0) {
      return TQ.createElement(O, null, "None");
    }
    return TQ.createElement(TQ.Fragment, null, G.validTools.length > 0 && TQ.createElement(O, null, G.validTools.join(", ")), G.invalidTools.length > 0 && TQ.createElement(O, {
      color: "warning"
    }, AA.warning, " Unrecognized:", " ", G.invalidTools.join(", ")));
  }
  return TQ.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, TQ.createElement(O, {
    color: "secondaryText"
  }, Y), TQ.createElement(k, {
    flexDirection: "column"
  }, TQ.createElement(O, null, TQ.createElement(O, {
    bold: true
  }, "Description"), " (tells Claude when to use this agent):"), TQ.createElement(k, {
    marginLeft: 2
  }, TQ.createElement(O, null, A.whenToUse))), TQ.createElement(k, null, TQ.createElement(O, null, TQ.createElement(O, {
    bold: true
  }, "Tools"), ":", " "), W()), TQ.createElement(O, null, TQ.createElement(O, {
    bold: true
  }, "Model"), ": ", wq1(A.model)), I && TQ.createElement(k, null, TQ.createElement(O, null, TQ.createElement(O, {
    bold: true
  }, "Color"), ":", " ", TQ.createElement(O, {
    backgroundColor: I,
    color: "inverseText"
  }, " ", A.agentType, " "))), TQ.createElement(k, null, TQ.createElement(O, null, TQ.createElement(O, {
    bold: true
  }, "System prompt"), ":")), TQ.createElement(k, {
    marginLeft: 2,
    marginRight: 2
  }, TQ.createElement(O, null, YX(A.systemPrompt, Z))));
}