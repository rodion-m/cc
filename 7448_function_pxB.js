function pxB({
  secretExists: A,
  useExistingSecret: B,
  secretName: Q,
  skipWorkflow: Z = false
}) {
  return F3.default.createElement(F3.default.Fragment, null, F3.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, F3.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, F3.default.createElement(O, {
    bold: true
  }, "Install GitHub App"), F3.default.createElement(O, {
    dimColor: true
  }, "Success")), !Z && F3.default.createElement(O, {
    color: "success"
  }, "✓ GitHub Actions workflow created!"), A && B && F3.default.createElement(k, {
    marginTop: 1
  }, F3.default.createElement(O, {
    color: "success"
  }, "✓ Using existing ANTHROPIC_API_KEY secret")), (!A || !B) && F3.default.createElement(k, {
    marginTop: 1
  }, F3.default.createElement(O, {
    color: "success"
  }, "✓ API key saved as ", Q, " secret")), F3.default.createElement(k, {
    marginTop: 1
  }, F3.default.createElement(O, null, "Next steps:")), Z ? F3.default.createElement(F3.default.Fragment, null, F3.default.createElement(O, null, "1. Install the Claude GitHub App if you haven't already"), F3.default.createElement(O, null, "2. Your workflow file was kept unchanged"), F3.default.createElement(O, null, "3. API key is configured and ready to use")) : F3.default.createElement(F3.default.Fragment, null, F3.default.createElement(O, null, "1. A pre-filled PR page has been created"), F3.default.createElement(O, null, "2. Install the Claude GitHub App if you haven't already"), F3.default.createElement(O, null, "3. Merge the PR to enable Claude PR assistance"))), F3.default.createElement(k, {
    marginLeft: 3
  }, F3.default.createElement(O, {
    dimColor: true
  }, "Press any key to exit")));
}