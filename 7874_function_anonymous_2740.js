async () => {
  try {
    return (await nL("commands")).map(({
      baseDir: Q,
      filePath: Z,
      frontmatter: G,
      content: Y,
      source: I
    }) => {
      try {
        let W = G.description ?? ro(Y, "Custom command");
        let J = oo(G["allowed-tools"]);
        let X = G["argument-hint"];
        let F = G.model;
        let K = fL5(Z).replace(/\.md$/, "");
        let H = bL5(Z);
        let z = Q.endsWith("/") ? Q.slice(0, -1) : Q;
        let D = K;
        if (H !== z) {
          let w = H.slice(z.length + 1);
          if (w) {
            D = `${w.split("/").join(":")}:${K}`;
          }
        }
        let C = `${W} (${wz1(I)})`;
        return {
          type: "prompt",
          name: D,
          description: C,
          allowedTools: J,
          argumentHint: X,
          model: F,
          isEnabled: () => true,
          isHidden: false,
          progressMessage: "running",
          userFacingName() {
            return D;
          },
          source: I,
          async getPromptForCommand(w, L) {
            let N = Y;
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
                    command: J
                  }
                };
              }
            }, `/${D}`);
            return [{
              type: "text",
              text: N
            }];
          }
        };
      } catch (W) {
        w1(W instanceof Error ? W : new Error(String(W)));
        return null;
      }
    }).filter(Q => Q !== null);
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return [];
  }
}