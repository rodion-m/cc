function cxB({
  existingApiKey: A,
  apiKeyOrOAuthToken: B,
  onApiKeyChange: Q,
  onSubmit: Z,
  onToggleUseExistingKey: G,
  onCreateOAuthToken: Y,
  selectedOption: I = A ? "existing" : Y ? "oauth" : "new",
  onSelectOption: W
}) {
  let [J, X] = ZJ.useState(0);
  let F = CQ();
  let [V] = pB();
  s0((K, H) => {
    if (H.upArrow) {
      if (I === "new" && Y) {
        W?.("oauth");
      } else if (I === "oauth" && A) {
        W?.("existing");
        G(true);
      }
    } else if (H.downArrow) {
      if (I === "existing") {
        W?.(Y ? "oauth" : "new");
        G(false);
      } else if (I === "oauth") {
        W?.("new");
      }
    }
    if (H.return) {
      if (I === "oauth" && Y) {
        Y();
      } else {
        Z();
      }
    }
  });
  return ZJ.default.createElement(ZJ.default.Fragment, null, ZJ.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, ZJ.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, ZJ.default.createElement(O, {
    bold: true
  }, "Install GitHub App"), ZJ.default.createElement(O, {
    dimColor: true
  }, "Choose API key")), A && ZJ.default.createElement(k, {
    marginBottom: 1
  }, ZJ.default.createElement(O, null, I === "existing" ? eB("success", V)("> ") : "  ", "Use your existing Claude Code API key")), Y && ZJ.default.createElement(k, {
    marginBottom: 1
  }, ZJ.default.createElement(O, null, I === "oauth" ? eB("success", V)("> ") : "  ", "Create a long-lived token with your Claude subscription")), ZJ.default.createElement(k, {
    marginBottom: 1
  }, ZJ.default.createElement(O, null, I === "new" ? eB("success", V)("> ") : "  ", "Enter a new API key")), I === "new" && ZJ.default.createElement(g6, {
    value: B,
    onChange: Q,
    onSubmit: Z,
    onPaste: Q,
    focus: true,
    placeholder: "sk-ant… (Create a new key at https://console.anthropic.com/settings/keys)",
    mask: "*",
    columns: F.columns,
    cursorOffset: J,
    onChangeCursorOffset: X,
    showCursor: true
  })), ZJ.default.createElement(k, {
    marginLeft: 3
  }, ZJ.default.createElement(O, {
    dimColor: true
  }, "↑/↓ to select · Enter to continue")));
}