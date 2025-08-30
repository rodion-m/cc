function xuB(A) {
  let {
    goNext: B,
    goBack: Q,
    updateWizardData: Z,
    wizardData: G
  } = i3();
  let [Y, I] = ME.useState(G.agentType || "");
  let [W, J] = ME.useState(null);
  let [X, F] = ME.useState(Y.length);
  s0((K, H) => {
    if (H.escape) {
      Q();
    }
  });
  return ME.default.createElement(hG, {
    subtitle: "Agent type (identifier)",
    footerText: "Type to enter text · Enter to continue · Esc to go back"
  }, ME.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, ME.default.createElement(O, null, "Enter a unique identifier for your agent:"), ME.default.createElement(k, {
    marginTop: 1
  }, ME.default.createElement(g6, {
    value: Y,
    onChange: I,
    onSubmit: K => {
      let H = K.trim();
      let z = VT0(H);
      if (z) {
        J(z);
        return;
      }
      J(null);
      Z({
        agentType: H
      });
      B();
    },
    placeholder: "e.g., code-reviewer, tech-lead, etc",
    columns: 60,
    cursorOffset: X,
    onChangeCursorOffset: F,
    focus: true,
    showCursor: true
  })), W && ME.default.createElement(k, {
    marginTop: 1
  }, ME.default.createElement(O, {
    color: "error"
  }, W))));
}