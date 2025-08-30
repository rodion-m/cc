async A => {
  if (A.type !== "connected") {
    return [];
  }
  try {
    if (!A.capabilities?.tools) {
      return [];
    }
    let B = await A.client.request({
      method: "tools/list"
    }, PZ1);
    return ((await _W("claude_code_unicode_sanitize")) ? Pe(B.tools) : B.tools).map(G => ({
      ...$BB,
      name: `mcp__${dQ1(A.name)}__${dQ1(G.name)}`,
      isMcp: true,
      async description() {
        return G.description ?? "";
      },
      async prompt() {
        return G.description ?? "";
      },
      isConcurrencySafe() {
        return G.annotations?.readOnlyHint ?? false;
      },
      isReadOnly() {
        return G.annotations?.readOnlyHint ?? false;
      },
      isDestructive() {
        return G.annotations?.destructiveHint ?? false;
      },
      isOpenWorld() {
        return G.annotations?.openWorldHint ?? false;
      },
      inputJSONSchema: G.inputSchema,
      async *call(Y, I, W, J) {
        let X = lv6(J);
        let F = X ? {
          "claudecode/toolUseId": X
        } : {};
        yield {
          type: "result",
          data: await FQB({
            client: A,
            tool: G.name,
            args: Y,
            meta: F,
            signal: I.abortController.signal,
            isNonInteractiveSession: I.options.isNonInteractiveSession
          })
        };
      },
      userFacingName() {
        let Y = G.annotations?.title || G.name;
        return `${A.name} - ${Y} (MCP)`;
      }
    })).filter(dv6);
  } catch (B) {
    RG(A.name, `Failed to fetch tools: ${B instanceof Error ? B.message : String(B)}`);
    return [];
  }
}