function pU5({
  onClose: A,
  ideInstallationStatus: B,
  context: Q
}) {
  let [Z] = k9();
  let [G, Y] = ew.useState([]);
  let I = {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION;
  ew.useEffect(() => {
    async function W() {
      let J = await dv();
      let X = [];
      let F = uU5();
      if (F) {
        X.push(F);
      }
      if (J) {
        let N = await mU5();
        if (N) {
          X.push(N);
        }
      }
      let V = await dU5();
      if (V) {
        X.push(V);
      }
      let K = fU5(Z.mcp.clients, B);
      if (K) {
        X.push(K);
      }
      let H = hU5(Z.mcp.clients);
      if (H) {
        X.push(H);
      }
      let z = cU5();
      let D = lU5();
      if (z) {
        X.push(z);
      }
      if (D) {
        X.push(D);
      }
      let C = gU5(Q);
      if (C) {
        X.push(C);
      }
      let w = vU5(Z.checkpointing);
      if (w) {
        X.push(w);
      }
      let L = bU5(Q.getToolPermissionContext().networkSandboxConfig);
      if (L) {
        X.push(L);
      }
      Y(X);
    }
    W();
  }, [Z.mcp.clients, Z.checkpointing, B, Q]);
  return ew.createElement(VvB, {
    sections: G,
    version: I,
    onClose: A
  });
}