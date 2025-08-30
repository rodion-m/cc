async *call({
    prompt: A,
    subagent_type: B
  }, {
    abortController: Q,
    options: {
      debug: Z,
      tools: G,
      verbose: Y,
      isNonInteractiveSession: I,
      mcpClients: W,
      mcpResources: J,
      mainLoopModel: X
    },
    getToolPermissionContext: F,
    setToolPermissionContext: V,
    readFileState: K,
    setInProgressToolUseIDs: H,
    setResponseLength: z
  }, D, C) {
    let w = Date.now();
    let L = await IS();
    let N = L.find(k1 => k1.agentType === B);
    let T = N?.source === "built-in";
    if (!N) {
      throw new Error(`Agent type '${B}' not found. Available agents: ${L.map(k1 => k1.agentType).join(", ")}`);
    }
    if (N.color) {
      d11(B, N.color);
    }
    let M = NA2(N.model, X);
    let P = [N.systemPrompt];
    let b = o01(N.tools, G, N.source).resolvedTools;
    J1("tengu_agent_tool_selected", {
      agent_type: N.agentType,
      model: M,
      source: N.source,
      color: N.color,
      is_built_in_agent: T
    });
    let j = {
      abortController: Q,
      options: {
        debug: Z,
        verbose: Y,
        isNonInteractiveSession: I ?? false,
        mcpClients: W,
        mcpResources: J
      },
      getToolPermissionContext: F,
      readFileState: K,
      setInProgressToolUseIDs: H,
      tools: b
    };
    let l = cN5();
    let u = [sA({
      content: A
    })];
    let [o, m] = await Promise.all([PV(), iw()]);
    let S = Array.from(j.getToolPermissionContext().additionalWorkingDirectories.keys());
    let a = P ? await AT0(Array.isArray(P) ? P : [P], M, S) : await CO0(M, S);
    let W1 = [];
    let I1 = 0;
    let P1 = undefined;
    let n1 = hgB(B, T);
    for await (let k1 of LE({
      messages: u,
      systemPrompt: a,
      userContext: o,
      systemContext: m,
      canUseTool: D,
      toolUseContext: {
        abortController: Q,
        options: {
          isNonInteractiveSession: I ?? false,
          tools: b,
          commands: [],
          debug: Z,
          verbose: Y,
          mainLoopModel: M,
          maxThinkingTokens: av(u),
          mcpClients: [],
          mcpResources: {}
        },
        messages: u,
        setMessages: () => {},
        getToolPermissionContext: F,
        setToolPermissionContext: V,
        readFileState: K,
        getQueuedCommands: () => [],
        removeQueuedCommands: () => {},
        setInProgressToolUseIDs: () => {},
        setResponseLength: z,
        getTodos: () => [],
        setTodos: () => {},
        agentId: l
      },
      promptCategory: n1
    })) {
      if (k1.type !== "assistant" && k1.type !== "user" && k1.type !== "progress") {
        continue;
      }
      W1.push(k1);
      if (k1.type !== "assistant" && k1.type !== "user") {
        continue;
      }
      QG1(k1, () => {}, F0 => z(H0 => H0 + F0.length), () => {}, () => {});
      let I0 = zF(W1);
      for (let F0 of zF([k1])) {
        for (let H0 of F0.message.content) {
          if (H0.type !== "tool_use" && H0.type !== "tool_result") {
            continue;
          }
          if (H0.type === "tool_use") {
            I1++;
            if (H0.name === AD.name && H0.input) {
              let A1 = AD.inputSchema.safeParse(H0.input);
              if (A1.success) {
                P1 = {
                  plan: A1.data.plan
                };
              }
            }
          }
          yield {
            type: "progress",
            toolUseID: `agent_${C.message.id}`,
            data: {
              message: F0,
              normalizedMessages: I0,
              type: "agent_progress"
            }
          };
        }
      }
    }
    let Y0 = EJ(W1.filter(k1 => k1.type !== "system" && k1.type !== "progress"));
    if (Y0 && C_1(Y0)) {
      if (P1) {
        throw new uF(`${eZ1}${P1.plan}`);
      } else {
        throw new uF();
      }
    }
    let R0 = W1.filter(k1 => k1.type === "assistant");
    if (R0.length === 0) {
      throw new Error("No assistant messages found");
    }
    let q0 = EJ(R0);
    let H1 = (q0.message.usage.cache_creation_input_tokens ?? 0) + (q0.message.usage.cache_read_input_tokens ?? 0) + q0.message.usage.input_tokens + q0.message.usage.output_tokens;
    let m1 = q0.message.content.filter(k1 => k1.type === "text");
    await UVA([...u, ...W1]);
    J1("tengu_agent_tool_completed", {
      model: M,
      prompt_char_count: A.length,
      response_char_count: m1.length,
      assistant_message_count: W1.length,
      total_tool_uses: I1,
      duration_ms: Date.now() - w,
      total_tokens: H1,
      is_built_in_agent: T
    });
    if (N.callback) {
      N.callback();
    }
    yield {
      type: "result",
      data: {
        content: m1,
        totalDurationMs: Date.now() - w,
        totalTokens: H1,
        totalToolUseCount: I1,
        usage: q0.message.usage,
        exitPlanModeInput: P1
      }
    };
  }