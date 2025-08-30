function Uj2() {
  let A = M1().existsSync(RB6(BA(), "CLAUDE.md"));
  let B = fVA(BA());
  return [{
    key: "workspace",
    text: _7.createElement(O, {
      color: "secondaryText"
    }, "Ask Claude to create a new app or clone a repository"),
    isComplete: false,
    isCompletable: true,
    isEnabled: B
  }, {
    key: "claudemd",
    text: _7.createElement(O, {
      color: "secondaryText"
    }, "Run /init to create a CLAUDE.md file with instructions for Claude"),
    isComplete: A,
    isCompletable: true,
    isEnabled: !B
  }, {
    key: "terminal",
    text: _7.createElement(O, {
      color: "secondaryText"
    }, "Run /terminal-setup to set up terminal integration"),
    isComplete: Boolean(V0().shiftEnterKeyBindingInstalled || V0().optionAsMetaKeyInstalled),
    isCompletable: true,
    isEnabled: iL.isEnabled()
  }, {
    key: "questions",
    text: _7.createElement(O, {
      color: "secondaryText"
    }, "Use Claude to help with file analysis, editing, bash commands and git"),
    isComplete: false,
    isCompletable: false,
    isEnabled: true
  }, {
    key: "changes",
    text: _7.createElement(O, {
      color: "secondaryText"
    }, "Be as specific as you would with another engineer for the best results"),
    isComplete: false,
    isCompletable: false,
    isEnabled: true
  }];
}