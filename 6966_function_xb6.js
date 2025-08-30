async function xb6({
  systemPrompt: A,
  userPrompt: B,
  assistantPrompt: Q,
  signal: Z,
  isNonInteractiveSession: G,
  temperature: Y = 0,
  enablePromptCaching: I,
  promptCategory: W
}) {
  let J = HT();
  let X = [{
    role: "user",
    content: B
  }, ...(Q ? [{
    role: "assistant",
    content: Q
  }] : [])];
  let F = pQB(A, I && Vm());
  let V = I ? [...F, ...X] : [{
    systemPrompt: A
  }, ...X];
  UC0({
    model: J,
    messagesLength: JSON.stringify(V).length,
    temperature: Y,
    promptCategory: W
  });
  let K = 0;
  let H = Date.now();
  let z = Date.now();
  let D;
  let C;
  let w = t$(J);
  try {
    D = await iZ1(() => qw({
      maxRetries: 0,
      model: J,
      isNonInteractiveSession: G,
      isSmallFastModel: true
    }), async (M, P, _) => {
      K = P;
      H = Date.now();
      C = M.beta.messages.stream({
        model: _.model,
        max_tokens: 512,
        messages: X,
        system: F,
        temperature: Y,
        metadata: aZ1(),
        stream: true,
        ...(w.length > 0 ? {
          betas: w
        } : {}),
        ...OC0()
      }, {
        signal: Z
      });
      return await jb6(C);
    }, {
      showErrors: false,
      model: J,
      signal: Z
    });
    if (C) {
      let M = (await C.withResponse()).response;
      iQB(M);
    }
  } catch (M) {
    let P = M;
    let _ = J;
    if (M instanceof gx) {
      P = M.originalError;
      _ = M.retryContext.model;
    }
    EC0({
      error: P,
      model: _,
      messageCount: Q ? 2 : 1,
      durationMs: Date.now() - H,
      durationMsIncludingRetries: Date.now() - z,
      attempt: K,
      requestId: C?.request_id,
      promptCategory: W
    });
    return W_1(P, _, G);
  }
  let L = SC0(D.stopReason);
  if (L) {
    return L;
  }
  let T = {
    message: I ? {
      ...D.message,
      content: nZ1(D.message.content, [])
    } : {
      ...D.message,
      content: nZ1(D.message.content, []),
      usage: {
        ...D.usage,
        cache_read_input_tokens: 0,
        cache_creation_input_tokens: 0
      }
    },
    uuid: LC0(),
    requestId: C?.request_id ?? undefined,
    type: "assistant",
    timestamp: new Date().toISOString()
  };
  $C0({
    model: J,
    preNormalizedModel: J,
    usage: D.usage,
    start: H,
    startIncludingRetries: z,
    attempt: K,
    messageCount: Q ? 2 : 1,
    messageTokens: IX([T]),
    requestId: C?.request_id ?? null,
    stopReason: D.stopReason,
    ttftMs: D.ttftMs,
    didFallBackToNonStreaming: false,
    promptCategory: W
  });
  return T;
}