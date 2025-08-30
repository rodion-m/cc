async function* E9B(A, B, Q, Z, G, Y = LM) {
  x1(`executePreToolHooks called for tool: ${A}`);
  let I = {
    ...MM(Z),
    hook_event_name: "PreToolUse",
    tool_name: A,
    tool_input: Q
  };
  yield* YG1(I, B, A, G, Y);
}