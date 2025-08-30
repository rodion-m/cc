function mxB({
  repoUrl: A,
  onSubmit: B
}) {
  s0((Q, Z) => {
    if (Z.return) {
      B();
    }
  });
  return EI.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, EI.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, EI.default.createElement(O, {
    bold: true
  }, "Install the Claude GitHub App")), EI.default.createElement(k, {
    marginBottom: 1
  }, EI.default.createElement(O, null, "Opening browser to install the Claude GitHub App…")), EI.default.createElement(k, {
    marginBottom: 1
  }, EI.default.createElement(O, null, "If your browser doesn't open automatically, visit:")), EI.default.createElement(k, {
    marginBottom: 1
  }, EI.default.createElement(O, {
    underline: true
  }, "https://github.com/apps/claude")), EI.default.createElement(k, {
    marginBottom: 1
  }, EI.default.createElement(O, null, "Please install the app for repository: ", EI.default.createElement(O, {
    bold: true
  }, A))), EI.default.createElement(k, {
    marginBottom: 1
  }, EI.default.createElement(O, {
    dimColor: true
  }, "Important: Make sure to grant access to this specific repository")), EI.default.createElement(k, null, EI.default.createElement(O, {
    bold: true,
    color: "permission"
  }, "Press Enter once you've installed the app", AA.ellipsis)), EI.default.createElement(k, {
    marginTop: 1
  }, EI.default.createElement(O, {
    dimColor: true
  }, "Having trouble? See manual setup instructions at:", " ", EI.default.createElement(O, {
    color: "claude"
  }, GO))));
}