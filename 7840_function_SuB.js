function SuB() {
  let {
    goNext: A,
    updateWizardData: B,
    cancel: Q
  } = i3();
  return ph1.default.createElement(hG, {
    subtitle: "Choose location",
    footerText: "Press ↑↓ to navigate · Enter to select · Esc to cancel"
  }, ph1.default.createElement(k, {
    marginTop: 1
  }, ph1.default.createElement(SA, {
    key: "location-select",
    options: [{
      label: "Project (.claude/agents/)",
      value: "projectSettings"
    }, {
      label: "Personal (~/.claude/agents/)",
      value: "userSettings"
    }],
    onChange: G => {
      B({
        location: G
      });
      A();
    },
    onCancel: () => Q()
  })));
}