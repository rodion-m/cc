async function* q9B(A, B, Q = LM, Z = false, G = false) {
  let Y = {
    ...MM(A),
    hook_event_name: G ? "SubagentStop" : "Stop",
    stop_hook_active: Z
  };
  yield* YG1(Y, GG1(), undefined, B, Q);
}