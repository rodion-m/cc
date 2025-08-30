function LL5(A, B, Q, Z, G) {
  let Y = M1();
  try {
    let I = Y.readFileSync(A, {
      encoding: "utf-8"
    });
    let {
      frontmatter: W,
      content: J
    } = q_(I);
    let X = wL5(A).replace(/\.md$/, "");
    let V = [B, ...Q, X].join(":");
    let K = W.description ?? ro(J, "Plugin command");
    let H = oo(W["allowed-tools"]);
    let z = W["argument-hint"];
    let D = W.model;
    let C = `${K} (${qL5}:${Z})`;
    return {
      type: "prompt",
      name: V,
      description: C,
      allowedTools: H,
      argumentHint: z,
      model: D,
      source: "plugin",
      pluginInfo: {
        pluginManifest: G,
        repository: Z
      },
      isEnabled: () => true,
      isHidden: false,
      progressMessage: "running",
      userFacingName() {
        return V;
      },
      async getPromptForCommand(w, L) {
        let N = J;
        if (w) {
          if (N.includes("$ARGUMENTS")) {
            N = N.replace("$ARGUMENTS", w);
          } else {
            N = `${N}

ARGUMENTS: ${w}`;
          }
        }
        let T = L.getToolPermissionContext();
        N = await x01(N, {
          ...L,
          getToolPermissionContext() {
            return {
              ...T,
              alwaysAllowRules: {
                ...T.alwaysAllowRules,
                command: H
              }
            };
          }
        }, `/${V}`);
        return [{
          type: "text",
          text: N
        }];
      }
    };
  } catch (I) {
    zA(`Failed to load command from ${A}: ${I}`);
    return null;
  }
}