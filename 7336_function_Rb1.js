function Rb1({
  onDone: A
}) {
  let [B] = k9();
  let Q = t2.useMemo(() => {
    return B?.mcp?.tools || [];
  }, [B?.mcp?.tools]);
  let [Z, G] = t2.useState(null);
  let [Y, I] = t2.useState(null);
  let [W, J] = t2.useState(null);
  let F = Lb1().filter(K => K.mcpErrorMetadata === undefined);
  let V = t2.useMemo(() => FSB(), []);
  t2.useEffect(() => {
    me().then(G);
    (async () => {
      let K = M1();
      let H = KSB(iB(), "agents");
      let z = KSB(KQ(), ".claude", "agents");
      let {
        activeAgents: D,
        failedFiles: C
      } = await FE();
      let w = {
        activeAgents: D.map(N => ({
          agentType: N.agentType,
          source: N.source
        })),
        userAgentsDir: H,
        projectAgentsDir: z,
        userDirExists: K.existsSync(H),
        projectDirExists: K.existsSync(z),
        failedFiles: C
      };
      I(w);
      let L = await VSB(Q, {
        activeAgents: D,
        allAgents: [],
        failedFiles: C
      }, () => Nv);
      J(L);
    })();
  }, [Q]);
  s0((K, H) => {
    if (H.return || H.escape || H.ctrl && K === "c") {
      A();
    }
  });
  if (!Z) {
    return t2.default.createElement(k, {
      paddingX: 1,
      paddingTop: 1
    }, t2.default.createElement(O, {
      color: "secondaryText"
    }, "Checking installation status…"));
  }
  return t2.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    paddingX: 1,
    paddingTop: 1
  }, t2.default.createElement(k, {
    flexDirection: "column"
  }, t2.default.createElement(O, {
    bold: true
  }, "Diagnostics"), t2.default.createElement(O, null, "└ Currently running: ", Z.installationType, " (", Z.version, ")"), t2.default.createElement(O, null, "└ Path: ", Z.installationPath), t2.default.createElement(O, null, "└ Invoked: ", Z.invokedBinary), t2.default.createElement(O, null, "└ Config install method: ", Z.configInstallMethod), t2.default.createElement(O, null, "└ Auto-updates enabled: ", Z.configAutoUpdates), Z.hasUpdatePermissions !== null && t2.default.createElement(O, null, "└ Update permissions:", " ", Z.hasUpdatePermissions ? "Yes" : "No (requires sudo)"), t2.default.createElement(O, null, "└ Search: ", Z.ripgrepStatus.working ? "OK" : "Not working", " (", Z.ripgrepStatus.mode === "builtin" ? RK() ? "bundled" : "vendor" : Z.ripgrepStatus.systemPath || "system", ")"), Z.recommendation && t2.default.createElement(t2.default.Fragment, null, t2.default.createElement(O, null), t2.default.createElement(O, {
    color: "warning"
  }, "Recommendation: ", Z.recommendation.split(`
`)[0]), t2.default.createElement(O, {
    color: "secondaryText"
  }, Z.recommendation.split(`
`)[1])), Z.multipleInstallations.length > 1 && t2.default.createElement(t2.default.Fragment, null, t2.default.createElement(O, null), t2.default.createElement(O, {
    color: "warning"
  }, "Warning: Multiple installations found"), Z.multipleInstallations.map((K, H) => t2.default.createElement(O, {
    key: H
  }, "└ ", K.type, " at ", K.path))), Z.warnings.length > 0 && t2.default.createElement(t2.default.Fragment, null, t2.default.createElement(O, null), Z.warnings.map((K, H) => t2.default.createElement(k, {
    key: H,
    flexDirection: "column"
  }, t2.default.createElement(O, {
    color: "warning"
  }, "Warning: ", K.issue), t2.default.createElement(O, null, "Fix: ", K.fix)))), F.length > 0 && t2.default.createElement(t2.default.Fragment, null, t2.default.createElement(O, null), t2.default.createElement(XSB, {
    errors: F
  }))), t2.default.createElement(Mb1, null), false, V.length > 0 && t2.default.createElement(k, {
    flexDirection: "column"
  }, t2.default.createElement(O, {
    bold: true
  }, "Environment Variables"), V.map((K, H) => t2.default.createElement(O, {
    key: H
  }, "└ ", K.name, ":", " ", t2.default.createElement(O, {
    color: K.status === "capped" ? "warning" : "error"
  }, K.message)))), Y?.failedFiles && Y.failedFiles.length > 0 && t2.default.createElement(k, {
    flexDirection: "column"
  }, t2.default.createElement(O, {
    bold: true,
    color: "error"
  }, "Agent Parse Errors"), t2.default.createElement(O, {
    color: "error"
  }, "└ Failed to parse ", Y.failedFiles.length, " agent file(s):"), Y.failedFiles.map((K, H) => t2.default.createElement(O, {
    key: H,
    color: "secondaryText"
  }, "  ", "└ ", K.path, ": ", K.error))), W && (W.claudeMdWarning || W.agentWarning || W.mcpWarning) && t2.default.createElement(k, {
    flexDirection: "column"
  }, t2.default.createElement(O, {
    bold: true
  }, "Context Usage Warnings"), W.claudeMdWarning && t2.default.createElement(t2.default.Fragment, null, t2.default.createElement(O, null, "└", " ", t2.default.createElement(O, {
    color: "warning"
  }, AA.warning, " ", W.claudeMdWarning.message)), t2.default.createElement(O, null, "  ", "└ Files:"), W.claudeMdWarning.details.map((K, H) => t2.default.createElement(O, {
    key: H,
    color: "secondaryText"
  }, "    ", "└ ", K))), W.agentWarning && t2.default.createElement(t2.default.Fragment, null, t2.default.createElement(O, null, "└", " ", t2.default.createElement(O, {
    color: "warning"
  }, AA.warning, " ", W.agentWarning.message)), t2.default.createElement(O, null, "  ", "└ Top contributors:"), W.agentWarning.details.map((K, H) => t2.default.createElement(O, {
    key: H,
    color: "secondaryText"
  }, "    ", "└ ", K))), W.mcpWarning && t2.default.createElement(t2.default.Fragment, null, t2.default.createElement(O, null, "└", " ", t2.default.createElement(O, {
    color: "warning"
  }, AA.warning, " ", W.mcpWarning.message)), t2.default.createElement(O, null, "  ", "└ MCP servers:"), W.mcpWarning.details.map((K, H) => t2.default.createElement(O, {
    key: H,
    color: "secondaryText"
  }, "    ", "└ ", K)))), t2.default.createElement(k, null, t2.default.createElement(qv, null)));
}