function buB() {
  let {
    goNext: A,
    goBack: B,
    updateWizardData: Q,
    wizardData: Z
  } = i3();
  let [G, Y] = OE.useState(Z.whenToUse || "");
  let [I, W] = OE.useState(G.length);
  let [J, X] = OE.useState(null);
  s0((V, K) => {
    if (K.escape) {
      B();
    }
  });
  return OE.default.createElement(hG, {
    subtitle: "Description (tell Claude when to use this agent)",
    footerText: "Type to enter text · Enter to continue · Esc to go back"
  }, OE.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, OE.default.createElement(O, null, "When should Claude use this agent?"), OE.default.createElement(k, {
    marginTop: 1
  }, OE.default.createElement(g6, {
    value: G,
    onChange: Y,
    onSubmit: V => {
      let K = V.trim();
      if (!K) {
        X("Description is required");
        return;
      }
      X(null);
      Q({
        whenToUse: K
      });
      A();
    },
    placeholder: "e.g., use this agent after you're done writing code...",
    columns: 80,
    cursorOffset: I,
    onChangeCursorOffset: W,
    focus: true,
    showCursor: true
  })), J && OE.default.createElement(k, {
    marginTop: 1
  }, OE.default.createElement(O, {
    color: "error"
  }, J))));
}