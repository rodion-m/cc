function muB({
  tools: A,
  existingAgents: B,
  onSave: Q,
  onSaveAndEdit: Z,
  error: G
}) {
  let {
    goBack: Y,
    wizardData: I
  } = i3();
  s0((F, V) => {
    if (V.escape) {
      Y();
    } else if (F === "s" || V.return) {
      Q();
    } else if (F === "e") {
      Z();
    }
  });
  let W = I.finalAgent;
  let J = _uB(W, A, B);
  let X = F => {
    if (!F || F.length === 0) {
      return "None";
    }
    if (F.length === 1) {
      return F[0] || "None";
    }
    if (F.length === 2) {
      return F.join(" and ");
    }
    return `${F.slice(0, -1).join(", ")}, and ${F[F.length - 1]}`;
  };
  return N5.default.createElement(hG, {
    subtitle: "Confirm and save",
    footerText: "Press s/Enter to save · e to edit in your editor · Esc to cancel"
  }, N5.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, N5.default.createElement(O, null, N5.default.createElement(O, {
    bold: true
  }, "Name"), ": ", W.agentType), N5.default.createElement(O, null, N5.default.createElement(O, {
    bold: true
  }, "Location"), ":", " ", LuB({
    source: I.location,
    agentType: W.agentType
  })), N5.default.createElement(O, null, N5.default.createElement(O, {
    bold: true
  }, "Tools"), ": ", X(W.tools)), N5.default.createElement(O, null, N5.default.createElement(O, {
    bold: true
  }, "Model"), ": ", wq1(W.model)), N5.default.createElement(k, {
    marginTop: 1
  }, N5.default.createElement(O, null, N5.default.createElement(O, {
    bold: true
  }, "Description"), " (tells Claude when to use this agent):")), N5.default.createElement(k, {
    marginLeft: 2,
    marginTop: 1
  }, N5.default.createElement(O, null, W.whenToUse.length > 240 ? W.whenToUse.slice(0, 240) + "…" : W.whenToUse)), N5.default.createElement(k, {
    marginTop: 1
  }, N5.default.createElement(O, null, N5.default.createElement(O, {
    bold: true
  }, "System prompt"), ":")), N5.default.createElement(k, {
    marginLeft: 2,
    marginTop: 1
  }, N5.default.createElement(O, null, W.systemPrompt.length > 240 ? W.systemPrompt.slice(0, 240) + "…" : W.systemPrompt)), J.warnings.length > 0 && N5.default.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, N5.default.createElement(O, {
    color: "warning"
  }, "Warnings:"), J.warnings.map((F, V) => N5.default.createElement(O, {
    key: V,
    dimColor: true
  }, " ", "• ", F))), J.errors.length > 0 && N5.default.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, N5.default.createElement(O, {
    color: "error"
  }, "Errors:"), J.errors.map((F, V) => N5.default.createElement(O, {
    key: V,
    color: "error"
  }, " ", "• ", F))), G && N5.default.createElement(k, {
    marginTop: 1
  }, N5.default.createElement(O, {
    color: "error"
  }, G)), N5.default.createElement(k, {
    marginTop: 2
  }, N5.default.createElement(O, {
    color: "success"
  }, "Press ", N5.default.createElement(O, {
    bold: true
  }, "s"), " or ", N5.default.createElement(O, {
    bold: true
  }, "Enter"), " to save,", " ", N5.default.createElement(O, {
    bold: true
  }, "e"), " to save and edit"))));
}