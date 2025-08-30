async function* N9B(A, B, Q, Z = LM) {
  let G = {
    ...MM(B),
    hook_event_name: "UserPromptSubmit",
    prompt: A
  };
  yield* YG1(G, GG1(), undefined, Q, Z, true);
}