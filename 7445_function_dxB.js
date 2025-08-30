function dxB({
  useExistingSecret: A,
  secretName: B,
  onToggleUseExistingSecret: Q,
  onSecretNameChange: Z,
  onSubmit: G
}) {
  let [Y, I] = OZ.useState(0);
  let W = CQ();
  let [J] = pB();
  s0((X, F) => {
    if (F.upArrow) {
      Q(true);
    } else if (F.downArrow) {
      Q(false);
    } else if (F.return) {
      G();
    }
  });
  return OZ.default.createElement(OZ.default.Fragment, null, OZ.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, OZ.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, OZ.default.createElement(O, {
    bold: true
  }, "Install GitHub App"), OZ.default.createElement(O, {
    dimColor: true
  }, "Setup API key secret")), OZ.default.createElement(k, {
    marginBottom: 1
  }, OZ.default.createElement(O, {
    color: "warning"
  }, "ANTHROPIC_API_KEY already exists in repository secrets!")), OZ.default.createElement(k, {
    marginBottom: 1
  }, OZ.default.createElement(O, null, "Would you like to:")), OZ.default.createElement(k, {
    marginBottom: 1
  }, OZ.default.createElement(O, null, A ? eB("success", J)("> ") : "  ", "Use the existing API key")), OZ.default.createElement(k, {
    marginBottom: 1
  }, OZ.default.createElement(O, null, !A ? eB("success", J)("> ") : "  ", "Create a new secret with a different name")), !A && OZ.default.createElement(OZ.default.Fragment, null, OZ.default.createElement(k, {
    marginBottom: 1
  }, OZ.default.createElement(O, null, "Enter new secret name (alphanumeric with underscores):")), OZ.default.createElement(g6, {
    value: B,
    onChange: Z,
    onSubmit: G,
    focus: true,
    placeholder: "e.g., CLAUDE_API_KEY",
    columns: W.columns,
    cursorOffset: Y,
    onChangeCursorOffset: I,
    showCursor: true
  }))), OZ.default.createElement(k, {
    marginLeft: 3
  }, OZ.default.createElement(O, {
    dimColor: true
  }, "↑/↓ to select · Enter to continue")));
}