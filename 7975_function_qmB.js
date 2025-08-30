function qmB(A, B, Q, Z, G) {
  return async function* (Y, I, W, J, X) {
    let V = [..._M5(A), Y];
    let K = new AbortController();
    let H = qy1(W.readFileState);
    let z = {
      options: {
        commands: [],
        debug: W.options.debug,
        mainLoopModel: G ?? W.options.mainLoopModel,
        tools: W.options.tools,
        verbose: W.options.verbose,
        maxThinkingTokens: 0,
        mcpClients: [],
        mcpResources: {},
        isNonInteractiveSession: true
      },
      messages: V,
      setMessages: () => {},
      abortController: K,
      readFileState: H,
      getToolPermissionContext: W.getToolPermissionContext,
      setToolPermissionContext: W.setToolPermissionContext,
      getQueuedCommands: () => [],
      removeQueuedCommands: () => {},
      agentId: kM5(),
      setInProgressToolUseIDs: () => {},
      setResponseLength: () => {},
      getTodos: () => [],
      setTodos: () => {}
    };
    yield* LE({
      messages: V,
      systemPrompt: B,
      userContext: Q,
      systemContext: Z,
      canUseTool: I,
      toolUseContext: z,
      promptCategory: J,
      querySource: X
    });
  };
}