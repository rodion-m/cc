async function QA1({
  input: A,
  mode: B,
  setIsLoading: Q,
  setToolJSX: Z,
  context: G,
  pastedContents: Y,
  ideSelection: I,
  memoryPath: W,
  autocheckpoint: J,
  messages: X,
  setUserInputOnProcessing: F,
  uuid: V,
  isAlreadyProcessing: K
}) {
  let H = typeof A === "string" ? A : null;
  if (B === "prompt" && H !== null) {
    F?.(H);
  }
  let z = await sN5(A, B, Q, Z, G, Y, I, W, J, X, V, K);
  if (!z.shouldQuery) {
    F?.(undefined);
    return z;
  }
  let D = [];
  let C = [];
  let w = false;
  let L;
  let N = N_1(A) || "";
  let T = G.getToolPermissionContext()?.mode;
  for await (let M of N9B(N, T)) {
    if (M.blockingErrors && M.blockingErrors.length > 0) {
      D.push(...M.blockingErrors);
    }
    if (M.preventContinuation) {
      w = true;
      if (M.stopReason) {
        L = M.stopReason;
      }
    }
    if (M.additionalContexts && M.additionalContexts.length > 0) {
      C.push(...M.additionalContexts);
    }
  }
  if (D.length > 0) {
    let M = U9B(D);
    F?.(undefined);
    return {
      messages: [C7(`${M}

Original prompt: ${A}`, "warning")],
      shouldQuery: false,
      allowedTools: z.allowedTools,
      skipHistory: z.skipHistory,
      maxThinkingTokens: z.maxThinkingTokens
    };
  }
  if (w) {
    let M = L ? `Operation stopped by hook: ${L}` : "Operation stopped by hook";
    z.messages.push(sA({
      content: M
    }));
    z.shouldQuery = false;
    F?.(undefined);
    return z;
  }
  if (C.length > 0) {
    let M = C.join(`

`);
    let P = 10000;
    let _;
    if (M.length > 10000) {
      _ = `<user-prompt-submit-hook>${M.substring(0, 10000)}

[output truncated - exceeded 10000 characters]</user-prompt-submit-hook>`;
    } else {
      _ = `<user-prompt-submit-hook>${M}</user-prompt-submit-hook>`;
    }
    z.messages.push(sA({
      content: _,
      isVisibleInTranscriptOnly: true
    }));
  }
  F?.(undefined);
  return z;
}