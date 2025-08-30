async function* OM5(A, B, Q, Z, G, Y, I, W, J, X, F, V) {
  let K = [];
  let H = false;
  let z;
  let D = Date.now();
  try {
    let C = I.getToolPermissionContext()?.mode;
    let w = q9B(C, I.abortController.signal, undefined, X ?? false, I.agentId !== i2());
    for await (let L of w) {
      if (L.message) {
        yield L.message;
      }
      if (L.blockingErrors) {
        K = L.blockingErrors;
      }
      if (L.preventContinuation) {
        H = true;
        if (L.stopReason) {
          z = L.stopReason;
        }
      }
    }
    if (I.abortController.signal.aborted) {
      J1("tengu_pre_stop_hooks_cancelled", {});
      yield Zg1(false, I);
      return;
    }
    if (H) {
      yield C7(z || "Stop hook prevented continuation", "warning", undefined, true);
      return;
    }
    if (K.length > 0) {
      let L = sA({
        content: C9B(K)
      });
      yield L;
      yield* LE({
        messages: [...A, ...B, L],
        systemPrompt: Q,
        userContext: Z,
        systemContext: G,
        canUseTool: Y,
        toolUseContext: I,
        autoCompactTracking: W,
        fallbackModel: J,
        stopHookActive: true,
        promptCategory: F,
        querySource: V
      });
      return;
    }
  } catch (C) {
    let w = Date.now() - D;
    J1("tengu_stop_hook_error", {
      duration: w
    });
    yield C7(`Stop hook failed: ${C instanceof Error ? C.message : String(C)}`, "warning");
  }
}