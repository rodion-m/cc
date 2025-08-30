function guB() {
  let {
    goNext: A,
    goBack: B,
    updateWizardData: Q,
    wizardData: Z
  } = i3();
  let G = Y => {
    Q({
      selectedModel: Y
    });
    A();
  };
  return HT0.default.createElement(hG, {
    subtitle: "Select model",
    footerText: "Press ↑↓ to navigate · Enter to select · Esc to go back"
  }, HT0.default.createElement(ah1, {
    initialModel: Z.selectedModel,
    onComplete: G,
    onCancel: B
  }));
}