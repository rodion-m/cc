async function* wmB(A, B, Q, Z) {
  let G = A.name;
  let Y = Z.options.tools.find(W => W.name === G);
  Z.setInProgressToolUseIDs(W => new Set([...W, A.id]));
  if (!Y) {
    J1("tengu_tool_use_error", {
      error: `No such tool available: ${G}`,
      toolName: G,
      toolUseID: A.id,
      isMcp: false
    });
    yield {
      message: sA({
        content: [{
          type: "tool_result",
          content: `<tool_use_error>Error: No such tool available: ${G}</tool_use_error>`,
          is_error: true,
          tool_use_id: A.id
        }],
        toolUseResult: `Error: No such tool available: ${G}`
      })
    };
    Gg1(Z, A.id);
    return;
  }
  let I = A.input;
  try {
    if (Z.abortController.signal.aborted) {
      J1("tengu_tool_use_cancelled", {
        toolName: Y.name,
        toolUseID: A.id,
        isMcp: Y.isMcp ?? false
      });
      let W = U_1(A.id);
      yield {
        message: sA({
          content: [W],
          toolUseResult: mx
        })
      };
      Gg1(Z, A.id);
      return;
    }
    for await (let W of jM5(Y, A.id, I, Z, Q, B)) {
      yield W;
    }
  } catch (W) {
    w1(W instanceof Error ? W : new Error(String(W)));
    let J = W instanceof Error ? W.message : String(W);
    let F = `Error calling tool${Y ? ` (${Y.name})` : ""}: ${J}`;
    yield {
      message: sA({
        content: [{
          type: "tool_result",
          content: `<tool_use_error>${F}</tool_use_error>`,
          is_error: true,
          tool_use_id: A.id
        }],
        toolUseResult: F
      })
    };
  }
  Gg1(Z, A.id);
}