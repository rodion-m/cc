async function glB(A, B, Q) {
  let G = eu(100);
  vU(A);
  let Y = new VP0({
    name: "claude/tengu",
    version: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION
  }, {
    capabilities: {
      tools: {}
    }
  });
  Y.setRequestHandler(_z0, async () => {
    let W = rU();
    let J = Gq(W, V0().todoFeatureEnabled);
    return {
      tools: await Promise.all(J.map(async X => ({
        ...X,
        description: await X.prompt({
          getToolPermissionContext: () => W,
          tools: J
        }),
        inputSchema: Vh(X.inputSchema)
      })))
    };
  });
  Y.setRequestHandler(xz0, async ({
    params: {
      name: W,
      arguments: J
    }
  }) => {
    let X = Gq(rU(), V0().todoFeatureEnabled);
    let F = X.find(V => V.name === W);
    if (!F) {
      throw new Error(`Tool ${W} not found`);
    }
    try {
      if (!F.isEnabled()) {
        throw new Error(`Tool ${W} is not enabled`);
      }
      let V = GY();
      let K = await F.validateInput?.(J ?? {}, {
        abortController: E4(),
        options: {
          commands: hlB,
          tools: X,
          mainLoopModel: V,
          maxThinkingTokens: 0,
          mcpClients: [],
          mcpResources: {},
          isNonInteractiveSession: true,
          debug: B,
          verbose: Q
        },
        messages: [],
        setMessages: () => {},
        getQueuedCommands: () => [],
        getToolPermissionContext: rU,
        setToolPermissionContext: () => {},
        removeQueuedCommands: () => {},
        readFileState: G,
        setInProgressToolUseIDs: () => {},
        setResponseLength: () => {},
        getTodos: () => [],
        setTodos: () => {},
        agentId: i2()
      });
      if (K && !K.result) {
        throw new Error(`Tool ${W} input is invalid: ${K.message}`);
      }
      let H = F.call(J ?? {}, {
        abortController: E4(),
        options: {
          commands: hlB,
          tools: X,
          mainLoopModel: GY(),
          maxThinkingTokens: 0,
          mcpClients: [],
          mcpResources: {},
          isNonInteractiveSession: true,
          debug: B,
          verbose: Q
        },
        messages: [],
        setMessages: () => {},
        getQueuedCommands: () => [],
        getToolPermissionContext: rU,
        setToolPermissionContext: () => {},
        removeQueuedCommands: () => {},
        readFileState: G,
        setInProgressToolUseIDs: () => {},
        setResponseLength: () => {},
        getTodos: () => [],
        setTodos: () => {},
        agentId: i2()
      }, O$, sU({
        content: []
      }));
      let z = await UM(H);
      if (z.type !== "result") {
        throw new Error(`Tool ${W} did not return a result`);
      }
      return {
        content: Array.isArray(z) ? z.map(D => ({
          type: "text",
          text: "text" in D ? D.text : JSON.stringify(D)
        })) : [{
          type: "text",
          text: typeof z === "string" ? z : JSON.stringify(z.data)
        }]
      };
    } catch (V) {
      w1(V instanceof Error ? V : new Error(String(V)));
      return {
        isError: true,
        content: [{
          type: "text",
          text: `Error: ${V instanceof Error ? V.message : String(V)}`
        }]
      };
    }
  });
  async function I() {
    let W = new KP0();
    await Y.connect(W);
  }
  return await I();
}