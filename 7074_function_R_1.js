async function R_1(A, B, Q = LM) {
  let Z = {
    ...MM(undefined),
    hook_event_name: "SessionEnd",
    reason: A
  };
  await dC0(Z, A, B, Q);
}