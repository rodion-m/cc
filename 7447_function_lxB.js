function lxB({
  currentWorkflowInstallStep: A,
  secretExists: B,
  useExistingSecret: Q,
  secretName: Z,
  skipWorkflow: G = false,
  selectedWorkflows: Y
}) {
  let I = G ? ["Getting repository information", B && Q ? "Using existing API key secret" : `Setting up ${Z} secret`] : ["Getting repository information", "Creating branch", Y.length > 1 ? "Creating workflow files" : "Creating workflow file", B && Q ? "Using existing API key secret" : `Setting up ${Z} secret`, "Opening pull request page"];
  return US.default.createElement(US.default.Fragment, null, US.default.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingX: 1
  }, US.default.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, US.default.createElement(O, {
    bold: true
  }, "Install GitHub App"), US.default.createElement(O, {
    dimColor: true
  }, "Create GitHub Actions workflow")), I.map((W, J) => {
    let X = "pending";
    if (J < A) {
      X = "completed";
    } else if (J === A) {
      X = "in-progress";
    }
    return US.default.createElement(k, {
      key: J
    }, US.default.createElement(O, {
      color: X === "completed" ? "success" : X === "in-progress" ? "warning" : undefined
    }, X === "completed" ? "✓ " : "", W, X === "in-progress" ? "…" : ""));
  })));
}