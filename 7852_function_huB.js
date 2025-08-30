function huB({
  tools: A
}) {
  let {
    goNext: B,
    goBack: Q,
    updateWizardData: Z,
    wizardData: G
  } = i3();
  let Y = W => {
    Z({
      selectedTools: W
    });
    B();
  };
  let I = G.selectedTools || A.map(W => W.name);
  return KT0.default.createElement(hG, {
    subtitle: "Select tools",
    footerText: "Press Enter to toggle selection · ↑↓ to navigate · Esc to go back"
  }, KT0.default.createElement(nh1, {
    tools: A,
    initialTools: I,
    onComplete: Y,
    onCancel: Q
  }));
}