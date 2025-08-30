function cuB({
  tools: A,
  existingAgents: B,
  onComplete: Q,
  onCancel: Z
}) {
  return eI1.default.createElement(JT0, {
    steps: [SuB, juB, kuB, () => eI1.default.createElement(xuB, {
      existingAgents: B
    }), vuB, buB, () => eI1.default.createElement(huB, {
      tools: A
    }), guB, uuB, () => eI1.default.createElement(duB, {
      tools: A,
      existingAgents: B,
      onComplete: Q
    })],
    initialData: {},
    onComplete: () => {},
    onCancel: Z,
    title: "Create new agent",
    showStepCounter: false
  });
}