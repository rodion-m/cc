async function* LE({
  messages: A,
  systemPrompt: B,
  userContext: Q,
  systemContext: Z,
  canUseTool: G,
  toolUseContext: Y,
  autoCompactTracking: I,
  fallbackModel: W,
  stopHookActive: J,
  promptCategory: X,
  querySource: F
}) {
  yield {
    type: "stream_request_start"
  };
  let V = A;
  let K = I;
  let H = await Ev(V);
  V = H.messages;
  if (H.compactionInfo?.systemMessage) {
    yield H.compactionInfo.systemMessage;
  }
  let {
    messages: z,
    wasCompacted: D,
    preCompactTokenCount: C,
    postCompactTokenCount: w
  } = await xPB(V, Y, F);
  if (D) {
    J1("tengu_auto_compact_succeeded", {
      originalMessageCount: A.length,
      compactedMessageCount: z.length,
      preCompactTokenCount: C,
      postCompactTokenCount: w
    });
    if (!K?.compacted) {
      K = {
        compacted: true,
        turnId: NM5(),
        turnCounter: 0
      };
    }
    V = z;
  }
  let L = [];
  let N = Y.getToolPermissionContext().mode;
  let T = Ts({
    permissionMode: N,
    mainLoopModel: Y.options.mainLoopModel,
    exceeds200kTokens: N === "plan" && tk1(V)
  });
  let M = true;
  try {
    while (M) {
      M = false;
      try {
        let a = false;
        for await (let W1 of be(pZ1(V, Q), YC0(B, Z), Y.options.maxThinkingTokens, Y.options.tools, Y.abortController.signal, {
          getToolPermissionContext: Y.getToolPermissionContext,
          model: T,
          prependCLISysprompt: true,
          toolChoice: undefined,
          isNonInteractiveSession: Y.options.isNonInteractiveSession,
          fallbackModel: W,
          onStreamingFallback: () => {
            a = true;
          },
          promptCategory: X,
          querySource: F
        })) {
          if (a) {
            yield* Qg1(L, "Streaming fallback triggered");
            L.length = 0;
          }
          yield W1;
          if (W1.type === "assistant") {
            L.push(W1);
          }
        }
      } catch (a) {
        if (a instanceof I_1 && W) {
          T = W;
          M = true;
          yield* Qg1(L, "Model fallback triggered");
          L.length = 0;
          Y.options.mainLoopModel = W;
          J1("tengu_model_fallback_triggered", {
            original_model: a.originalModel,
            fallback_model: W,
            entrypoint: "cli"
          });
          yield C7(`Model fallback triggered: switching from ${a.originalModel} to ${a.fallbackModel}`, "info");
          continue;
        }
        throw a;
      }
    }
  } catch (a) {
    w1(a instanceof Error ? a : new Error(String(a)));
    let W1 = a instanceof Error ? a.message : String(a);
    J1("tengu_query_error", {
      assistantMessages: L.length,
      toolUses: L.flatMap(I1 => I1.message.content.filter(P1 => P1.type === "tool_use")).length
    });
    yield* Qg1(L, W1);
    yield Zg1(false, Y);
    ap("Query error", a);
    return;
  }
  if (L.length > 0) {
    EmB([...V, ...L], B, Q, Z, Y, F);
  }
  if (Y.abortController.signal.aborted) {
    yield* Qg1(L, "Interrupted by user");
    yield Zg1(false, Y);
    return;
  }
  let P = L.flatMap(a => a.message.content.filter(W1 => W1.type === "tool_use"));
  if (!L.length || !P.length) {
    yield* OM5(V, L, B, Q, Z, G, Y, K, W, J, X, F);
    yield* MM5(V, L, B, Q, Z, G, Y, K, W, X);
    return;
  }
  let _ = [];
  let b = false;
  let j = Y;
  for await (let a of RM5(P, L, G, Y)) {
    j = a.newContext;
    let W1 = a.message;
    if (!W1) {
      continue;
    }
    yield W1;
    if (W1 && W1.type === "system" && W1.preventContinuation) {
      b = true;
    }
    _.push(...lI([W1]).filter(I1 => I1.type === "user"));
  }
  if (Y.abortController.signal.aborted) {
    yield Zg1(true, Y);
    return;
  }
  if (b) {
    return;
  }
  if (K?.compacted) {
    K.turnCounter++;
    J1("tengu_post_autocompact_turn", {
      turnId: K.turnId,
      turnCounter: K.turnCounter
    });
  }
  let l = [...j.getQueuedCommands()];
  let u = [];
  for await (let a of SY1(null, j, null, l, A)) {
    yield a;
    _.push(a);
    if (Kb1(a)) {
      u.push(a);
    }
  }
  j.removeQueuedCommands(l);
  let o = UmB(j.options.mainLoopModel);
  let m = j;
  if (o) {
    m = {
      ...j,
      options: {
        ...j.options,
        mainLoopModel: o
      }
    };
    J1("tengu_fallback_system_msg", {
      mainLoopModel: j.options.mainLoopModel,
      fallbackModel: o
    });
    yield C7(`Claude Opus limit reached, now using ${zT(o)}`, "warning");
  }
  let S = {
    ...m,
    pendingSteeringAttachments: u.length > 0 ? u : undefined
  };
  yield* LE({
    messages: [...V, ...L, ..._],
    systemPrompt: B,
    userContext: Q,
    systemContext: Z,
    canUseTool: G,
    toolUseContext: S,
    autoCompactTracking: K,
    fallbackModel: W,
    stopHookActive: J,
    promptCategory: X,
    querySource: F
  });
}