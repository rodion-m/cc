function Uf6() {
  return {
    verbose: false,
    mainLoopModel: null,
    maxRateLimitFallbackActive: false,
    statusLineText: undefined,
    todoFeatureEnabled: false,
    showExpandedTodos: false,
    toolPermissionContext: rU(),
    checkpointing: {
      status: "uninitialized",
      checkpoints: {},
      shadowRepoPath: undefined,
      saveError: undefined,
      saving: false,
      autocheckpointEnabled: false
    },
    mcp: {
      clients: [],
      tools: [],
      commands: [],
      resources: {}
    },
    plugins: {
      enabled: [],
      disabled: [],
      commands: [],
      agents: []
    },
    todos: {}
  };
}