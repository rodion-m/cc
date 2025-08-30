function vuB() {
  let {
    goNext: A,
    goBack: B,
    updateWizardData: Q,
    wizardData: Z
  } = i3();
  let [G, Y] = HD.useState(Z.systemPrompt || "");
  let [I, W] = HD.useState(G.length);
  let [J, X] = HD.useState(null);
  s0((V, K) => {
    if (K.escape) {
      B();
    }
  });
  return HD.default.createElement(hG, {
    subtitle: "System prompt",
    footerText: "Type to enter text · Enter to continue · Esc to go back"
  }, HD.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, HD.default.createElement(O, null, "Enter the system prompt for your agent:"), HD.default.createElement(O, {
    color: "secondaryText"
  }, "Be comprehensive for best results"), HD.default.createElement(k, {
    marginTop: 1
  }, HD.default.createElement(g6, {
    value: G,
    onChange: Y,
    onSubmit: () => {
      let V = G.trim();
      if (!V) {
        X("System prompt is required");
        return;
      }
      X(null);
      Q({
        systemPrompt: V
      });
      A();
    },
    placeholder: "You are a helpful code reviewer who...",
    columns: 80,
    cursorOffset: I,
    onChangeCursorOffset: W,
    focus: true,
    showCursor: true
  })), J && HD.default.createElement(k, {
    marginTop: 1
  }, HD.default.createElement(O, {
    color: "error"
  }, J))));
}