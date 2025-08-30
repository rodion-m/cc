function hG({
  title: A,
  titleColor: B = "text",
  borderColor: Q = "suggestion",
  children: Z,
  subtitle: G,
  footerText: Y
}) {
  let {
    currentStepIndex: I,
    totalSteps: W,
    title: J,
    showStepCounter: X
  } = i3();
  return yS.default.createElement(yS.default.Fragment, null, yS.default.createElement(k, {
    borderStyle: "round",
    borderColor: Q,
    flexDirection: "column"
  }, yS.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1
  }, yS.default.createElement(O, {
    bold: true,
    color: B
  }, A || J || "Wizard", X !== false && ` (${I + 1}/${W})`), G && yS.default.createElement(O, {
    color: "secondaryText"
  }, G)), yS.default.createElement(k, {
    paddingX: 1,
    flexDirection: "column"
  }, Z)), yS.default.createElement(FT0, {
    instructions: Y
  }));
}