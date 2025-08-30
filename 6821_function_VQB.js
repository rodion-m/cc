async function VQB(A, B) {
  let Q = [];
  let Z = [];
  for (let [G, Y] of Object.entries(A)) {
    let I = new eD0(G, B);
    let W = new Ik1({
      name: "claude-code",
      version: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION ?? "unknown"
    }, {
      capabilities: {}
    });
    try {
      await W.connect(I);
      let J = W.getServerCapabilities();
      let X = {
        type: "connected",
        name: G,
        capabilities: J || {},
        client: W,
        config: {
          ...Y,
          scope: "dynamic"
        },
        cleanup: async () => {
          await W.close();
        }
      };
      if (J?.tools) {
        let F = await AC0(X);
        Z.push(...F);
      }
      Q.push(X);
    } catch (J) {
      RG(G, `Failed to connect SDK MCP server: ${J}`);
      Q.push({
        type: "failed",
        name: G,
        config: {
          ...Y,
          scope: "user"
        }
      });
    }
  }
  return {
    clients: Q,
    tools: Z
  };
}