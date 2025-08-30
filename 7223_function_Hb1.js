async function Hb1(A, B, Q, Z, G = false) {
  try {
    if (A.length === 0) {
      throw new Error(jY1);
    }
    let Y = IX(A);
    let I = yPB(A);
    let W = {};
    try {
      W = kPB(I);
    } catch (b) {
      zA("Failed to get context analysis metrics");
      w1(b);
    }
    Ib1(B.getToolPermissionContext(), "summary");
    B.setSpinnerColor?.("claudeBlue_FOR_SYSTEM_SPINNER");
    B.setSpinnerShimmerColor?.("claudeBlueShimmer_FOR_SYSTEM_SPINNER");
    B.setSpinnerMessage?.("Running PreCompact hooks...");
    let J = await M9B({
      trigger: G ? "auto" : "manual",
      customInstructions: Z ?? null,
      sessionId: B.agentId
    }, B.abortController.signal);
    if (J.newCustomInstructions) {
      Z = Z ? `${Z}

${J.newCustomInstructions}` : J.newCustomInstructions;
    }
    let X = J.userDisplayMessage;
    B.setStreamMode?.("requesting");
    B.setResponseLength?.(() => 0);
    B.setSpinnerMessage?.("Compacting conversation");
    let F = XPB(Z);
    let V = sA({
      content: F
    });
    let H = be(lI([...A, V]), ["You are a helpful AI assistant tasked with summarizing conversations."], 0, [m6], B.abortController.signal, {
      getToolPermissionContext: B.getToolPermissionContext,
      model: GY(),
      prependCLISysprompt: true,
      toolChoice: undefined,
      isNonInteractiveSession: B.options.isNonInteractiveSession,
      maxOutputTokensOverride: SPB,
      promptCategory: "compact"
    })[Symbol.asyncIterator]();
    let z = await H.next();
    let D = false;
    let C;
    while (!z.done) {
      let b = z.value;
      if (!D && b.type === "stream_event" && b.event.type === "content_block_start" && b.event.content_block.type === "text") {
        D = true;
        B.setStreamMode?.("responding");
      }
      if (b.type === "stream_event" && b.event.type === "content_block_delta" && b.event.delta.type === "text_delta") {
        let j = b.event.delta.text.length;
        B.setResponseLength?.(l => l + j);
      }
      if (b.type === "assistant") {
        C = b;
      }
      z = await H.next();
    }
    if (!C) {
      throw new Error("Failed to get summary response from streaming");
    }
    let w = q_1(C);
    if (!w) {
      J1("tengu_compact_failed", {
        reason: "no_summary",
        preCompactTokenCount: Y
      });
      throw new Error("Failed to generate conversation summary - response did not contain valid text content");
    } else if (w.startsWith(QX)) {
      J1("tengu_compact_failed", {
        reason: "api_error",
        preCompactTokenCount: Y
      });
      throw new Error(w);
    } else if (w.startsWith(sZ1)) {
      J1("tengu_compact_failed", {
        reason: "prompt_too_long",
        preCompactTokenCount: Y
      });
      throw new Error($F5);
    }
    let L = w1B(B.readFileState);
    B.readFileState.clear();
    let N = await qF5(L, B, CF5);
    let T = NF5(B.agentId);
    if (T) {
      N.push(T);
    }
    let M = [sA({
      content: FPB(w, Q),
      isCompactSummary: true,
      isVisibleInTranscriptOnly: true
    }), ...N];
    B.setSpinnerMessage?.("Running SessionStart hooks...");
    let P = await VE("compact");
    if (P.length > 0) {
      M.push(...P);
    }
    let _ = IX(M);
    J1("tengu_compact", {
      preCompactTokenCount: Y,
      postCompactTokenCount: _,
      ...W
    });
    if (B.setMessages) {
      B.setMessages(M);
      if (B.setMessageHistory) {
        B.setMessageHistory(b => [...b, ...A]);
      }
    }
    return {
      summaryMessage: C,
      messagesAfterCompacting: M,
      userDisplayMessage: X,
      preCompactTokenCount: Y,
      postCompactTokenCount: _
    };
  } catch (Y) {
    wF5(Y, B);
    throw Y;
  } finally {
    B.setStreamMode?.("requesting");
    B.setResponseLength?.(() => 0);
    B.setSpinnerMessage?.(null);
    B.setSpinnerColor?.(null);
    B.setSpinnerShimmerColor?.(null);
  }
}