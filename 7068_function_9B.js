async function* $9B(A, B, Q, Z, G, Y, I = LM) {
  let W = {
    ...MM(G),
    hook_event_name: "PostToolUse",
    tool_name: A,
    tool_input: Q,
    tool_response: Z
  };
  let J = YG1(W, B, A, Y, I, false);
  let X = false;
  for await (let F of J) {
    let V = F.message;
    if (V === undefined || V.type !== "progress") {
      yield F;
      continue;
    }
    if (V.data.type === "running_hook" && !X) {
      yield {
        message: C7(`Running ${o1.bold(V.data.hookName)}...`, "info", B)
      };
      X = true;
    }
  }
}