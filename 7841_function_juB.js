function juB() {
  let {
    goNext: A,
    goBack: B,
    updateWizardData: Q,
    goToStep: Z
  } = i3();
  return ih1.default.createElement(hG, {
    subtitle: "Creation method",
    footerText: "Press ↑↓ to navigate · Enter to select · Esc to go back"
  }, ih1.default.createElement(k, {
    marginTop: 1
  }, ih1.default.createElement(SA, {
    key: "method-select",
    options: [{
      label: "Generate with Claude (recommended)",
      value: "generate"
    }, {
      label: "Manual configuration",
      value: "manual"
    }],
    onChange: Y => {
      let I = Y;
      Q({
        method: I,
        wasGenerated: I === "generate"
      });
      if (I === "generate") {
        A();
      } else {
        Z(3);
      }
    },
    onCancel: () => B()
  })));
}