function uuB() {
  let {
    goNext: A,
    goBack: B,
    updateWizardData: Q,
    wizardData: Z
  } = i3();
  s0((Y, I) => {
    if (I.escape) {
      B();
    }
  });
  let G = Y => {
    Q({
      selectedColor: Y,
      finalAgent: {
        agentType: Z.agentType,
        whenToUse: Z.whenToUse,
        systemPrompt: Z.systemPrompt,
        tools: Z.selectedTools || [],
        ...(Z.selectedModel ? {
          model: Z.selectedModel
        } : {}),
        ...(Y ? {
          color: Y
        } : {}),
        source: Z.location
      }
    });
    A();
  };
  return rh1.default.createElement(hG, {
    subtitle: "Choose background color",
    footerText: "Press ↑↓ to navigate · Enter to select · Esc to go back"
  }, rh1.default.createElement(k, {
    marginTop: 1
  }, rh1.default.createElement(sh1, {
    agentName: Z.agentType || "agent",
    currentColor: "automatic",
    onConfirm: G
  })));
}