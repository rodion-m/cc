async function mP(A, B, Q, Z) {
  return FQB({
    client: Q,
    tool: A,
    args: B,
    signal: E4().signal,
    isNonInteractiveSession: Z
  });
}