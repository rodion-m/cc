function xxB({
  currentRepo: A,
  useCurrentRepo: B,
  repoUrl: Q,
  onRepoUrlChange: Z,
  onSubmit: G,
  onToggleUseCurrentRepo: Y
}) {
  let [I, W] = VX.useState(0);
  let X = CQ().columns;
  s0((F, V) => {
    if (V.upArrow) {
      Y(true);
    } else if (V.downArrow) {
      Y(false);
    } else if (V.return) {
      G();
    }
  });
  return VX.default.createElement(VX.default.Fragment, null, VX.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, VX.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, VX.default.createElement(O, {
    bold: true
  }, "Install GitHub App"), VX.default.createElement(O, {
    dimColor: true
  }, "Select GitHub repository")), A && VX.default.createElement(k, {
    marginBottom: 1
  }, VX.default.createElement(O, {
    bold: B,
    color: B ? "permission" : undefined
  }, B ? "> " : "  ", "Use current repository: ", A)), VX.default.createElement(k, {
    marginBottom: 1
  }, VX.default.createElement(O, {
    bold: !B || !A,
    color: !B || !A ? "permission" : undefined
  }, !B || !A ? "> " : "  ", "Enter a different repository")), (!B || !A) && VX.default.createElement(k, {
    marginBottom: 1
  }, VX.default.createElement(g6, {
    value: Q,
    onChange: Z,
    onSubmit: G,
    focus: true,
    placeholder: "owner/repo or https://github.com/owner/repo",
    columns: X,
    cursorOffset: I,
    onChangeCursorOffset: W,
    showCursor: true
  }))), VX.default.createElement(k, {
    marginLeft: 3
  }, VX.default.createElement(O, {
    dimColor: true
  }, A ? "↑/↓ to select · " : "", "Enter to continue")));
}