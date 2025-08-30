async A => {
  if (A.type !== "connected") {
    return [];
  }
  let B = A;
  try {
    if (!A.capabilities?.prompts) {
      return [];
    }
    let Q = await A.client.request({
      method: "prompts/list"
    }, TZ1);
    if (!Q.prompts) {
      return [];
    }
    return ((await _W("claude_code_unicode_sanitize")) ? Pe(Q.prompts) : Q.prompts).map(Y => {
      let I = Object.values(Y.arguments ?? {}).map(W => W.name);
      return {
        type: "prompt",
        name: "mcp__" + dQ1(B.name) + "__" + Y.name,
        description: Y.description ?? "",
        isEnabled: () => true,
        isHidden: false,
        isMcp: true,
        progressMessage: "running",
        userFacingName() {
          let W = Y.title || Y.name;
          return `${B.name}:${W} (MCP)`;
        },
        argNames: I,
        source: "mcp",
        async getPromptForCommand(W) {
          let J = W.split(" ");
          try {
            return (await B.client.getPrompt({
              name: Y.name,
              arguments: nu1(I, J)
            })).messages.flatMap(F => XQB(F.content, A.name));
          } catch (X) {
            RG(A.name, `Error running command '${Y.name}': ${X instanceof Error ? X.message : String(X)}`);
            throw X;
          }
        }
      };
    });
  } catch (Q) {
    RG(A.name, `Failed to fetch commands: ${Q instanceof Error ? Q.message : String(Q)}`);
    return [];
  }
}