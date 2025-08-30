function nxB({
  repoName: A,
  onSelectAction: B
}) {
  return LH.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, LH.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, LH.default.createElement(O, {
    bold: true
  }, "Existing Workflow Found"), LH.default.createElement(O, {
    dimColor: true
  }, "Repository: ", A)), LH.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, LH.default.createElement(O, null, "A Claude workflow file already exists at", " ", LH.default.createElement(O, {
    color: "claude"
  }, ".github/workflows/claude.yml")), LH.default.createElement(O, {
    dimColor: true
  }, "What would you like to do?")), LH.default.createElement(k, {
    flexDirection: "column"
  }, LH.default.createElement(SA, {
    options: [{
      label: "Update workflow file with latest version",
      value: "update"
    }, {
      label: "Skip workflow update (configure secrets only)",
      value: "skip"
    }, {
      label: "Exit without making changes",
      value: "exit"
    }],
    onChange: Y => {
      B(Y);
    },
    onCancel: () => {
      B("exit");
    }
  })), LH.default.createElement(k, {
    marginTop: 1
  }, LH.default.createElement(O, {
    dimColor: true
  }, "View the latest workflow template at:", " ", LH.default.createElement(O, {
    color: "claude"
  }, "https://github.com/anthropics/claude-code-action/blob/main/examples/claude.yml"))));
}