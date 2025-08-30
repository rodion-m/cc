async function* lQB(A, B, Q, Z, G, Y) {
  if (!o2() && (await BP("tengu-off-switch", {
    activated: false
  })).activated && Os(Y.model)) {
    J1("tengu_off_switch_query", {});
    yield W_1(new Error(fe), Y.model, Y.isNonInteractiveSession);
    return;
  }
  let [I, W] = await Promise.all([Promise.all(Z.map(j => ok1(j, {
    getToolPermissionContext: Y.getToolPermissionContext,
    tools: Z
  }))), t$(Y.model)]);
  if (Y.prependCLISysprompt) {
    DQB(B);
    B = [Wr2(), ...B];
  }
  let J = pQB(B);
  let X = Vm() && W.length > 0;
  let F = Y.temperature ?? Pb6;
  let V = lI(A);
  UC0({
    model: Y.model,
    messagesLength: JSON.stringify([...J, ...V, ...I, ...(Y.extraToolSchemas ?? [])]).length,
    temperature: F,
    betas: X ? W : [],
    permissionMode: Y.getToolPermissionContext().mode,
    promptCategory: Y.promptCategory
  });
  let K = Date.now();
  let H = Date.now();
  let z = 0;
  let D = undefined;
  let C = j => {
    let l = Ir2();
    let u = j.maxTokensOverride ? Math.min(Q, j.maxTokensOverride - 1) : Q;
    let o = OC0(dZ() === "bedrock" ? r40(j.model) : []);
    let m = Q > 0 ? {
      budget_tokens: u,
      type: "enabled"
    } : undefined;
    let S = j?.maxTokensOverride || Y.maxOutputTokensOverride || Math.max(Q + 1, RC0(Y.model));
    return {
      model: o61(Y.model),
      messages: _b6(V),
      temperature: F,
      system: J,
      tools: [...I, ...(Y.extraToolSchemas ?? [])],
      tool_choice: Y.toolChoice,
      ...(X ? {
        betas: W
      } : {}),
      metadata: aZ1(),
      max_tokens: S,
      thinking: m,
      ...(l && X && W.includes(xA2) ? {
        context_management: l
      } : {}),
      ...o
    };
  };
  let w = [];
  let L = 0;
  let N = undefined;
  let T = [];
  let M = Fm;
  let P = null;
  let _ = false;
  let b = 0;
  try {
    D = await iZ1(() => qw({
      maxRetries: 0,
      model: Y.model,
      isNonInteractiveSession: Y.isNonInteractiveSession
    }), async (j, l, u) => {
      z = l;
      H = Date.now();
      let o = C(u);
      RY0(o, Y.querySource);
      b = o.max_tokens;
      return j.beta.messages.stream(o, {
        signal: G
      });
    }, {
      showErrors: !Y.isNonInteractiveSession,
      model: Y.model,
      fallbackModel: Y.fallbackModel,
      maxThinkingTokens: Q,
      signal: G
    });
    w.length = 0;
    L = 0;
    N = undefined;
    T.length = 0;
    M = Fm;
    try {
      let j = true;
      for await (let u of D) {
        if (j) {
          x1("Stream started - received first chunk");
          j = false;
        }
        switch (u.type) {
          case "message_start":
            N = u.message;
            L = Date.now() - H;
            M = Km(M, u.message.usage);
            break;
          case "content_block_start":
            switch (u.content_block.type) {
              case "tool_use":
                T[u.index] = {
                  ...u.content_block,
                  input: ""
                };
                break;
              case "server_tool_use":
                T[u.index] = {
                  ...u.content_block,
                  input: ""
                };
                break;
              case "text":
                T[u.index] = {
                  ...u.content_block,
                  text: ""
                };
                break;
              case "thinking":
                T[u.index] = {
                  ...u.content_block,
                  thinking: ""
                };
                break;
              default:
                T[u.index] = {
                  ...u.content_block
                };
                break;
            }
            break;
          case "content_block_delta":
            {
              let o = T[u.index];
              if (!o) {
                J1("tengu_streaming_error", {
                  error_type: "content_block_not_found_delta",
                  part_type: u.type,
                  part_index: u.index
                });
                throw new RangeError("Content block not found");
              }
              switch (u.delta.type) {
                case "citations_delta":
                  break;
                case "input_json_delta":
                  if (o.type !== "tool_use" && o.type !== "server_tool_use") {
                    J1("tengu_streaming_error", {
                      error_type: "content_block_type_mismatch_input_json",
                      expected_type: "tool_use",
                      actual_type: o.type
                    });
                    throw new Error("Content block is not a input_json block");
                  }
                  if (typeof o.input !== "string") {
                    J1("tengu_streaming_error", {
                      error_type: "content_block_input_not_string",
                      input_type: typeof o.input
                    });
                    throw new Error("Content block input is not a string");
                  }
                  o.input += u.delta.partial_json;
                  break;
                case "text_delta":
                  if (o.type !== "text") {
                    J1("tengu_streaming_error", {
                      error_type: "content_block_type_mismatch_text",
                      expected_type: "text",
                      actual_type: o.type
                    });
                    throw new Error("Content block is not a text block");
                  }
                  o.text += u.delta.text;
                  break;
                case "signature_delta":
                  if (o.type !== "thinking") {
                    J1("tengu_streaming_error", {
                      error_type: "content_block_type_mismatch_thinking_signature",
                      expected_type: "thinking",
                      actual_type: o.type
                    });
                    throw new Error("Content block is not a thinking block");
                  }
                  o.signature = u.delta.signature;
                  break;
                case "thinking_delta":
                  if (o.type !== "thinking") {
                    J1("tengu_streaming_error", {
                      error_type: "content_block_type_mismatch_thinking_delta",
                      expected_type: "thinking",
                      actual_type: o.type
                    });
                    throw new Error("Content block is not a thinking block");
                  }
                  o.thinking += u.delta.thinking;
                  break;
              }
              break;
            }
          case "content_block_stop":
            {
              let o = T[u.index];
              if (!o) {
                J1("tengu_streaming_error", {
                  error_type: "content_block_not_found_stop",
                  part_type: u.type,
                  part_index: u.index
                });
                throw new RangeError("Content block not found");
              }
              if (!N) {
                J1("tengu_streaming_error", {
                  error_type: "partial_message_not_found",
                  part_type: u.type
                });
                throw new Error("Message not found");
              }
              let m = {
                message: {
                  ...N,
                  content: nZ1(MC0([o]), Z)
                },
                requestId: D.request_id ?? undefined,
                type: "assistant",
                uuid: LC0(),
                timestamp: new Date().toISOString()
              };
              w.push(m);
              yield m;
              break;
            }
          case "message_delta":
            {
              M = Km(M, u.usage);
              P = u.delta.stop_reason;
              let o = SC0(u.delta.stop_reason);
              if (o) {
                yield o;
              }
              if (P === "max_tokens") {
                J1("tengu_max_tokens_reached", {
                  max_tokens: b
                });
                yield HI({
                  content: `${QX}: Claude's response exceeded the ${b} output token maximum. To configure this behavior, set the CLAUDE_CODE_MAX_OUTPUT_TOKENS environment variable.`
                });
              }
              break;
            }
          case "message_stop":
            break;
        }
        yield {
          type: "stream_event",
          event: u
        };
      }
      let l = (await D.withResponse()).response;
      iQB(l);
      TC0(l.headers);
    } catch (j) {
      if (j instanceof mI) {
        if (G.aborted) {
          x1(`Streaming aborted by user: ${j instanceof Error ? j.message : String(j)}`);
          throw j;
        } else {
          zA(`Streaming timeout (SDK abort): ${j.message}`);
          throw new KP({
            message: "Request timed out"
          });
        }
      }
      zA(`Error streaming, falling back to non-streaming mode: ${j instanceof Error ? j.message : String(j)}`);
      _ = true;
      if (Y.onStreamingFallback) {
        Y.onStreamingFallback();
      }
      let l = await iZ1(() => qw({
        maxRetries: 0,
        model: Y.model,
        isNonInteractiveSession: Y.isNonInteractiveSession
      }), async (o, m, S) => {
        z = m;
        let a = C(S);
        RY0(a, Y.querySource);
        b = a.max_tokens;
        return await o.beta.messages.create({
          ...a,
          model: o61(a.model),
          max_tokens: Math.min(a.max_tokens, vb6)
        });
      }, {
        showErrors: !Y.isNonInteractiveSession,
        model: Y.model,
        maxThinkingTokens: Q,
        signal: G
      });
      let u = {
        message: {
          ...l,
          content: nZ1(MC0(l.content), Z)
        },
        requestId: D.request_id ?? undefined,
        type: "assistant",
        uuid: LC0(),
        timestamp: new Date().toISOString()
      };
      w.push(u);
      yield u;
    }
  } catch (j) {
    zA(`Error in non-streaming fallback: ${j instanceof Error ? j.message : String(j)}`);
    let l = j;
    let u = Y.model;
    if (j instanceof gx) {
      l = j.originalError;
      u = j.retryContext.model;
    }
    if (l instanceof F4) {
      PC0(l);
    }
    EC0({
      error: l,
      model: u,
      messageCount: V.length,
      messageTokens: IX(V),
      durationMs: Date.now() - H,
      durationMsIncludingRetries: Date.now() - K,
      attempt: z,
      requestId: D?.request_id,
      didFallBackToNonStreaming: _,
      promptCategory: Y.promptCategory
    });
    if (l instanceof mI) {
      return;
    }
    yield W_1(l, u, Y.isNonInteractiveSession);
    return;
  }
  $C0({
    model: w[0]?.message.model ?? N?.model ?? Y.model,
    preNormalizedModel: Y.model,
    usage: M,
    start: H,
    startIncludingRetries: K,
    attempt: z,
    messageCount: V.length,
    messageTokens: IX(V),
    requestId: D?.request_id ?? null,
    stopReason: P,
    ttftMs: L,
    didFallBackToNonStreaming: _,
    promptCategory: Y.promptCategory
  });
}