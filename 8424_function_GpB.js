async function* GpB({
  commands: A,
  prompt: B,
  promptUuid: Q,
  cwd: Z,
  tools: G,
  mcpClients: Y,
  verbose: I = false,
  maxTurns: W,
  canUseTool: J,
  mutableMessages: X = [],
  customSystemPrompt: F,
  appendSystemPrompt: V,
  userSpecifiedModel: K,
  fallbackModel: H,
  getToolPermissionContext: z,
  setToolPermissionContext: D,
  getQueuedCommands: C = () => [],
  removeQueuedCommands: w = () => {},
  abortController: L,
  replayUserMessages: N = false
}) {
  vU(Z);
  let T = Date.now();
  let M = [];
  let P = z();
  let _ = async (s1, l1, B0, $0, C1, r1) => {
    let f0 = await J(s1, l1, B0, $0, C1, r1);
    if (f0.behavior !== "allow") {
      let T0 = {
        tool_name: s1.name,
        tool_use_id: C1,
        tool_input: l1
      };
      M.push(T0);
    }
    return f0;
  };
  let b = K ? VL(K) : GY();
  let [j, l, u] = await Promise.all([wv(G, b, Array.from(P.additionalWorkingDirectories.keys()), Y, P), PV(), iw()]);
  let o = [...(F ? [F] : j), ...(V ? [V] : [])];
  let m = EP0(X);
  let S = av(m);
  let a = {
    messages: m,
    setMessages: () => {},
    onChangeAPIKey: () => {},
    options: {
      commands: A,
      debug: false,
      tools: G,
      verbose: I,
      mainLoopModel: b,
      maxThinkingTokens: S,
      mcpClients: Y,
      mcpResources: {},
      ideInstallationStatus: null,
      isNonInteractiveSession: true,
      theme: V0().theme
    },
    getToolPermissionContext: z,
    setToolPermissionContext: D,
    getQueuedCommands: () => [],
    removeQueuedCommands: () => {},
    abortController: L ?? E4(),
    readFileState: ZpB(m),
    setInProgressToolUseIDs: () => {},
    setResponseLength: () => {},
    getTodos: () => [],
    setTodos: () => {},
    agentId: i2()
  };
  let {
    messages: W1,
    shouldQuery: I1,
    allowedTools: P1,
    maxThinkingTokens: n1 = S,
    model: Y0
  } = await QA1({
    input: B,
    mode: "prompt",
    setIsLoading: () => {},
    setToolJSX: () => {},
    context: {
      ...a,
      messages: m
    },
    messages: m,
    uuid: Q
  });
  let R0 = [...m, ...W1];
  let q0 = N ? W1.filter(s1 => s1.type === "user" && !s1.isMeta && !s1.toolUseResult) : [];
  for (let s1 of W1) {
    if (s1.type === "user") {
      X.push({
        type: s1.type,
        message: s1.message,
        session_id: i2(),
        parent_tool_use_id: null,
        uuid: s1.uuid
      });
    }
  }
  let H1 = z();
  let m1 = {
    ...H1,
    alwaysAllowRules: {
      ...H1.alwaysAllowRules,
      command: P1
    }
  };
  D(m1);
  let k1 = Y0 ?? b;
  a = {
    messages: R0,
    setMessages: () => {},
    onChangeAPIKey: () => {},
    options: {
      commands: A,
      debug: false,
      tools: G,
      verbose: I,
      mainLoopModel: k1,
      maxThinkingTokens: n1,
      mcpClients: Y,
      mcpResources: {},
      ideInstallationStatus: null,
      isNonInteractiveSession: true,
      theme: V0().theme
    },
    getToolPermissionContext: z,
    abortController: L || E4(),
    readFileState: ZpB(R0),
    setToolPermissionContext: D,
    getQueuedCommands: C,
    removeQueuedCommands: w,
    setInProgressToolUseIDs: () => {},
    setResponseLength: () => {},
    getTodos: () => [],
    setTodos: () => {},
    agentId: i2()
  };
  let F0 = g2()?.outputStyle ?? bW;
  yield {
    type: "system",
    subtype: "init",
    cwd: Z,
    session_id: i2(),
    tools: G.map(s1 => s1.name),
    mcp_servers: Y.map(s1 => ({
      name: s1.name,
      status: s1.type
    })),
    model: k1,
    permissionMode: P.mode,
    slash_commands: A.map(s1 => s1.name),
    apiKeySource: ZV(true).source,
    output_style: F0,
    uuid: wA1()
  };
  if (!I1) {
    yield {
      type: "result",
      subtype: "success",
      is_error: false,
      duration_ms: Date.now() - T,
      duration_api_ms: QN(),
      num_turns: R0.length - 1,
      result: "",
      session_id: i2(),
      total_cost_usd: ZC(),
      usage: Fm,
      permission_denials: M,
      uuid: wA1()
    };
    return;
  }
  let H0 = Fm;
  let A1 = 0;
  let G1 = lI1();
  let F1 = false;
  for await (let s1 of LE({
    messages: R0,
    systemPrompt: o,
    userContext: l,
    systemContext: u,
    canUseTool: _,
    toolUseContext: a,
    fallbackModel: H,
    promptCategory: G1
  })) {
    if (s1.type === "assistant" || s1.type === "user") {
      R0.push(s1);
      await iz1(R0);
      if (!F1 && q0.length > 0) {
        F1 = true;
        for (let l1 of q0) {
          if (l1.type === "user") {
            yield {
              type: "user",
              message: l1.message,
              session_id: i2(),
              parent_tool_use_id: null,
              uuid: l1.uuid
            };
          }
        }
      }
    }
    switch (s1.type) {
      case "assistant":
      case "progress":
      case "user":
        yield* mP5(s1);
        break;
      case "stream_event":
        if (s1.event.type === "message_start") {
          H0 = Km(H0, s1.event.message.usage);
        }
        if (s1.event.type === "message_delta") {
          H0 = Km(H0, s1.event.usage);
        }
        break;
      case "attachment":
        if (N && Kb1(s1)) {
          let l1 = s1.attachment;
          if (l1.type === "queued_command") {
            yield {
              type: "user",
              message: {
                role: "user",
                content: typeof l1.prompt === "string" ? l1.prompt : l1.prompt
              },
              session_id: i2(),
              parent_tool_use_id: null,
              uuid: l1.source_uuid || s1.uuid
            };
          }
        }
        break;
      case "stream_request_start":
      case "system":
        break;
    }
    if (s1.type === "user" && W && ++A1 >= W) {
      yield {
        type: "result",
        subtype: "error_max_turns",
        duration_ms: Date.now() - T,
        duration_api_ms: QN(),
        is_error: false,
        num_turns: A1,
        session_id: i2(),
        total_cost_usd: ZC(),
        usage: H0,
        permission_denials: M,
        uuid: wA1()
      };
      return;
    }
  }
  let h1 = EJ(R0);
  if (!uP5(h1)) {
    yield {
      type: "result",
      subtype: "error_during_execution",
      duration_ms: Date.now() - T,
      duration_api_ms: QN(),
      is_error: false,
      num_turns: A1,
      session_id: i2(),
      total_cost_usd: ZC(),
      usage: H0,
      permission_denials: M,
      uuid: wA1()
    };
    return;
  }
  let N1 = "";
  let y1 = false;
  if (h1.type === "assistant") {
    let s1 = EJ(h1.message.content);
    if (s1?.type === "text") {
      N1 = s1.text;
    }
    y1 = Boolean(h1.isApiErrorMessage);
  }
  yield {
    type: "result",
    subtype: "success",
    is_error: y1,
    duration_ms: Date.now() - T,
    duration_api_ms: QN(),
    num_turns: R0.length - 1,
    result: N1,
    session_id: i2(),
    total_cost_usd: ZC(),
    usage: H0,
    permission_denials: M,
    uuid: wA1()
  };
}